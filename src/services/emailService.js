import { profile } from '../data/profile'

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
// FormSubmit expects the literal email address in the path (not %40-encoded)
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`
const FORMSUBMIT_STANDARD_ENDPOINT = `https://formsubmit.co/${profile.email}`

const RESUME_NOTIFY_COOLDOWN_MS = 15_000
const RESUME_NOTIFY_STORAGE_KEY = 'portfolio_resume_last_notified'

const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || ''

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '',
  contactTemplateId:
    import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim() || '',
  autoReplyTemplateId:
    import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID?.trim() || '',
  resumeTemplateId:
    import.meta.env.VITE_EMAILJS_RESUME_TEMPLATE_ID?.trim() || '',
}

function hasEmailJsBase() {
  return Boolean(emailJsConfig.serviceId && emailJsConfig.publicKey)
}

async function postJson(
  url,
  payload,
  { timeoutMs = 12_000, keepalive = false } = {}
) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive,
    })

    const text = await response.text()
    let data = null
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      data = { raw: text }
    }

    return { ok: response.ok, status: response.status, data }
  } finally {
    clearTimeout(timer)
  }
}

async function sendViaEmailJs(templateId, templateParams, options) {
  return postJson(
    EMAILJS_ENDPOINT,
    {
      service_id: emailJsConfig.serviceId,
      template_id: templateId,
      user_id: emailJsConfig.publicKey,
      template_params: templateParams,
    },
    options
  )
}

async function sendViaWeb3Forms(payload, options) {
  if (!web3FormsKey) return { ok: false, message: 'No Web3Forms key configured' }
  const result = await postJson(
    WEB3FORMS_ENDPOINT,
    {
      access_key: web3FormsKey,
      ...payload,
    },
    options
  )
  return {
    ok: result.ok && Boolean(result.data?.success),
    message: String(result.data?.message || ''),
  }
}

async function sendViaFormSubmit(payload, options) {
  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''
  const result = await postJson(
    FORMSUBMIT_ENDPOINT,
    {
      ...(pageUrl ? { _url: pageUrl } : {}),
      ...payload,
    },
    options
  )

  const successFlag =
    result.data?.success === true || result.data?.success === 'true'
  const message = String(
    result.data?.message ||
      (result.ok ? '' : `Mail server responded with status ${result.status}.`)
  )
  const lower = message.toLowerCase()
  const needsActivation =
    lower.includes('activat') ||
    lower.includes('confirm your email') ||
    lower.includes('verify')

  return {
    ok: result.ok && successFlag,
    needsActivation,
    message,
  }
}

export function buildAutoResponseEmail({ name, email, subject, message }) {
  const cleanName = name.trim()
  const cleanSubject = subject?.trim() || `Portfolio Inquiry from ${cleanName}`
  const replySubject = cleanSubject.toLowerCase().startsWith('re:')
    ? cleanSubject
    : `Re: ${cleanSubject}`

  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const plainTextReply = [
    `Hi ${cleanName},`,
    '',
    `Thank you for reaching out through my portfolio! I have received your message regarding "${cleanSubject}" and appreciate you taking the time to connect.`,
    '',
    'I typically review inquiries and respond personally within 24 hours.',
    '',
    '--- Your Message Summary ---',
    `Subject: ${cleanSubject}`,
    `Message: ${message.trim()}`,
    '',
    'Warm regards,',
    profile.name,
    profile.role,
    `Email: ${profile.email}`,
    `Phone: ${profile.phone}`,
    `LinkedIn: ${profile.socials.linkedin}`,
    `GitHub: ${profile.socials.github}`,
  ].join('\n')

  return {
    fromName: profile.name,
    fromEmail: profile.email,
    toName: cleanName,
    toEmail: email.trim(),
    subject: replySubject,
    originalSubject: cleanSubject,
    originalMessage: message.trim(),
    sentAt: timestamp,
    greeting: `Hi ${cleanName},`,
    intro: `Thank you for reaching out through my portfolio! I have received your message regarding "${cleanSubject}" and appreciate you taking the time to connect.`,
    followUp:
      'I review all messages personally and will get back to you within 24 hours. Meanwhile, feel free to explore my repositories on GitHub or connect on LinkedIn.',
    plainTextReply,
  }
}

export async function sendContactMessage({ name, email, subject, message }) {
  const responseMail = buildAutoResponseEmail({ name, email, subject, message })
  const submittedData = {
    name: responseMail.toName,
    email: responseMail.toEmail,
    subject: responseMail.originalSubject,
    message: responseMail.originalMessage,
  }

  // 1. Prefer EmailJS when explicitly configured via environment variables
  if (hasEmailJsBase() && emailJsConfig.contactTemplateId) {
    try {
      const adminRes = await sendViaEmailJs(emailJsConfig.contactTemplateId, {
        to_email: profile.email,
        from_name: responseMail.toName,
        from_email: responseMail.toEmail,
        reply_to: responseMail.toEmail,
        subject: responseMail.originalSubject,
        message: responseMail.originalMessage,
        sent_at: responseMail.sentAt,
      })

      let autoReplySent = false
      if (adminRes.ok && emailJsConfig.autoReplyTemplateId) {
        const replyRes = await sendViaEmailJs(
          emailJsConfig.autoReplyTemplateId,
          {
            to_name: responseMail.toName,
            to_email: responseMail.toEmail,
            from_name: profile.name,
            from_email: profile.email,
            reply_to: profile.email,
            subject: responseMail.subject,
            original_subject: responseMail.originalSubject,
            original_message: responseMail.originalMessage,
            auto_reply_body: responseMail.plainTextReply,
          }
        )
        autoReplySent = replyRes.ok
      }

      if (adminRes.ok) {
        return {
          delivered: true,
          autoReplySent,
          provider: 'emailjs',
          needsActivation: false,
          responseMail,
          submittedData,
        }
      }
    } catch {
      // Fall through to next configured provider
    }
  }

  // 2. Web3Forms (reliable zero-activation API when VITE_WEB3FORMS_ACCESS_KEY is set)
  if (web3FormsKey) {
    try {
      const w3Res = await sendViaWeb3Forms({
        from_name: `${responseMail.toName} via Portfolio`,
        name: responseMail.toName,
        email: responseMail.toEmail,
        replyto: responseMail.toEmail,
        subject: `[Portfolio Message] ${responseMail.originalSubject}`,
        message: responseMail.originalMessage,
      })

      if (w3Res.ok) {
        return {
          delivered: true,
          autoReplySent: false,
          provider: 'web3forms',
          needsActivation: false,
          responseMail,
          submittedData,
        }
      }
    } catch {
      // Fall through to FormSubmit
    }
  }

  // 3. Zero-config FormSubmit AJAX delivery directly to profile.email
  try {
    const fsRes = await sendViaFormSubmit({
      name: responseMail.toName,
      email: responseMail.toEmail,
      _replyto: responseMail.toEmail,
      _subject: `[Portfolio Message] ${responseMail.originalSubject}`,
      _template: 'table',
      _captcha: 'false',
      message: responseMail.originalMessage,
      sentAt: responseMail.sentAt,
    })

    if (fsRes.ok) {
      return {
        delivered: true,
        autoReplySent: false,
        provider: 'formsubmit',
        needsActivation: false,
        responseMail,
        submittedData,
      }
    }

    return {
      delivered: false,
      autoReplySent: false,
      provider: 'formsubmit',
      needsActivation: fsRes.needsActivation,
      error:
        fsRes.message ||
        'FormSubmit could not deliver this message yet. Activate your email or send via Gmail below.',
      responseMail,
      submittedData,
    }
  } catch {
    return {
      delivered: false,
      autoReplySent: false,
      provider: 'preview',
      needsActivation: false,
      error:
        'Could not reach the mail relay (offline or blocked by browser extension). Use Gmail or your Email App below to send directly.',
      responseMail,
      submittedData,
    }
  }
}

/**
 * Fallback standard HTML POST to FormSubmit in a new tab so one-time activation
 * or captcha verification can be completed interactively when AJAX is blocked.
 */
export function submitViaFormSubmitStandard({ name, email, subject, message }) {
  if (typeof document === 'undefined') return

  const form = document.createElement('form')
  form.method = 'POST'
  form.action = FORMSUBMIT_STANDARD_ENDPOINT
  form.target = '_blank'
  form.style.display = 'none'

  const fields = {
    name: name?.trim() || 'Portfolio Visitor',
    email: email?.trim() || '',
    _replyto: email?.trim() || '',
    _subject: `[Portfolio Message] ${subject?.trim() || 'New Inquiry'}`,
    _template: 'table',
    message: message?.trim() || '',
  }

  Object.entries(fields).forEach(([key, value]) => {
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = key
    input.value = value
    form.appendChild(input)
  })

  document.body.appendChild(form)
  form.submit()
  document.body.removeChild(form)
}

function collectVisitorMetadata(source) {
  const now = new Date()
  const timezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown'
  const screenSize =
    typeof window !== 'undefined'
      ? `${window.innerWidth}x${window.innerHeight}`
      : 'Unknown'

  return {
    source: source || 'Portfolio',
    downloadedAtLocal: now.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
    }),
    downloadedAtIso: now.toISOString(),
    timezone,
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    referrer:
      typeof document !== 'undefined' && document.referrer
        ? document.referrer
        : 'Direct Visit',
    screenSize,
    userAgent:
      typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown',
  }
}

export async function notifyResumeDownload(source = 'Portfolio') {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const lastSent = Number(
        window.sessionStorage.getItem(RESUME_NOTIFY_STORAGE_KEY) || 0
      )
      if (Date.now() - lastSent < RESUME_NOTIFY_COOLDOWN_MS) {
        return { skipped: true, reason: 'cooldown' }
      }
      window.sessionStorage.setItem(
        RESUME_NOTIFY_STORAGE_KEY,
        String(Date.now())
      )
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  const meta = collectVisitorMetadata(source)

  if (hasEmailJsBase() && emailJsConfig.resumeTemplateId) {
    try {
      const res = await sendViaEmailJs(
        emailJsConfig.resumeTemplateId,
        {
          to_email: profile.email,
          owner_name: profile.name,
          event: 'Resume Downloaded',
          source: meta.source,
          downloaded_at: meta.downloadedAtLocal,
          timezone: meta.timezone,
          page_url: meta.pageUrl,
          referrer: meta.referrer,
          screen_size: meta.screenSize,
          user_agent: meta.userAgent,
        },
        { keepalive: true }
      )
      if (res.ok) return { delivered: true, provider: 'emailjs' }
    } catch {
      // Fall through to next provider
    }
  }

  if (web3FormsKey) {
    try {
      const w3Res = await sendViaWeb3Forms(
        {
          from_name: `${profile.name} Portfolio Tracker`,
          subject: `Resume Downloaded — ${profile.name} Portfolio (${meta.source})`,
          message: [
            `Event: Resume PDF Downloaded`,
            `Downloaded From: ${meta.source}`,
            `Time (Local): ${meta.downloadedAtLocal}`,
            `Timezone: ${meta.timezone}`,
            `Page URL: ${meta.pageUrl}`,
            `Referrer: ${meta.referrer}`,
            `Viewport: ${meta.screenSize}`,
          ].join('\n'),
        },
        { keepalive: true }
      )
      if (w3Res.ok) return { delivered: true, provider: 'web3forms' }
    } catch {
      // Fall through to FormSubmit
    }
  }

  try {
    const fsRes = await sendViaFormSubmit(
      {
        _subject: `Resume Downloaded — ${profile.name} Portfolio (${meta.source})`,
        _template: 'table',
        _captcha: 'false',
        Event: 'Resume PDF Downloaded',
        'Downloaded From': meta.source,
        'Time (Local)': meta.downloadedAtLocal,
        Timezone: meta.timezone,
        'Page URL': meta.pageUrl,
        Referrer: meta.referrer,
        Viewport: meta.screenSize,
        Browser: meta.userAgent,
      },
      { keepalive: true }
    )
    return {
      delivered: fsRes.ok,
      needsActivation: fsRes.needsActivation,
      provider: 'formsubmit',
    }
  } catch {
    return { delivered: false, provider: 'none' }
  }
}

export function buildMailtoLink({
  name = '',
  email = '',
  subject = '',
  message = '',
} = {}) {
  const mailSubject = encodeURIComponent(
    subject?.trim() || `Portfolio Inquiry from ${name?.trim() || 'Visitor'}`
  )
  const senderSignOff = [name?.trim(), email?.trim()].filter(Boolean).join('\n')
  const mailBody = encodeURIComponent(
    `Hi ${profile.shortName},\n\n${message?.trim() || ''}${
      senderSignOff ? `\n\nBest regards,\n${senderSignOff}` : ''
    }`
  )
  return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`
}

export function buildGmailComposeLink({
  name = '',
  email = '',
  subject = '',
  message = '',
} = {}) {
  const mailSubject =
    subject?.trim() || `Portfolio Inquiry from ${name?.trim() || 'Visitor'}`
  const senderSignOff = [name?.trim(), email?.trim()].filter(Boolean).join('\n')
  const body = `Hi ${profile.shortName},\n\n${message?.trim() || ''}${
    senderSignOff ? `\n\nBest regards,\n${senderSignOff}` : ''
  }`

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: profile.email,
    su: mailSubject,
    body,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}

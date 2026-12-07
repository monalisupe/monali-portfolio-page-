import { profile } from '../data/profile'

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`
const RESUME_NOTIFY_COOLDOWN_MS = 15_000
const RESUME_NOTIFY_STORAGE_KEY = 'portfolio_resume_last_notified'

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '',
  contactTemplateId: import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim() || '',
  autoReplyTemplateId: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID?.trim() || '',
  resumeTemplateId: import.meta.env.VITE_EMAILJS_RESUME_TEMPLATE_ID?.trim() || '',
}

function hasEmailJsBase() {
  return Boolean(emailJsConfig.serviceId && emailJsConfig.publicKey)
}

async function postJson(url, payload, { timeoutMs = 10_000, keepalive = false } = {}) {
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

async function sendViaFormSubmit(payload, options) {
  const result = await postJson(FORMSUBMIT_ENDPOINT, payload, options)
  const successFlag = result.data?.success === true || result.data?.success === 'true'
  const message = String(result.data?.message || '')
  const needsActivation = message.toLowerCase().includes('activat')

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
        const replyRes = await sendViaEmailJs(emailJsConfig.autoReplyTemplateId, {
          to_name: responseMail.toName,
          to_email: responseMail.toEmail,
          from_name: profile.name,
          from_email: profile.email,
          reply_to: profile.email,
          subject: responseMail.subject,
          original_subject: responseMail.originalSubject,
          original_message: responseMail.originalMessage,
          auto_reply_body: responseMail.plainTextReply,
        })
        autoReplySent = replyRes.ok
      }

      if (adminRes.ok) {
        return {
          delivered: true,
          autoReplySent,
          provider: 'emailjs',
          needsActivation: false,
          responseMail,
        }
      }
    } catch {
      // Fall through to FormSubmit fallback
    }
  }

  // 2. Zero-config FormSubmit AJAX delivery + automatic _autoresponse email to visitor
  try {
    const fsRes = await sendViaFormSubmit({
      name: responseMail.toName,
      email: responseMail.toEmail,
      _replyto: responseMail.toEmail,
      _subject: `[Portfolio Message] ${responseMail.originalSubject}`,
      _template: 'table',
      _captcha: 'false',
      _autoresponse: responseMail.plainTextReply,
      message: responseMail.originalMessage,
      sentAt: responseMail.sentAt,
    })

    if (fsRes.ok) {
      return {
        delivered: true,
        autoReplySent: true,
        provider: 'formsubmit',
        needsActivation: false,
        responseMail,
      }
    }

    return {
      delivered: false,
      autoReplySent: false,
      provider: 'preview',
      needsActivation: fsRes.needsActivation,
      error: fsRes.message,
      responseMail,
    }
  } catch {
    return {
      delivered: false,
      autoReplySent: false,
      provider: 'preview',
      needsActivation: false,
      error: 'Network unavailable — showing local mail response preview.',
      responseMail,
    }
  }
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

export function buildMailtoLink({ name, email, subject, message }) {
  const mailSubject = encodeURIComponent(
    subject?.trim() || `Portfolio Inquiry from ${name?.trim() || 'Visitor'}`
  )
  const mailBody = encodeURIComponent(
    `Hi ${profile.shortName},\n\n${message?.trim() || ''}\n\nBest regards,\n${name?.trim() || ''}\n${email?.trim() || ''}`
  )
  return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`
}

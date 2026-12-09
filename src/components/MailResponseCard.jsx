import { useState } from 'react'
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MailCheck,
  RotateCcw,
  Send,
} from 'lucide-react'
import Button from './Button'
import { profile } from '../data/profile'

function MailResponseCard({
  result,
  mailtoHref,
  gmailHref,
  onReset,
  onSendAnother,
  onStandardSubmit,
  onCopy,
}) {
  const [copiedReply, setCopiedReply] = useState(false)
  const { delivered, autoReplySent, needsActivation, error, responseMail } =
    result

  const handleCopyReply = async () => {
    try {
      await navigator.clipboard.writeText(responseMail.plainTextReply)
      setCopiedReply(true)
      if (onCopy) onCopy()
      setTimeout(() => setCopiedReply(false), 2500)
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg shadow-purple-900/5 animate-slide-up-fade">
      {/* Top Status Banner */}
      <div
        className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
          delivered
            ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200/80 dark:border-emerald-800/50'
            : 'bg-amber-50/90 dark:bg-amber-950/35 border-amber-200/80 dark:border-amber-800/50'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              delivered
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
            }`}
          >
            {delivered ? <MailCheck size={18} /> : <AlertTriangle size={18} />}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {delivered
                ? autoReplySent
                  ? 'Message Delivered · Auto-Reply Sent'
                  : `Message Delivered to ${profile.email}`
                : needsActivation
                  ? 'One-Time Email Activation Needed'
                  : 'Could Not Deliver Automatically'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {delivered
                ? autoReplySent
                  ? `Confirmation response sent to ${responseMail.toEmail}.`
                  : `Receipt generated below — ${profile.shortName} will reply to ${responseMail.toEmail} within 24 hours.`
                : needsActivation
                  ? `Check ${profile.email} (Inbox & Spam) for FormSubmit's "Activate Form" link, or send directly via Gmail below.`
                  : error ||
                    'Use "Open in Gmail" or "Open in Email App" below to send immediately.'}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${
            delivered
              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300'
              : 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300'
          }`}
        >
          {delivered ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
          {delivered ? 'Delivered' : 'Action Needed'}
        </span>
      </div>

      {/* Troubleshooting Callout when NOT delivered */}
      {!delivered && (
        <div className="px-6 py-4 bg-amber-50/50 dark:bg-amber-950/20 border-b border-amber-200/60 dark:border-amber-800/40 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
            {needsActivation ? (
              <>
                <span className="font-semibold text-slate-900 dark:text-white">
                  Why didn&apos;t it arrive yet?
                </span>{' '}
                FormSubmit holds the very first message until you click{' '}
                <span className="font-semibold">Activate Form</span> in the
                verification mail sent to{' '}
                <span className="font-mono">{profile.email}</span> (check
                Spam/Promotions). You can also trigger activation or send right
                now using the buttons here:
              </>
            ) : (
              <>
                <span className="font-semibold text-slate-900 dark:text-white">
                  Send directly without waiting:
                </span>{' '}
                Your message is preserved. Open it pre-filled in Gmail Web, your
                default Email App, or submit via FormSubmit&apos;s direct page.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Button href={gmailHref} target="_blank" size="sm">
              <Mail size={14} />
              <span>Send via Gmail</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={onStandardSubmit}
            >
              <Send size={14} />
              <span>Direct FormSubmit</span>
            </Button>
            <Button href={mailtoHref} variant="outline" size="sm">
              <ExternalLink size={14} />
              <span>Email App</span>
            </Button>
          </div>
        </div>
      )}

      {/* Email Header Metadata */}
      <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-950/60 border-b border-slate-200/70 dark:border-slate-800 space-y-2 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400 w-14 shrink-0">
              From
            </span>
            <span className="font-semibold text-slate-900 dark:text-white truncate">
              {responseMail.fromName}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                &lt;{responseMail.fromEmail}&gt;
              </span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Clock size={12} />
            {responseMail.sentAt}
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400 w-14 shrink-0">
            To
          </span>
          <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
            {responseMail.toName}{' '}
            <span className="text-slate-500 dark:text-slate-400">
              &lt;{responseMail.toEmail}&gt;
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400 w-14 shrink-0">
            Subject
          </span>
          <span className="font-bold text-purple-700 dark:text-purple-300 truncate">
            {responseMail.subject}
          </span>
        </div>
      </div>

      {/* Email Body */}
      <div className="p-6 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <p className="font-semibold text-slate-900 dark:text-white">
          {responseMail.greeting}
        </p>
        <p>{responseMail.intro}</p>
        <p>{responseMail.followUp}</p>

        {/* Quoted Submitted Message */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border-l-4 border-purple-500 px-4 py-3.5 space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
            Your Message Copy · {responseMail.originalSubject}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
            {responseMail.originalMessage}
          </p>
        </div>

        {/* Mail Signature */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
          <p className="text-slate-500 dark:text-slate-400">Warm regards,</p>
          <p className="font-bold text-slate-900 dark:text-white mt-0.5">
            {profile.name}
          </p>
          <p className="text-purple-600 dark:text-purple-400 font-medium">
            {profile.role}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {profile.email} · {profile.phone} · {profile.location}
          </p>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="px-6 py-4 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {delivered ? (
            <Button variant="primary" size="sm" onClick={onSendAnother}>
              <RotateCcw size={14} />
              <span>Send Another Message</span>
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={onReset}>
              <RotateCcw size={14} />
              <span>Edit &amp; Retry</span>
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={handleCopyReply}>
            {copiedReply ? (
              <Check size={14} className="text-emerald-500" />
            ) : (
              <Copy size={14} />
            )}
            <span>{copiedReply ? 'Copied Reply' : 'Copy Mail'}</span>
          </Button>
        </div>

        {delivered && (
          <Button href={gmailHref} target="_blank" variant="ghost" size="sm">
            <ExternalLink size={14} />
            <span>Open Gmail</span>
          </Button>
        )}
      </div>
    </div>
  )
}

export default MailResponseCard

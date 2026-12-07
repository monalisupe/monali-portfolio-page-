import { useState } from 'react'
import {
  Check,
  Copy,
  Download,
  Eye,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../assets/icons/SocialIcons'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import MailResponseCard from '../components/MailResponseCard'
import { useInView } from '../hooks/useInView'
import { profile } from '../data/profile'
import {
  buildMailtoLink,
  sendContactMessage,
} from '../services/emailService'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function Contact({ onDownloadResume, onPreviewResume, onNotify }) {
  const [formData, setFormData] = useState(initialForm)
  const [copied, setCopied] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [lastMailto, setLastMailto] = useState('')
  const [sectionRef, isVisible] = useInView()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (onNotify) {
        onNotify({
          title: 'Email copied',
          description: `${profile.email} copied to clipboard.`,
          variant: 'success',
        })
      }
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = profile.socials.email
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSending) return

    setIsSending(true)
    const fallbackMailto = buildMailtoLink(formData)
    setLastMailto(fallbackMailto)

    const result = await sendContactMessage(formData)
    setSubmissionResult(result)
    setIsSending(false)
    setFormData(initialForm)

    if (onNotify) {
      onNotify({
        title: result.delivered
          ? 'Message sent & response mail generated'
          : 'Mail response preview ready',
        description: result.delivered
          ? `Confirmation sent to ${result.responseMail.toEmail}.`
          : 'Review your auto-response mail preview below.',
        variant: result.delivered ? 'success' : 'info',
      })
    }
  }

  const handleReset = () => {
    setSubmissionResult(null)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-slate-50/70 dark:bg-slate-900/35 border-t border-slate-200/60 dark:border-slate-800/70"
    >
      <div
        className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together"
          subtitle="Looking for a motivated Software Developer or Full-Stack Intern? Send a message below to receive an instant mail confirmation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={profile.socials.email}
                    className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors shrink-0 cursor-pointer"
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? (
                  <Check size={17} className="text-emerald-500" />
                ) : (
                  <Copy size={17} />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                  className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {profile.fullAddress}
                </p>
              </div>
            </div>

            {/* Social & Resume Quick Box */}
            <div className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3.5">
                Profiles &amp; Resume
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  href={profile.socials.linkedin}
                  target="_blank"
                  variant="outline"
                  size="sm"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </Button>
                <Button
                  href={profile.socials.github}
                  target="_blank"
                  variant="outline"
                  size="sm"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onPreviewResume}
                >
                  <Eye size={15} />
                  <span>Preview CV</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onDownloadResume('Contact Section')}
                >
                  <Download size={15} />
                  <span>Resume PDF</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form OR Mail Response Preview */}
          <div className="lg:col-span-7">
            {submissionResult ? (
              <MailResponseCard
                result={submissionResult}
                mailtoHref={lastMailto}
                onReset={handleReset}
                onCopy={() =>
                  onNotify &&
                  onNotify({
                    title: 'Response email copied',
                    description: 'Formatted confirmation email copied to clipboard.',
                    variant: 'success',
                  })
                }
              />
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      You&apos;ll see an instant confirmation email response after sending.
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/60">
                    Auto-Reply Enabled
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      disabled={isSending}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      disabled={isSending}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    required
                    disabled={isSending}
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Software Developer Opportunity / Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all disabled:opacity-60"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    disabled={isSending}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or how I can help..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all resize-none disabled:opacity-60"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Button type="submit" size="lg" disabled={isSending}>
                    {isSending ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={17} />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Delivered to{' '}
                    <span className="font-mono text-slate-700 dark:text-slate-300">
                      {profile.email}
                    </span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

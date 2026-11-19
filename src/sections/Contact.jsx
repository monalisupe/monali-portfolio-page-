import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Download,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../assets/icons/SocialIcons'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { profile } from '../data/profile'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = profile.socials.email
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )
    const body = encodeURIComponent(
      `Hi Monali,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-slate-50/70 dark:bg-slate-900/35 border-t border-slate-200/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together"
          subtitle="Looking for a motivated Software Developer or Full-Stack Intern? Feel free to reach out directly via email, phone, or the form below."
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
                {copied ? <Check size={17} className="text-emerald-500" /> : <Copy size={17} />}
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
                  href={profile.resumeUrl}
                  target="_blank"
                  variant="secondary"
                  size="sm"
                >
                  <Download size={15} />
                  <span>Resume PDF</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm"
          >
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
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all"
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
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all"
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
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity / Collaboration"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all"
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
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or how I can help..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button type="submit" size="lg">
                <Send size={17} />
                <span>Send Message</span>
              </Button>
              {submitted && (
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  Your email client has been opened with your message!
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

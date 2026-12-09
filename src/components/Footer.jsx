import { ArrowUp, Code2, Download, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../assets/icons/SocialIcons'
import { profile } from '../data/profile'

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Footer({ onDownloadResume }) {
  return (
    <footer className="relative border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-200/70 dark:border-slate-800/80">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#home"
              className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 text-white shadow-sm">
                <Code2 size={18} strokeWidth={2.3} />
              </span>
              <span>
                {profile.name}
                <span className="text-purple-600 dark:text-purple-400">.</span>
              </span>
            </a>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {profile.role} · {profile.location}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onDownloadResume('Footer')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
            >
              <Download size={14} />
              <span>Resume</span>
            </button>
          </div>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 hover:-translate-y-0.5 transition-all"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 hover:-translate-y-0.5 transition-all"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href="#contact"
              aria-label="Contact via Email"
              title="Send an email to Monali"
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 hover:-translate-y-0.5 transition-all"
            >
              <Mail size={18} />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 p-2.5 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white hover:opacity-95 hover:-translate-y-0.5 shadow-sm transition-all"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

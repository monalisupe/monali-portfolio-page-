import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Copy,
  Download,
  Eye,
  FolderGit2,
  GraduationCap,
  Home as HomeIcon,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

function CommandPalette({
  isOpen,
  onClose,
  theme,
  toggleTheme,
  onPreviewResume,
  onDownloadResume,
  onCopyEmail,
  onSelectProject,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Go to Home',
        hint: 'Top of page',
        icon: HomeIcon,
        action: () => {
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Go to About Me',
        hint: 'Summary & highlights',
        icon: User,
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Skills & Stack',
        hint: 'Interactive skill explorer',
        icon: Code2,
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Projects',
        hint: 'Featured case studies',
        icon: FolderGit2,
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Go to Experience',
        hint: 'Internships timeline',
        icon: Briefcase,
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-education',
        group: 'Navigate',
        label: 'Go to Education',
        hint: 'B.E. Computer Engineering',
        icon: GraduationCap,
        action: () => {
          document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-certifications',
        group: 'Navigate',
        label: 'Go to Certifications',
        hint: 'Credentials & activities',
        icon: Award,
        action: () => {
          document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact',
        hint: 'Send a direct message',
        icon: Mail,
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Inspect ${p.title}`,
        hint: p.category,
        icon: Sparkles,
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          onSelectProject?.(p)
        },
      })),
      {
        id: 'act-preview-cv',
        group: 'Actions',
        label: 'Preview Resume (CV)',
        hint: 'Open PDF viewer',
        icon: Eye,
        action: () => onPreviewResume?.(),
      },
      {
        id: 'act-download-cv',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'MONALI_SUPE_Resume.pdf',
        icon: Download,
        action: () => onDownloadResume?.('Command Palette'),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: Copy,
        action: () => onCopyEmail?.(),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Toggle color theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => toggleTheme?.(),
      },
    ],
    [
      theme,
      toggleTheme,
      onPreviewResume,
      onDownloadResume,
      onCopyEmail,
      onSelectProject,
    ]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    )
  }, [commands, query])

  const safeIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0

  useEffect(() => {
    if (!isOpen) return undefined

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus()
    }, 30)

    return () => {
      document.body.style.overflow = originalOverflow
      clearTimeout(focusTimer)
    }
  }, [isOpen])

  const handleClose = () => {
    setQuery('')
    setActiveIndex(0)
    onClose()
  }

  const runCommand = (cmd) => {
    if (!cmd) return
    handleClose()
    setTimeout(() => cmd.action(), 60)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      handleClose()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      )
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filtered.length > 0
          ? (prev - 1 + filtered.length) % filtered.length
          : 0
      )
      return
    }
    if (e.key === 'Enter' && filtered[safeIndex]) {
      e.preventDefault()
      runCommand(filtered[safeIndex])
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-slate-950/60 backdrop-blur-sm animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xl shadow-purple-950/20 overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800">
          <Search size={18} className="text-purple-600 dark:text-purple-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close quick navigation"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[54vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching sections or actions found.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon
              const isHighlighted = idx === safeIndex
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runCommand(cmd)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer ${
                    isHighlighted
                      ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 shadow-2xs'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isHighlighted
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{cmd.label}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                        {cmd.hint}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {cmd.group}
                    </span>
                    <ArrowRight
                      size={14}
                      className={`transition-transform duration-150 ${
                        isHighlighted ? 'translate-x-0.5 text-purple-600 dark:text-purple-400' : 'opacity-0'
                      }`}
                    />
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>Quick Actions</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette

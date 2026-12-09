import { useEffect, useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Scale,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react'
import { GitHubIcon } from '../assets/icons/SocialIcons'
import Button from './Button'

const modalTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'highlights', label: 'Key Highlights' },
  { id: 'stack', label: 'Tech Stack' },
]

function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const isLegal = project.id === 'legalassist'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient Header Banner */}
        <div
          className={`relative bg-gradient-to-br ${project.accent} p-6 sm:p-7 text-white overflow-hidden shrink-0`}
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shrink-0">
                {isLegal ? <Scale size={24} /> : <Wallet size={24} />}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/20 backdrop-blur-md">
                    {project.featured && <Sparkles size={11} />}
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-purple-100">
                    <Calendar size={12} />
                    {project.period}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-extrabold tracking-tight"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 hover:rotate-90 text-white transition-all duration-200 shrink-0 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Interactive Case Study Tabs */}
          <div className="relative flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/15">
            {modalTabs.map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-white text-purple-700 shadow-sm'
                      : 'bg-white/15 text-white/90 hover:bg-white/25'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Scrollable Details Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
          {activeTab === 'overview' && (
            <div key="overview" className="space-y-6 animate-slide-up-fade">
              <div>
                <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">
                  {project.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('highlights')}
                  className="group text-left rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 p-4 transition-all cursor-pointer"
                >
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Timeline &amp; Impact
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.highlights.length} Key Highlights →
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('stack')}
                  className="group text-left rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 p-4 transition-all cursor-pointer"
                >
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Domain &amp; Architecture
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.tech.length} Technologies →
                  </p>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'highlights' && (
            <div key="highlights" className="animate-slide-up-fade">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Layers size={13} />
                Key Implementation Highlights
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={item}
                    style={{ animationDelay: `${idx * 60}ms` }}
                    className="animate-slide-up-fade flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 rounded-xl p-3.5"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-purple-600 dark:text-purple-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'stack' && (
            <div key="stack" className="animate-slide-up-fade">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Cpu size={13} />
                Technologies &amp; Architecture Tools
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {project.tech.map((techItem, idx) => (
                  <div
                    key={techItem}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-pop-in flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                    <span>{techItem}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-7 py-4 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" size="sm">
                <ExternalLink size={15} />
                <span>Open Live Demo</span>
              </Button>
            )}
            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                target="_blank"
                variant={project.liveUrl ? 'outline' : 'secondary'}
                size="sm"
              >
                <GitHubIcon size={15} />
                <span>View on GitHub</span>
              </Button>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal

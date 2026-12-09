import { useState } from 'react'
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Scale,
  ShieldAlert,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { GitHubIcon } from '../assets/icons/SocialIcons'
import Button from './Button'
import SpotlightCard from './SpotlightCard'

const legalStates = [
  { tag: 'NLP Clause Scan', status: 'Active', label: 'Indemnity · Medium Risk', width: 'w-4/5' },
  { tag: 'Risk Summary', status: 'Ready', label: 'Liability Cap · Verified', width: 'w-11/12' },
  { tag: 'Mitigation AI', status: 'Live', label: 'Termination · Low Risk', width: 'w-3/4' },
]

const walletStates = [
  { tag: 'Ledger Sync', status: 'Verified', label: 'P2P Transfer', badge: 'Instant', width: 'w-11/12' },
  { tag: 'Auth Guard', status: 'Protected', label: 'Session JWT', badge: 'Secured', width: 'w-4/5' },
  { tag: 'MongoDB Atlas', status: 'Synced', label: 'Balance Check', badge: 'Real-Time', width: 'w-5/6' },
]

function ProjectPreviewChip({ isLegal }) {
  const [step, setStep] = useState(0)
  const states = isLegal ? legalStates : walletStates
  const current = states[step % states.length]

  const handleCycle = (e) => {
    e.stopPropagation()
    setStep((prev) => (prev + 1) % states.length)
  }

  if (isLegal) {
    return (
      <button
        type="button"
        onClick={handleCycle}
        title="Click to cycle live preview state"
        className="hidden sm:flex flex-col gap-1.5 rounded-2xl bg-slate-950/40 hover:bg-slate-950/55 backdrop-blur-md border border-white/25 px-3.5 py-2.5 text-left text-white/95 min-w-[192px] shadow-lg group-hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
      >
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-purple-200 w-full">
          <span>{current.tag}</span>
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {current.status}
          </span>
        </div>
        <div
          key={current.label}
          className="flex items-center gap-2 text-xs font-semibold animate-slide-up-fade"
        >
          <ShieldAlert size={13} className="text-amber-300 shrink-0" />
          <span className="truncate">{current.label}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div
            className={`animate-shimmer h-full ${current.width} rounded-full bg-gradient-to-r from-emerald-400 to-purple-300 transition-all duration-500`}
          />
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCycle}
      title="Click to cycle live preview state"
      className="hidden sm:flex flex-col gap-1.5 rounded-2xl bg-slate-950/40 hover:bg-slate-950/55 backdrop-blur-md border border-white/25 px-3.5 py-2.5 text-left text-white/95 min-w-[192px] shadow-lg group-hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-purple-200 w-full">
        <span>{current.tag}</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {current.status}
        </span>
      </div>
      <div
        key={current.label}
        className="flex items-center justify-between text-xs font-semibold w-full animate-slide-up-fade"
      >
        <span>{current.label}</span>
        <span className="inline-flex items-center gap-0.5 font-mono text-emerald-300">
          {current.badge}
          <ArrowUpRight size={12} />
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
        <div
          className={`animate-shimmer h-full ${current.width} rounded-full bg-gradient-to-r from-purple-300 to-emerald-400 transition-all duration-500`}
        />
      </div>
    </button>
  )
}

function ProjectCard({
  project,
  onSelectProject,
  isVisible = true,
  delayMs = 0,
}) {
  const isLegal = project.id === 'legalassist'

  return (
    <SpotlightCard
      as="article"
      tilt
      className={`reveal-card ${
        isVisible ? 'is-visible' : ''
      } group flex flex-col bg-white dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-[0_20px_50px_-18px_rgba(124,58,237,0.24)]`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {/* Stylized Visual Banner */}
      <div
        onClick={() => onSelectProject?.(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelectProject?.(project)
          }
        }}
        aria-label={`Inspect details for ${project.title}`}
        className={`relative z-10 min-h-[14rem] bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between gap-6 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/15 blur-2xl group-hover:scale-125 transition-transform duration-500" />

        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-md border border-white/25">
            {project.featured && <Sparkles size={13} />}
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/25 text-white/95 backdrop-blur-md">
            <Calendar size={12} />
            {project.period}
          </span>
        </div>

        {/* Title + Miniature UI Preview */}
        <div className="relative flex items-end justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-13 h-13 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300 shrink-0">
              {isLegal ? <Scale size={26} /> : <Wallet size={26} />}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-mono uppercase tracking-wider text-purple-100/90">
                {project.featured ? 'Featured Project' : 'Full-Stack Project'}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                {project.title}
              </h3>
            </div>
          </div>

          <ProjectPreviewChip isLegal={isLegal} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 p-6 sm:p-7">
        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">
          {project.subtitle}
        </p>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
          {project.description}
        </p>

        <ul className="space-y-2.5 mb-6 flex-1">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400"
            >
              <CheckCircle2
                size={16}
                className="text-purple-600 dark:text-purple-400 shrink-0 mt-0.5"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          {project.tech.map((techItem) => (
            <span
              key={techItem}
              className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50"
            >
              {techItem}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" size="sm">
                <ExternalLink size={15} />
                <span>Live Demo</span>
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

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSelectProject?.(project)}
          >
            <Maximize2 size={14} />
            <span>Details</span>
          </Button>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default ProjectCard

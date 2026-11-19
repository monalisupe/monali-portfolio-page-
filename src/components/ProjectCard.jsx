import {
  ExternalLink,
  Scale,
  Wallet,
  Calendar,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import { GitHubIcon } from '../assets/icons/SocialIcons'
import Button from './Button'

function ProjectCard({ project }) {
  const isLegal = project.id === 'legalassist'

  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-[0_20px_50px_-18px_rgba(124,58,237,0.22)] hover:-translate-y-1">
      {/* Stylized Visual Banner */}
      <div
        className={`relative h-52 sm:h-56 bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between overflow-hidden`}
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

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-md border border-white/25">
            {project.featured && <Sparkles size={13} />}
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/20 text-white/95 backdrop-blur-md">
            <Calendar size={12} />
            {project.period}
          </span>
        </div>

        {/* Abstract UI Preview Motif */}
        <div className="relative flex items-end justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
              {isLegal ? <Scale size={28} /> : <Wallet size={28} />}
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-purple-100/90">
                {project.featured ? 'Featured Project' : 'Full-Stack Project'}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                {project.title}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 sm:p-7">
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
        <div className="flex flex-wrap items-center gap-3">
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
      </div>
    </article>
  )
}

export default ProjectCard

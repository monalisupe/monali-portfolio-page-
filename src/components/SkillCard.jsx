import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
}

function SkillCard({
  category,
  selectedSkill,
  onSelectSkill,
  animationDelayMs = 0,
}) {
  const Icon = iconMap[category.icon] || Code2

  return (
    <SpotlightCard
      tilt
      className="animate-slide-up-fade group bg-white dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.2)] overflow-hidden"
      style={{ animationDelay: `${animationDelayMs}ms` }}
    >
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3.5">
          <div className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-purple-600/10 to-indigo-600/15 dark:from-purple-500/20 dark:to-indigo-500/15 text-purple-600 dark:text-purple-400 border border-purple-200/60 dark:border-purple-700/40 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300">
            <Icon size={20} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              {category.subtitle}
            </p>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
          {category.skills.length}
        </span>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2">
        {category.skills.map((skill) => {
          const isSelected = selectedSkill === skill
          return (
            <button
              key={skill}
              type="button"
              onClick={() => onSelectSkill?.(isSelected ? null : skill)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent shadow-sm shadow-purple-600/25 scale-[1.03]'
                  : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200/70 dark:border-slate-700/70 hover:border-purple-300 dark:hover:border-purple-500/70 hover:text-purple-700 dark:hover:text-purple-300'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isSelected ? 'bg-white' : 'bg-purple-500'
                }`}
              />
              {skill}
            </button>
          )
        })}
      </div>
    </SpotlightCard>
  )
}

export default SkillCard

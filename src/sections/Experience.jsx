import { useState } from 'react'
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SpotlightCard from '../components/SpotlightCard'
import { useInView } from '../hooks/useInView'
import { experiences } from '../data/experience'

function Experience({ onSelectSkill }) {
  const [sectionRef, isVisible] = useInView()
  const [collapsedIds, setCollapsedIds] = useState(() => new Set())

  const allCollapsed = collapsedIds.size === experiences.length

  const toggleDetails = (id) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (allCollapsed) {
      setCollapsedIds(new Set())
    } else {
      setCollapsedIds(new Set(experiences.map((e) => e.id)))
    }
  }

  return (
    <section id="experience" ref={sectionRef} className="py-20 lg:py-28">
      <div
        className={`max-w-5xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Career Journey"
          title="Internship Experience"
          subtitle="Hands-on industry experience building production-ready MERN stack applications and scalable REST APIs."
        />

        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronDown
              size={14}
              className={`transition-transform duration-300 ${
                allCollapsed ? '' : 'rotate-180'
              }`}
            />
            <span>{allCollapsed ? 'Expand All' : 'Collapse All'}</span>
          </button>
        </div>

        <div className="relative space-y-8">
          {/* Animated Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className={`hidden sm:block absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-purple-600 via-violet-400/60 to-slate-200 dark:to-slate-800 origin-top transition-transform duration-1000 ease-out ${
              isVisible ? 'scale-y-100' : 'scale-y-0'
            }`}
          />
          {experiences.map((exp, idx) => {
            const isExpanded = !collapsedIds.has(exp.id)
            return (
              <div
                key={exp.id}
                className={`reveal-card ${
                  isVisible ? 'is-visible' : ''
                } relative sm:pl-16`}
                style={{ transitionDelay: `${idx * 140}ms` }}
              >
                {/* Timeline Node */}
                <div className="hidden sm:flex absolute left-3 top-7 -translate-x-1/2 w-7 h-7 rounded-full bg-white dark:bg-slate-950 border-2 border-purple-600 dark:border-purple-400 items-center justify-center shadow-sm">
                  {exp.current && (
                    <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-emerald-400 opacity-50" />
                  )}
                  <span
                    className={`relative w-2.5 h-2.5 rounded-full ${
                      exp.current
                        ? 'bg-emerald-500'
                        : 'bg-purple-600 dark:bg-purple-400'
                    }`}
                  />
                </div>

                {/* Experience Card */}
                <SpotlightCard className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.18)]">
                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="inline-flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold text-purple-600 dark:text-purple-400">
                          <Briefcase size={16} />
                          <span>{exp.role}</span>
                          <span className="text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                          <span className="text-slate-600 dark:text-slate-300 font-medium">
                            {exp.projectLabel}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          <Calendar size={13} />
                          {exp.period}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleDetails(exp.id)}
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `Collapse highlights for ${exp.company}`
                              : `Expand highlights for ${exp.company}`
                          }
                          className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-3 mt-5 mb-6">
                          {exp.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                            >
                              <CheckCircle2
                                size={17}
                                className="text-purple-600 dark:text-purple-400 shrink-0 mt-1"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                      {exp.tech.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => onSelectSkill?.(tag)}
                          title={`Explore ${tag} in Skills`}
                          className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50 hover:border-purple-400 dark:hover:border-purple-500 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience

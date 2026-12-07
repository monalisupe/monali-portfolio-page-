import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { useInView } from '../hooks/useInView'
import { experiences } from '../data/experience'

function Experience() {
  const [sectionRef, isVisible] = useInView()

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

        <div className="relative space-y-8 before:hidden sm:before:block before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-purple-600 before:via-violet-400/60 before:to-slate-200 dark:before:to-slate-800">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative sm:pl-16">
              {/* Timeline Node */}
              <div className="hidden sm:flex absolute left-3 top-7 -translate-x-1/2 w-7 h-7 rounded-full bg-white dark:bg-slate-950 border-2 border-purple-600 dark:border-purple-400 items-center justify-center shadow-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    exp.current
                      ? 'bg-emerald-500 animate-pulse'
                      : 'bg-purple-600 dark:bg-purple-400'
                  }`}
                />
              </div>

              {/* Experience Card */}
              <div className="bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.16)]">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="inline-flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold text-purple-600 dark:text-purple-400">
                      <Briefcase size={16} />
                      <span>{exp.role}</span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {exp.projectLabel}
                      </span>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                    <Calendar size={13} />
                    {exp.period}
                  </span>
                </div>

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

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {exp.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

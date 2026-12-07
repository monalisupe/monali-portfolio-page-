import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { useInView } from '../hooks/useInView'
import { education } from '../data/education'

function Education() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section
      id="education"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-slate-50/70 dark:bg-slate-900/35 border-y border-slate-200/60 dark:border-slate-800/70"
    >
      <div
        className={`max-w-5xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Academic Background"
          title="Education"
          subtitle="Strong academic grounding in Computer Engineering from Pune's reputed institutions."
        />

        <div className="space-y-5">
          {education.map((edu) => (
            <div
              key={edu.id}
              className={`relative rounded-3xl p-6 sm:p-7 border transition-all duration-300 ${
                edu.primary
                  ? 'bg-gradient-to-br from-white via-white to-purple-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-purple-950/30 border-purple-200/90 dark:border-purple-800/70 shadow-md shadow-purple-600/5'
                  : 'bg-white dark:bg-slate-900/80 border-slate-200/80 dark:border-slate-800 hover:border-purple-200 dark:hover:border-purple-700/60'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      edu.primary
                        ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/20'
                        : 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-800/50'
                    }`}
                  >
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar size={13} />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Score Badge */}
                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-1 bg-purple-50/80 dark:bg-purple-950/50 border border-purple-100 dark:border-purple-800/50 rounded-2xl px-5 py-3 shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    <Award size={13} />
                    {edu.scoreLabel}
                  </span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education

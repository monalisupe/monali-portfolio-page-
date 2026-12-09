import { Award, BadgeCheck, Presentation, Trophy } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SpotlightCard from '../components/SpotlightCard'
import { useInView } from '../hooks/useInView'
import { certifications, extracurriculars } from '../data/certifications'

const extraIcons = [Presentation, Trophy]

function Certifications() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section id="certifications" ref={sectionRef} className="py-20 lg:py-28">
      <div
        className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="Credentials & Achievements"
          title="Certifications & Activities"
          subtitle="Verified technical certifications and conference/competition milestones."
        />

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {certifications.map((cert, idx) => (
            <SpotlightCard
              key={cert.id}
              tilt
              className={`reveal-card ${
                isVisible ? 'is-visible' : ''
              } group bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.2)]`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-800/50 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                    <Award size={21} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {cert.year}
                  </span>
                </div>

                <p className="text-xs font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
                  {cert.category}
                </p>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                  <BadgeCheck
                    size={16}
                    className="text-purple-600 dark:text-purple-400 shrink-0"
                  />
                  <span>{cert.issuer}</span>
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Extra-Curricular Activities */}
        <div
          className={`reveal-card ${
            isVisible ? 'is-visible' : ''
          } relative overflow-hidden bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 rounded-3xl p-7 sm:p-10 text-white shadow-xl shadow-purple-700/15`}
          style={{ transitionDelay: '260ms' }}
        >
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-purple-200">
                Beyond Academics
              </p>
              <h3 className="text-2xl font-extrabold mt-1">
                Extra-Curricular Activities
              </h3>
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5">
            {extracurriculars.map((item, idx) => {
              const Icon = extraIcons[idx % extraIcons.length]
              return (
                <div
                  key={item.id}
                  className="group bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-start gap-4 hover:bg-white/18 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-purple-100/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications

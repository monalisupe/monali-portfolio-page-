import { useState } from 'react'
import {
  Award,
  BrainCircuit,
  Briefcase,
  Cpu,
  Download,
  Eye,
  GraduationCap,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SpotlightCard from '../components/SpotlightCard'
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'
import { profile } from '../data/profile'

const strengthIcons = [Layers, BrainCircuit, ShieldCheck]
const strengthTags = [
  ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  ['Python', 'NLP', 'Summarization', 'Risk Scoring'],
  ['RBAC', 'REST APIs', 'Clean Schemas', 'Reusable UI'],
]
const metricIcons = [GraduationCap, Briefcase, Award, Cpu]

function MetricCard({ item, Icon, isVisible, delayMs }) {
  const animatedValue = useCountUp(item.value, isVisible)

  return (
    <SpotlightCard
      tilt
      className={`reveal-card ${
        isVisible ? 'is-visible' : ''
      } group bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 text-center transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/60 hover:shadow-lg hover:shadow-purple-600/10 overflow-hidden`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10 w-10 h-10 mx-auto mb-3 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
        <Icon size={18} />
      </div>
      <p className="relative z-10 text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
        {animatedValue}
      </p>
      <p className="relative z-10 mt-1 text-sm font-bold text-slate-900 dark:text-white">
        {item.label}
      </p>
      <p className="relative z-10 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
        {item.detail}
      </p>
    </SpotlightCard>
  )
}

function About({ onDownloadResume, onPreviewResume }) {
  const [sectionRef, isVisible] = useInView()
  const [activeStrength, setActiveStrength] = useState(0)

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-slate-50/70 dark:bg-slate-900/35 border-y border-slate-200/60 dark:border-slate-800/70"
    >
      <div
        className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionTitle
          eyebrow="About Me"
          title="Turning Ideas into Reliable Full-Stack & AI Software"
          subtitle="Blending strong Computer Engineering fundamentals with hands-on product development across web applications, REST APIs, and NLP."
        />

        {/* Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {profile.highlights.map((item, idx) => (
            <MetricCard
              key={item.label}
              item={item}
              Icon={metricIcons[idx % metricIcons.length]}
              isVisible={isVisible}
              delayMs={idx * 80}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <SpotlightCard
            className={`reveal-card ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-6 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-2xs hover:border-purple-200 dark:hover:border-purple-800/70 transition-all duration-300`}
            style={{ transitionDelay: '160ms' }}
          >
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                A bit about my journey
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  I&apos;m a Computer Engineering graduate from{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Modern Education Society&apos;s Wadia College of Engineering, Pune
                  </span>{' '}
                  (CGPA{' '}
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    8.03
                  </span>
                  ), passionate about crafting clean, maintainable software that solves
                  real-world problems.
                </p>
                <p>
                  Through internships at{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Imperative Business Ventures Ltd
                  </span>{' '}
                  and{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    CodTech IT Solutions
                  </span>
                  , I&apos;ve architected complete full-stack applications—from
                  e-commerce platforms with search, filtering, and cart flows to
                  role-based complaint management systems.
                </p>
                <p>
                  Beyond traditional web engineering, I built and presented{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    LegalAssist: AI-Based Legal Advisor
                  </span>{' '}
                  at technical conferences and inter-college/national project
                  competitions, combining NLP document intelligence with intuitive web
                  UX.
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Direct Email
                  </p>
                  <a
                    href="#contact"
                    className="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    {profile.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onPreviewResume}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer"
                  >
                    <Eye size={15} />
                    <span>Preview CV</span>
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <button
                    type="button"
                    onClick={() => onDownloadResume('About Section')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors cursor-pointer"
                  >
                    <Download size={15} />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Core Strengths */}
          <div className="lg:col-span-6 space-y-4">
            {profile.strengths.map((strength, idx) => {
              const Icon = strengthIcons[idx % strengthIcons.length]
              const isSelected = activeStrength === idx
              const tags = strengthTags[idx] || []
              return (
                <SpotlightCard
                  key={strength.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveStrength(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveStrength(idx)
                    }
                  }}
                  aria-expanded={isSelected}
                  className={`reveal-card ${
                    isVisible ? 'is-visible' : ''
                  } group relative flex items-start gap-4 bg-white dark:bg-slate-900/80 border rounded-2xl p-6 transition-all duration-300 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    isSelected
                      ? 'border-purple-400 dark:border-purple-500/70 shadow-lg shadow-purple-500/12 -translate-y-0.5'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-600/50 hover:shadow-md hover:shadow-purple-500/10 hover:-translate-y-0.5'
                  }`}
                  style={{ transitionDelay: `${220 + idx * 90}ms` }}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 to-indigo-600 transition-transform duration-300 origin-top ${
                      isSelected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                    }`}
                  />
                  <div
                    className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white border-transparent scale-105 shadow-md shadow-purple-600/20'
                        : 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-800/60 group-hover:bg-purple-600 group-hover:text-white group-hover:scale-105'
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="relative z-10 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {strength.title}
                      </h4>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full transition-colors ${
                          isSelected
                            ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300'
                            : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {strength.description}
                    </p>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isSelected
                          ? 'grid-rows-[1fr] opacity-100 mt-3'
                          : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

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
import { useInView } from '../hooks/useInView'
import { profile } from '../data/profile'

const strengthIcons = [Layers, BrainCircuit, ShieldCheck]
const metricIcons = [GraduationCap, Briefcase, Award, Cpu]

function About({ onDownloadResume, onPreviewResume }) {
  const [sectionRef, isVisible] = useInView()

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
          {profile.highlights.map((item, idx) => {
            const Icon = metricIcons[idx % metricIcons.length]
            return (
              <div
                key={item.label}
                className="group relative bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 text-center transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-600/5 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {item.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.detail}
                </p>
              </div>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-2xs">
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
                  href={profile.socials.email}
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

          {/* Core Strengths */}
          <div className="lg:col-span-6 space-y-4">
            {profile.strengths.map((strength, idx) => {
              const Icon = strengthIcons[idx % strengthIcons.length]
              return (
                <div
                  key={strength.title}
                  className="group flex items-start gap-4 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600/50 hover:shadow-md hover:shadow-purple-500/5"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-800/60 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {strength.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {strength.description}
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

export default About

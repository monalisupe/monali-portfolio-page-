import { useRef } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Download,
  Eye,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../assets/icons/SocialIcons'
import Button from '../components/Button'
import { profile } from '../data/profile'
import { useTypewriter } from '../hooks/useTypewriter'

const coreStack = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'Java',
  'REST APIs',
]

const rotatingRoles = [
  profile.role,
  'MERN Stack Engineer',
  'Python & NLP Developer',
  'REST API & Database Builder',
]

function Hero({ onDownloadResume, onPreviewResume, onSelectSkill }) {
  const typedRole = useTypewriter(rotatingRoles, {
    typingSpeed: 60,
    deletingSpeed: 34,
    pauseMs: 2100,
  })
  const glareRef = useRef(null)

  const handlePortraitMove = (event) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const xPct = ((event.clientX - rect.left) / rect.width) * 100
    const yPct = ((event.clientY - rect.top) / rect.height) * 100
    const px = xPct / 100 - 0.5
    const py = yPct / 100 - 0.5
    const rotateY = (px * 12).toFixed(2)
    const rotateX = (-py * 12).toFixed(2)
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`

    if (glareRef.current) {
      glareRef.current.style.opacity = '1'
      glareRef.current.style.background = `radial-gradient(280px circle at ${xPct}% ${yPct}%, rgba(255, 255, 255, 0.24), transparent 60%)`
    }
  }

  const handlePortraitLeave = (event) => {
    event.currentTarget.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Subtle Animated Ambient Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fcfcff] dark:to-[#070910] pointer-events-none" />
      <div className="animate-aurora absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-purple-500/14 dark:bg-purple-600/18 blur-3xl pointer-events-none" />
      <div className="animate-aurora-delayed absolute top-1/2 -left-36 w-[420px] h-[420px] rounded-full bg-indigo-400/14 dark:bg-indigo-600/14 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div
              className="animate-hero-enter inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-purple-200/80 dark:border-purple-800/70 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold shadow-2xs backdrop-blur-sm mb-6"
              style={{ animationDelay: '0ms' }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <h1
              className="animate-hero-enter text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
              style={{ animationDelay: '90ms' }}
            >
              Hi, I&apos;m{' '}
              <span className="animate-gradient-x bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-600 dark:from-purple-400 dark:via-fuchsia-400 dark:to-indigo-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p
              className="animate-hero-enter mt-4 text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200 min-h-[2rem]"
              style={{ animationDelay: '170ms' }}
            >
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="animate-caret inline-block w-[2.5px] h-6 ml-1 align-middle bg-purple-600 dark:bg-purple-400 rounded-full"
              />
            </p>

            <p
              className="animate-hero-enter mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              style={{ animationDelay: '250ms' }}
            >
              {profile.summary}
            </p>

            {/* Location & Degree Strip */}
            <div
              className="animate-hero-enter mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-sm text-slate-500 dark:text-slate-400"
              style={{ animationDelay: '320ms' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  size={15}
                  className="text-purple-600 dark:text-purple-400"
                />
                <span>{profile.location}</span>
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>B.E. Computer Engineering</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                CGPA 8.03
              </span>
            </div>

            {/* CTAs */}
            <div
              className="animate-hero-enter mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
              style={{ animationDelay: '390ms' }}
            >
              <Button href="#projects" size="lg" className="group">
                <span>View Projects</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onDownloadResume('Hero Section')}
                className="group"
              >
                <Download
                  size={18}
                  className="group-hover:translate-y-0.5 transition-transform duration-300"
                />
                <span>Download Resume</span>
              </Button>
              <Button variant="secondary" size="lg" onClick={onPreviewResume}>
                <Eye size={17} />
                <span>Preview CV</span>
              </Button>
            </div>

            {/* Core Stack + Socials Row */}
            <div
              className="animate-hero-enter mt-9 pt-7 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ animationDelay: '460ms' }}
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1.5">
                  <Terminal size={13} />
                  Stack
                </span>
                {coreStack.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onSelectSkill?.(item)}
                    title={`Explore projects using ${item}`}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-purple-400 dark:hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-300 hover:bg-purple-50/50 dark:hover:bg-purple-950/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center lg:justify-end gap-2 shrink-0">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="#contact"
                  aria-label="Contact Form"
                  title="Send a direct message"
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Showcase */}
          <div
            className="animate-hero-enter lg:col-span-5 flex justify-center"
            style={{ animationDelay: '220ms' }}
          >
            <div className="relative w-72 sm:w-80 lg:w-[368px]">
              {/* Decorative Back Frame */}
              <div className="animate-aurora absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-purple-600/25 via-violet-500/15 to-indigo-500/25 blur-2xl" />
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-purple-300/60 dark:border-purple-700/50 bg-purple-500/5 transition-transform duration-500" />

              {/* Interactive 3D Tilt Portrait Card */}
              <div
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                className="group relative rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border-2 border-white dark:border-slate-800 shadow-2xl shadow-purple-950/15 aspect-[4/5] transition-transform duration-300 ease-out will-change-transform"
              >
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Specular Glare Overlay */}
                <div
                  ref={glareRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-white">
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      {profile.name}
                    </p>
                    <p className="text-[11px] font-mono text-purple-200">
                      Pune, India
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/15 backdrop-blur-md border border-white/25">
                    Full-Stack &amp; AI
                  </span>
                </div>
              </div>

              {/* Floating Academic Chip */}
              <a
                href="#education"
                className="animate-float-slow absolute -left-5 sm:-left-8 bottom-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 hover:border-purple-400 dark:hover:border-purple-500 hover:scale-105 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    B.E. CGPA
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    8.03 / 10
                  </p>
                </div>
              </a>

              {/* Floating Focus Chip */}
              <a
                href="#projects"
                className="animate-float-reverse absolute -right-4 sm:-right-7 top-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2 hover:border-purple-400 dark:hover:border-purple-500 hover:scale-105 transition-all duration-300"
              >
                <Sparkles
                  size={15}
                  className="text-purple-600 dark:text-purple-400"
                />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  MERN + NLP
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Scroll Cue */}
        <div className="mt-14 hidden sm:flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="animate-scroll-cue w-7 h-7 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:border-purple-300 dark:group-hover:border-purple-700 transition-colors">
              <ChevronDown size={14} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero

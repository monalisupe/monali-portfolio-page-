import {
  ArrowRight,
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

const coreStack = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'NLP',
  'REST APIs',
]

function Hero({ onDownloadResume, onPreviewResume }) {
  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fcfcff] dark:to-[#070910] pointer-events-none" />
      <div className="absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-purple-500/12 dark:bg-purple-600/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-36 w-[420px] h-[420px] rounded-full bg-indigo-400/12 dark:bg-indigo-600/12 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-purple-200/80 dark:border-purple-800/70 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold shadow-2xs backdrop-blur-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 dark:from-purple-400 dark:via-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200">
              {profile.role}
            </p>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {profile.summary}
            </p>

            {/* Location & Degree Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-purple-600 dark:text-purple-400" />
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
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button href="#projects" size="lg">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onDownloadResume('Hero Section')}
              >
                <Download size={18} />
                <span>Download Resume</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onPreviewResume}
              >
                <Eye size={17} />
                <span>Preview CV</span>
              </Button>
            </div>

            {/* Core Stack + Socials Row */}
            <div className="mt-9 pt-7 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1.5">
                  <Terminal size={13} />
                  Stack
                </span>
                {coreStack.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-center lg:justify-end gap-2 shrink-0">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-2xs transition-all"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-2xs transition-all"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="#contact"
                  aria-label="Contact Form"
                  className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-2xs transition-all"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 lg:w-[368px]">
              {/* Decorative Back Frame */}
              <div className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-purple-600/25 via-violet-500/15 to-indigo-500/25 blur-2xl" />
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-purple-300/60 dark:border-purple-700/50 bg-purple-500/5" />

              {/* Portrait Card */}
              <div className="relative rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border-2 border-white dark:border-slate-800 shadow-2xl shadow-purple-950/15 aspect-[4/5]">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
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
              <div className="animate-float-slow absolute -left-5 sm:-left-8 bottom-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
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
              </div>

              {/* Floating Focus Chip */}
              <div className="absolute -right-4 sm:-right-7 top-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2">
                <Sparkles
                  size={15}
                  className="text-purple-600 dark:text-purple-400"
                />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  MERN + NLP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

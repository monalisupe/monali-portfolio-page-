import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  GraduationCap,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../assets/icons/SocialIcons'
import Button from '../components/Button'
import { profile } from '../data/profile'

function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-purple-400/15 dark:bg-purple-600/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-[380px] h-[380px] rounded-full bg-violet-400/15 dark:bg-indigo-600/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200/70 dark:border-purple-800/70 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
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

            {/* Location Pill */}
            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={16} className="text-purple-600 dark:text-purple-400" />
              <span>{profile.location}</span>
              <span className="mx-1 text-slate-300 dark:text-slate-700">•</span>
              <span>B.E. Computer Engineering</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Button href="#projects" size="lg">
                <span>View Projects</span>
                <ArrowRight size={18} />
              </Button>
              <Button
                href={profile.resumeUrl}
                target="_blank"
                variant="outline"
                size="lg"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </Button>
              <Button href="#contact" variant="ghost" size="lg">
                <span>Contact Me</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">
                Connect
              </span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-xs transition-all"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-xs transition-all"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.socials.email}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-purple-300 dark:hover:border-purple-600 hover:text-purple-600 dark:hover:text-purple-400 shadow-xs transition-all"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Right Portrait Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 lg:w-[360px]">
              {/* Decorative Back Frame */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-purple-600/25 via-violet-500/15 to-indigo-500/25 blur-xl" />
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-purple-200 dark:border-purple-800/60" />

              {/* Portrait Card */}
              <div className="relative rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border-2 border-white dark:border-slate-800 shadow-2xl shadow-purple-900/10 aspect-[4/5]">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
              </div>

              {/* Floating Academic Chip */}
              <div className="animate-float-slow absolute -left-5 sm:-left-8 bottom-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    B.E. CGPA
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    8.03 / 10
                  </p>
                </div>
              </div>

              {/* Floating Focus Chip */}
              <div className="absolute -right-4 sm:-right-7 top-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2.5">
                <Sparkles
                  size={16}
                  className="text-purple-600 dark:text-purple-400"
                />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  MERN &amp; AI/NLP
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

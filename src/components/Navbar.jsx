import { useCallback, useEffect, useRef, useState } from 'react'
import { Code2, Command, Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
]

function Navbar({ theme, toggleTheme, onDownloadResume, onOpenCommandPalette }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 })
  const navContainerRef = useRef(null)
  const linkRefs = useRef({})

  const updatePill = useCallback((sectionId) => {
    const container = navContainerRef.current
    const activeEl = linkRefs.current[sectionId]
    if (!container || !activeEl) return
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    })
  }, [])

  useEffect(() => {
    const frameId = requestAnimationFrame(() => updatePill(activeSection))
    const handleResize = () => updatePill(activeSection)
    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [activeSection, updatePill])

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY
      setScrolled(top > 20)
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id) => {
    setActiveSection(id)
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#070910]/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/80 shadow-[0_8px_30px_rgb(15,23,42,0.05)] py-3'
          : 'bg-white/60 dark:bg-[#070910]/60 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 transition-[width] duration-150 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 text-white shadow-md shadow-purple-500/25 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
            <Code2 size={20} strokeWidth={2.3} />
          </span>
          <span>
            {profile.shortName}
            <span className="text-purple-600 dark:text-purple-400 inline-block group-hover:translate-x-0.5 transition-transform">
              .
            </span>
          </span>
        </a>

        {/* Desktop Navigation with Sliding Pill */}
        <div
          ref={navContainerRef}
          className="relative hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 px-2 py-1.5 rounded-full"
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 rounded-full bg-white dark:bg-slate-800 shadow-xs border border-purple-100/80 dark:border-purple-500/20 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          />
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el
                }}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative z-10 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? 'text-purple-700 dark:text-purple-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-300'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
            className="group inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 transition-all duration-200 cursor-pointer"
          >
            <Search size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden xl:inline">Jump</span>
            <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono text-slate-400">
              <Command size={10} />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="group p-2.5 rounded-full text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-700 active:scale-90 transition-all duration-200 cursor-pointer"
          >
            <span className="block transition-transform duration-300 group-hover:rotate-12">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onDownloadResume('Navbar')}
            className="btn-shine group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-purple-600/20 hover:shadow-lg hover:shadow-purple-600/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-300 cursor-pointer"
          >
            <Download
              size={16}
              className="group-hover:translate-y-0.5 transition-transform duration-300"
            />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation"
            className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            <Search size={19} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-slate-800 active:scale-90 transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-slate-800 border border-transparent hover:border-purple-100 dark:hover:border-slate-700 transition-all cursor-pointer"
          >
            <span className="block transition-transform duration-200">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 dark:bg-[#070910]/95 backdrop-blur-xl border-t border-slate-200/70 dark:border-slate-800 px-6 pt-4 pb-6 shadow-xl">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  style={{ transitionDelay: isOpen ? `${idx * 35}ms` : '0ms' }}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                  } ${
                    isActive
                      ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold border border-purple-100 dark:border-purple-800/60'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-purple-600'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-400" />
                  )}
                </a>
              )
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  onDownloadResume('Mobile Navbar')
                }}
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white text-sm font-semibold py-3.5 rounded-xl shadow-md shadow-purple-600/20 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

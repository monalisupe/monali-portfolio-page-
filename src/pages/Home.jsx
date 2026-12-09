import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Toast from '../components/Toast'
import ResumeModal from '../components/ResumeModal'
import ProjectModal from '../components/ProjectModal'
import CommandPalette from '../components/CommandPalette'
import AmbientCursor from '../components/AmbientCursor'
import ScrollToTop from '../components/ScrollToTop'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Education from '../sections/Education'
import Certifications from '../sections/Certifications'
import Contact from '../sections/Contact'
import { useTheme } from '../hooks/useTheme'
import { triggerResumeDownload } from '../utils/resume'
import { profile } from '../data/profile'

function Home() {
  const { theme, toggleTheme } = useTheme()
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [activeProject, setActiveProject] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((nextToast) => {
    setToast(nextToast)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 4500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleDownloadResume = useCallback(
    (source) => {
      triggerResumeDownload({ source })
      showToast({
        title: 'Resume download started',
        description: 'MONALI_SUPE_Resume.pdf is saving to your device.',
        variant: 'success',
      })
    },
    [showToast]
  )

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      showToast({
        title: 'Email copied',
        description: `${profile.email} copied to clipboard.`,
        variant: 'success',
      })
    } catch {
      window.location.href = profile.socials.email
    }
  }, [showToast])

  const handleInspectSkill = useCallback((skill) => {
    setSelectedSkill(skill)
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="relative min-h-screen bg-[#fcfcff] dark:bg-[#070910] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <AmbientCursor />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      />
      <main className="relative z-10">
        <Hero
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
          onSelectSkill={handleInspectSkill}
        />
        <About
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
        />
        <Skills
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          onInspectProject={setActiveProject}
        />
        <Projects onSelectProject={setActiveProject} />
        <Experience onSelectSkill={handleInspectSkill} />
        <Education />
        <Certifications />
        <Contact
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
          onNotify={showToast}
        />
      </main>
      <Footer onDownloadResume={handleDownloadResume} />

      <ScrollToTop />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownload={handleDownloadResume}
      />

      {activeProject && (
        <ProjectModal
          key={activeProject.id}
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        onPreviewResume={() => setIsResumeOpen(true)}
        onDownloadResume={handleDownloadResume}
        onCopyEmail={handleCopyEmail}
        onSelectProject={setActiveProject}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}

export default Home

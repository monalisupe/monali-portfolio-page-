import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Toast from '../components/Toast'
import ResumeModal from '../components/ResumeModal'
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

function Home() {
  const { theme, toggleTheme } = useTheme()
  const [isResumeOpen, setIsResumeOpen] = useState(false)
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

  return (
    <div className="min-h-screen bg-[#fcfcff] dark:bg-[#070910] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
      />
      <main>
        <Hero
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
        />
        <About
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
        />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setIsResumeOpen(true)}
          onNotify={showToast}
        />
      </main>
      <Footer onDownloadResume={handleDownloadResume} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownload={handleDownloadResume}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}

export default Home

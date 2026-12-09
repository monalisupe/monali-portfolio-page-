import { useEffect } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { profile } from '../data/profile'
import Button from './Button'

function ResumeModal({ isOpen, onClose, onDownload }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[86vh] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/70">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate"
              >
                {profile.name} — Curriculum Vitae
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                MONALI_SUPE.pdf · {profile.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              href={profile.resumeUrl}
              target="_blank"
              variant="outline"
              size="sm"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">Open Tab</span>
            </Button>
            <Button
              size="sm"
              onClick={() => onDownload('Resume Preview Modal')}
            >
              <Download size={14} />
              <span>Download PDF</span>
            </Button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Preview */}
        <div className="flex-1 bg-slate-100 dark:bg-slate-950">
          <iframe
            title={`${profile.name} Resume PDF`}
            src={`${profile.resumeUrl}#view=FitH`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  )
}

export default ResumeModal

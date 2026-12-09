import { CheckCircle2, Info, X } from 'lucide-react'

function Toast({ toast, onDismiss }) {
  if (!toast) return null

  const isInfo = toast.variant === 'info'
  const toastKey = `${toast.title || ''}-${toast.description || ''}`

  return (
    <div
      key={toastKey}
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[70] max-w-sm w-[calc(100%-2.5rem)] sm:w-auto animate-pop-in"
    >
      <div className="relative overflow-hidden flex items-start gap-3 rounded-2xl bg-slate-900/95 dark:bg-slate-800/95 text-white border border-slate-700/80 shadow-2xl shadow-slate-950/30 backdrop-blur-xl px-4 py-3.5">
        <div
          className={`mt-0.5 shrink-0 ${
            isInfo ? 'text-purple-400' : 'text-emerald-400'
          }`}
        >
          {isInfo ? <Info size={18} /> : <CheckCircle2 size={18} />}
        </div>
        <div className="flex-1 min-w-0">
          {toast.title && (
            <p className="text-sm font-semibold leading-snug">{toast.title}</p>
          )}
          {toast.description && (
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              {toast.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-slate-400 hover:text-white transition-colors p-0.5 cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Auto-dismiss progress bar */}
        <div
          aria-hidden="true"
          className={`animate-toast-progress absolute bottom-0 left-0 right-0 h-0.5 ${
            isInfo
              ? 'bg-gradient-to-r from-purple-400 to-indigo-400'
              : 'bg-gradient-to-r from-emerald-400 to-teal-300'
          }`}
        />
      </div>
    </div>
  )
}

export default Toast

import { profile } from '../data/profile'
import { notifyResumeDownload } from '../services/emailService'

/**
 * Triggers a direct PDF download of the resume and sends an email notification
 * to Monali's personal email in the background without blocking the user.
 */
export function triggerResumeDownload({ source = 'Portfolio', onComplete } = {}) {
  const link = document.createElement('a')
  link.href = profile.resumeUrl
  link.download = 'MONALI_SUPE_Resume.pdf'
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  notifyResumeDownload(source).then((result) => {
    if (onComplete) onComplete(result)
  })
}

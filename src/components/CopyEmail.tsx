import { useEffect, useState, type ReactNode } from 'react'

/** Copies text to the clipboard, with a fallback for browsers without the Clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const box = document.createElement('textarea')
    box.value = text
    box.setAttribute('readonly', '')
    box.style.position = 'fixed'
    box.style.opacity = '0'
    document.body.appendChild(box)
    box.select()
    const ok = document.execCommand('copy')
    box.remove()
    return ok
  }
}

/**
 * The email address as a button that copies it to the clipboard (instead of a
 * mailto: link, which opens whatever mail app the visitor's computer defaults to).
 * Shows "Copied!" next to it for a moment afterwards.
 */
export default function CopyEmail({ email, className = '', children }: { email: string; className?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      className={`copy-email ${className}`}
      onClick={async () => setCopied(await copyText(email))}
      title="Copy email address"
    >
      {children ?? email}
      <span className={`copy-email__note ${copied ? 'is-shown' : ''}`} role="status" aria-live="polite">
        {copied ? 'Copied!' : ''}
      </span>
    </button>
  )
}

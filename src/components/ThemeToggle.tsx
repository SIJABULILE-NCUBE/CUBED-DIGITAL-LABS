import { useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

const listeners = new Set<() => void>()
const getTheme = () => document.documentElement.dataset.theme as Theme

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0E1519' : '#F7F5F0')
  try {
    localStorage.setItem('cubed-theme', theme)
  } catch {
    // Private browsing can block storage. The theme still changes for this visit.
  }
  listeners.forEach((notify) => notify())
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore((notify) => {
    listeners.add(notify)
    return () => listeners.delete(notify)
  }, getTheme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${next} mode`

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
      className="grid size-11 place-items-center rounded-lg border border-line-strong transition-colors hover:border-fg"
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.900l1.4 1.400M17.7 17.700l1.4 1.400M2 12h2M20 12h2M4.9 19.100l1.4-1.400M17.7 6.300l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.800A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.800Z" />
        )}
      </svg>
    </button>
  )
}

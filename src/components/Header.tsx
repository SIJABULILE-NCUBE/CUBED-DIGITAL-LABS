import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, site } from '../content/site'
import { Cube } from './Cubes'
import ThemeToggle from './ThemeToggle'
import { Container, primaryButton } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex min-h-18 items-center justify-between gap-3 py-2">
        <Link to="/" className="flex min-h-11 items-center gap-2.5 whitespace-nowrap font-heading text-lg font-bold tracking-tight">
          <Cube className="size-7 text-copper" />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `py-2 underline-offset-8 hover:underline ${isActive ? 'underline decoration-copper decoration-2' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className={primaryButton}>
            Discuss your project
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex min-h-11 items-center justify-center gap-2.5 rounded-lg border border-fg px-3 sm:px-4 font-heading text-base font-semibold"
        >
          <svg aria-hidden="true" width="16" height="12" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M3 1l10 10M13 1L3 11" /> : <path d="M0 2h16M0 10h16" />}
          </svg>
          <span className="sr-only sm:not-sr-only">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line lg:hidden">
          <Container className="pb-6 pt-2">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-line font-heading text-xl font-semibold"
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className={`${primaryButton} mt-6 w-full`}>
              Discuss your project
            </Link>
          </Container>
        </nav>
      )}
    </header>
  )
}

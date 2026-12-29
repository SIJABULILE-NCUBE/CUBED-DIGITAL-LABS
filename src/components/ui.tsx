import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Cube, CubeCluster } from './Cubes'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1248px] px-6 ${className}`}>{children}</div>
}

// The small label with a small copper cube that sits above section headings.
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2.5 text-base">
      <Cube className="size-4 text-copper" />
      {children}
    </p>
  )
}

const buttonBase =
  'inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 font-heading text-base font-semibold transition-colors'

export const primaryButton = `${buttonBase} bg-teal text-white hover:bg-teal-dark`
export const secondaryButton = `${buttonBase} border border-fg hover:bg-fg hover:text-canvas`

export function ArrowLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center gap-2 font-heading text-base font-semibold ${light ? 'text-white' : 'text-link'}`}
    >
      <span className="underline decoration-1 underline-offset-4">{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  )
}

export function Badge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-block rounded px-3 py-1 text-base leading-snug ${dark ? 'bg-night-raised text-white' : 'border border-line-strong bg-panel text-fg'}`}
    >
      {children}
    </span>
  )
}

export function Award({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`border-l-2 border-copper pl-4 text-base ${dark ? 'text-white/85' : 'text-muted'}`}>
      First place at the Gauteng AI Community (GAIC) × Tether Advanced AI Foundations Bootcamp Demo Day,{' '}
      <span className="whitespace-nowrap">14 November 2026.</span>
    </p>
  )
}

export function PhoneScreen({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={688}
      height={1250}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      className={`h-auto rounded-[1.75rem] border-[6px] border-phone bg-white ${className}`}
    />
  )
}

export function FounderPhoto({ className = '' }: { className?: string }) {
  return (
    <img
      src="/images/sijabulile-ncube.webp"
      alt="Sijabulile Ncube, founder of Cubed Digital Labs"
      width={900}
      height={1260}
      loading="lazy"
      className={`h-auto w-full rounded-xl border border-line-strong ${className}`}
    />
  )
}

export function PageIntro({
  label,
  title,
  children,
  cubes = 5,
}: {
  label: string
  title: string
  children?: ReactNode
  cubes?: 3 | 5
}) {
  return (
    <div className="overflow-hidden border-b border-line">
      <Container className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <Label>{label}</Label>
          <h1 className="max-w-[18ch]">{title}</h1>
          {children && <div className="mt-6 max-w-[60ch] text-xl text-muted">{children}</div>}
        </div>
        <CubeCluster count={cubes} className="hidden h-auto w-full max-w-sm justify-self-end lg:block" />
      </Container>
    </div>
  )
}

export function ClosingInvitation() {
  return (
    <section className="relative overflow-hidden bg-teal text-white">
      <CubeCluster
        count={5}
        onTeal
        className="pointer-events-none absolute -bottom-24 right-[22%] hidden h-auto w-96 opacity-40 md:block"
      />
      <Container className="relative flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <h2 className="max-w-[16ch]">Tell us what your business needs.</h2>
        <Link
          to="/contact"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-white px-6 py-3 font-heading text-base font-semibold text-[#0e4740] transition-colors hover:bg-[#d9efea] sm:w-auto"
        >
          Discuss your project
        </Link>
      </Container>
    </section>
  )
}

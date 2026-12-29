import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ServiceId } from '../content/services'
import ServiceIcon from './ServiceIcon'
import { WhatsAppLogo } from './WhatsAppLink'

const heading = 'font-heading text-base font-semibold'

function Website() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line-strong pb-3">
        <span className={heading}>Your business</span>
        <span className="flex gap-3" aria-hidden="true">
          {[28, 36, 24].map((width) => (
            <span key={width} className="h-1.5 rounded bg-line-strong" style={{ width }} />
          ))}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.2fr_1fr] items-center gap-5 pt-4">
        <div>
          <p className="font-heading text-xl font-semibold leading-tight">Accounting services for growing firms</p>
          <span className="mt-4 inline-block rounded-md bg-teal px-3 py-1.5 text-base text-white">Request a quotation</span>
        </div>
        <div className="grid h-full max-h-36 grid-cols-2 gap-2" aria-hidden="true">
          <span className="rounded-md bg-copper" />
          <span className="rounded-md bg-teal" />
          <span className="col-span-2 rounded-md bg-link/30" />
        </div>
      </div>
    </div>
  )
}

function Application() {
  const times = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
  return (
    <div>
      <p className={heading}>Select an appointment time</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {times.map((time) => (
          <span
            key={time}
            className={`rounded-md border py-2 text-center text-base ${time === '11:00' ? 'border-teal bg-teal text-white' : time === '10:00' ? 'border-line text-muted line-through' : 'border-line-strong'}`}
          >
            {time}
          </span>
        ))}
      </div>
      <span className="mt-4 block rounded-md bg-copper/25 py-2 text-center text-base font-semibold">Confirm booking</span>
    </div>
  )
}

function Dashboard() {
  const days = [
    ['Mon', 45],
    ['Tue', 62],
    ['Wed', 52],
    ['Thu', 78],
    ['Fri', 100],
    ['Sat', 86],
  ] as const
  return (
    <div className="flex h-full flex-col">
      <p className={heading}>Orders this week</p>
      <div className="mt-4 flex flex-1 items-end gap-3 border-b border-line-strong">
        {days.map(([day, height], index) => (
          <span
            key={day}
            className={`grow-bar flex-1 rounded-t ${day === 'Fri' ? 'bg-copper' : 'bg-link/70'}`}
            style={{ height: `${height}%`, transitionDelay: `${index * 80}ms` }}
          />
        ))}
      </div>
      <div className="mt-2 flex gap-3 text-center text-base text-muted">
        {days.map(([day]) => (
          <span key={day} className="flex-1">
            {day}
          </span>
        ))}
      </div>
    </div>
  )
}

function Automation() {
  const steps: { text: string; icon: ReactNode }[] = [
    { text: 'A customer submits your form', icon: <ServiceIcon id="website" className="size-6 text-link" /> },
    { text: 'The details are added to your records', icon: <ServiceIcon id="dashboard" className="size-6 text-link" /> },
    { text: 'You receive a WhatsApp notification', icon: <WhatsAppLogo className="size-6 text-[#25D366]" /> },
  ]
  return (
    <ol className="flex h-full flex-col justify-center gap-5">
      {steps.map((step, index) => (
        <li key={step.text} className="relative flex items-center gap-4">
          {index < steps.length - 1 && <span aria-hidden="true" className="absolute left-[1.4rem] top-full h-5 w-0.5 bg-copper" />}
          <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line-strong bg-canvas">{step.icon}</span>
          {step.text}
        </li>
      ))}
    </ol>
  )
}

function Support() {
  return (
    <div>
      <p className={heading}>Monthly maintenance report</p>
      <ul className="mt-3">
        {['Software updated', 'Links and forms tested', 'Content reviewed', 'Backup completed'].map((item) => (
          <li key={item} className="flex items-center gap-3 border-b border-line py-2.5 last:border-0">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
              <circle cx="10" cy="10" r="10" fill="#145c54" />
              <path d="M5.5 10.5l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

const visuals: Record<ServiceId, () => ReactNode> = {
  website: Website,
  application: Application,
  dashboard: Dashboard,
  automation: Automation,
  support: Support,
}

// A small example screen for each service. The figures and names are made up.
export default function ServiceVisual({ id }: { id: ServiceId }) {
  const box = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const Visual = visuals[id]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    if (box.current) observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return (
    <figure>
      <div ref={box} className={`rounded-xl bg-night p-4 sm:p-7 ${inView ? 'in-view' : ''}`}>
        <div aria-hidden="true" className="h-64 overflow-hidden rounded-lg border border-line-strong bg-panel p-5 text-fg">
          <Visual />
        </div>
      </div>
      <figcaption className="mt-2 text-base text-muted">Illustrative example</figcaption>
    </figure>
  )
}

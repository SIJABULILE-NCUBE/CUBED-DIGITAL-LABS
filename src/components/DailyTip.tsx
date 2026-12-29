import { useEffect, useState } from 'react'
import { tipForDate, untilMidnight } from '../content/tips'
import { Container } from './ui'

const dateFormat = new Intl.DateTimeFormat('en-ZA', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'Africa/Johannesburg',
})

export default function DailyTip() {
  const [now, setNow] = useState(() => Date.now())
  const tip = tipForDate(now)

  // If the page is left open overnight, change to the new tip at midnight.
  useEffect(() => {
    const timer = setTimeout(() => setNow(Date.now()), untilMidnight(now) + 1000)
    return () => clearTimeout(timer)
  }, [now])

  return (
    <section aria-label="Business tip of the day" className="bg-gold text-[#241a08]">
      <Container>
        <details key={tip.title} className="group">
          <summary className="flex cursor-pointer list-none flex-col gap-4 py-7 focus-visible:outline-[#241a08] md:flex-row md:items-center md:justify-between md:gap-10 md:py-8">
            <span>
              <span className="block text-base">Business tip for {dateFormat.format(now)}</span>
              <span className="mt-1 block font-heading text-2xl font-bold leading-snug tracking-tight">{tip.title}</span>
            </span>
            <span className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-[#241a08] px-6 py-3 font-heading text-base font-semibold text-white">
              <span className="group-open:hidden">Read today’s tip</span>
              <span className="hidden group-open:inline">Close today’s tip</span>
              <svg aria-hidden="true" width="14" height="9" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-open:rotate-180">
                <path d="M1 1l6 6 6-6" />
              </svg>
            </span>
          </summary>
          <div className="grid gap-6 border-t border-[#241a08]/30 pb-9 pt-6 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="text-base!">{tip.topic}</h3>
              <p className="mt-1 max-w-[56ch]">{tip.detail}</p>
            </div>
            <div>
              <h3 className="text-base!">Recommended action today</h3>
              <p className="mt-1 max-w-[56ch]">{tip.action}</p>
            </div>
            <p className="text-base md:col-span-2">
              A new tip is published every day. Tips are for general information and do not replace professional advice.
            </p>
          </div>
        </details>
      </Container>
    </section>
  )
}

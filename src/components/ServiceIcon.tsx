import type { ServiceId } from '../content/services'

const paths: Record<ServiceId, string> = {
  website: 'M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01M7 13h5M7 16h8',
  application: 'M7 2h10v20H7zM11 19h2M10 6h4M10 9.500h4M10 13h4',
  dashboard: 'M4 20V11M9.3 20V5M14.7 20v-6M20 20V8',
  automation: 'M5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM19 14.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM7.5 6l9 5M7.5 18l9-5',
  support: 'M12 3l8 3v6c0 5-3.5 8-8 9.500C7.5 20 4 17 4 12V6zM8.5 12l2.5 2.5 4.5-5',
}

export default function ServiceIcon({ id, className = '' }: { id: ServiceId; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={paths[id]} />
    </svg>
  )
}

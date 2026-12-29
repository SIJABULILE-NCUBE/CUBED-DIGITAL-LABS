import { site, whatsappUrl } from '../content/site'
import { whatsappIcon } from '../content/technologies'

export function WhatsAppLogo({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`}>
      <path d={whatsappIcon} />
    </svg>
  )
}

export default function WhatsAppLink({ className = '', label = 'Chat on WhatsApp:' }: { className?: string; label?: string }) {
  if (!whatsappUrl) return null
  return (
    <a href={whatsappUrl} target="_blank" rel="noreferrer" className={`gap-2.5 ${className}`}>
      <WhatsAppLogo className="size-5 text-[#25D366]" />
      {label} {site.whatsappDisplay}
    </a>
  )
}

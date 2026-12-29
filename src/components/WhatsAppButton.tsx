import { whatsappUrl } from '../content/site'
import { WhatsAppLogo } from './WhatsAppLink'

// The round button that stays in the corner of every page.
export default function WhatsAppButton() {
  if (!whatsappUrl) return null
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgb(0_0_0/0.35)] transition-transform hover:scale-105"
    >
      <WhatsAppLogo className="size-8" />
    </a>
  )
}

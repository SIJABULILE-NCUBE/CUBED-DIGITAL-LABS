import { QRCodeSVG } from 'qrcode.react'
import { whatsappUrl } from '../content/site'

// The code is made from the WhatsApp number in src/content/site.ts, so it updates when the number changes.
export default function WhatsAppQr({ size }: { size: number }) {
  if (!whatsappUrl) return null
  return (
    <div className="inline-block rounded-xl bg-white p-3">
      <QRCodeSVG value={whatsappUrl} size={size} level="M" title="QR code that opens a WhatsApp conversation with Cubed Digital Labs" />
    </div>
  )
}

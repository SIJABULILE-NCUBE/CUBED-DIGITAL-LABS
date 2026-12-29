import { mapUrl, mapEmbedUrl, site, whatsappUrl } from '../content/site'
import { Container, Label, secondaryButton } from './ui'
import WhatsAppLink from './WhatsAppLink'
import WhatsAppQr from './WhatsAppQr'

export default function FindUs() {
  return (
    <section className="border-t border-line">
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        {whatsappUrl && (
          <div>
            <Label>WhatsApp</Label>
            <h2 className="text-2xl!">Chat with us on WhatsApp</h2>
            <p className="mt-3 max-w-[40ch] text-muted">
              Scan the QR code with your phone’s camera to start a conversation. If you are already using your phone, tap the button
              below.
            </p>
            <div className="mt-6">
              <WhatsAppQr size={184} />
            </div>
            <div className="mt-6">
              <WhatsAppLink className={secondaryButton} />
            </div>
          </div>
        )}
        <div>
          <Label>Our location</Label>
          <h2 className="text-2xl!">{site.area}</h2>
          <div className="mt-3 max-w-[56ch] space-y-3 text-muted">
            <p>
              We work with clients throughout South Africa. The map shows Wilrogate Shopping Centre as a nearby landmark, rather
              than our business premises.
            </p>
            <p>Meetings are by appointment. Please contact us to arrange a suitable meeting location.</p>
          </div>
          <iframe
            src={mapEmbedUrl}
            title={`Map of ${site.area}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-80 w-full rounded-xl border border-line-strong bg-panel"
          />
          <a href={mapUrl} target="_blank" rel="noreferrer" className={`${secondaryButton} mt-6`}>
            View nearby landmark on the map
          </a>
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { mapUrl, navigation, site, whatsappUrl } from '../content/site'
import { Cube } from './Cubes'
import { Container } from './ui'
import WhatsAppLink from './WhatsAppLink'
import WhatsAppQr from './WhatsAppQr'

const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.1fr_auto]">
        <div>
          <p className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight">
            <Cube className="size-6 text-copper" />
            {site.name}
          </p>
          <p className="mt-2 max-w-[36ch] text-muted">
            Websites, applications and business systems designed and engineered in South Africa.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
          {[...navigation, { label: 'Contact', to: '/contact' }, { label: 'Privacy', to: '/privacy' }].map((item) => (
            <Link key={item.to} to={item.to} className={link}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start">
          <a href={`mailto:${site.email}`} className={link}>
            Email: {site.email}
          </a>
          <WhatsAppLink className={link} label="WhatsApp:" />
          <a href={mapUrl} target="_blank" rel="noreferrer" className={link}>
            Location: {site.area}
          </a>
        </div>
        {whatsappUrl && (
          <div>
            <WhatsAppQr size={128} />
            <p className="mt-2 max-w-[10rem] text-base text-muted">Scan to chat with us on WhatsApp.</p>
          </div>
        )}
      </Container>
    </footer>
  )
}

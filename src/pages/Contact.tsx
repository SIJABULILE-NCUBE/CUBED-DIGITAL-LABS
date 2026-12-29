import EnquiryForm from '../components/EnquiryForm'
import FindUs from '../components/FindUs'
import { Container, Label, secondaryButton } from '../components/ui'
import WhatsAppLink from '../components/WhatsAppLink'
import { site } from '../content/site'

export default function Contact() {
  return (
    <>
    <Container className="grid gap-12 py-14 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div>
        <Label>Contact</Label>
        <h1 className="max-w-[12ch]">Tell us what your business needs.</h1>
        <p className="mt-6 max-w-[48ch] text-xl text-muted">
          Tell us what you would like to create or improve. Share your goals, any challenges you face and links to an existing
          website, if available.
        </p>
        <p className="mt-8">
          Prefer email?{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-link underline underline-offset-4">
            {site.email}
          </a>
        </p>
        <WhatsAppLink className={`${secondaryButton} mt-6`} />
      </div>
      <EnquiryForm />
    </Container>
    <FindUs />
    </>
  )
}

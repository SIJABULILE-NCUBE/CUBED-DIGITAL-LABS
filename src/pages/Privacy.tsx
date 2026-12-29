import type { ReactNode } from 'react'
import { Container, PageIntro } from '../components/ui'
import { site } from '../content/site'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line-strong py-9 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 className="text-2xl!">{title}</h2>
      <div className="max-w-[65ch] space-y-4 text-muted">{children}</div>
    </section>
  )
}

export default function Privacy() {
  const email = (
    <a href={`mailto:${site.email}`} className="text-fg underline">
      {site.email}
    </a>
  )
  return (
    <>
      <PageIntro label="Privacy" title="Privacy notice">
        <p>This notice explains what happens to the details you share with {site.name} through this website.</p>
      </PageIntro>
      <Container className="pb-24">
        <Section title="What we collect">
          <p>
            When you send an enquiry, we receive your name, email address and project description, plus your company, budget
            and timeline if you choose to add them.
          </p>
          <p>Please do not send ID numbers, banking details or confidential customer information through the form.</p>
        </Section>
        <Section title="Why we use it">
          <p>
            We use your details to reply to your enquiry and discuss your project. We do not sell them or add you to a
            marketing list.
          </p>
        </Section>
        <Section title="Who handles it">
          <p>
            Our website and enquiry form are hosted by Netlify, which receives and stores enquiries on our behalf. Copies are
            also sent to our business email. These providers may process information outside South Africa.
          </p>
          <p>If you message us on WhatsApp, WhatsApp handles that chat under its own privacy policy.</p>
          <p>Netlify may also record technical details, such as IP addresses, to run the website and block spam.</p>
        </Section>
        <Section title="Cookies and tracking">
          <p>
            We do not use advertising or analytics cookies. If you switch between light and dark mode, your browser remembers
            your choice on your device.
          </p>
          <p>The map on our contact page comes from Google, which may set its own cookies when the map loads.</p>
        </Section>
        <Section title="How long we keep it">
          <p>
            We keep your enquiry for as long as we need it to deal with your request or the project that follows, or as the
            law requires. You can ask us to delete it sooner.
          </p>
        </Section>
        <Section title="Your rights">
          <p>
            Under the Protection of Personal Information Act (POPIA), you can ask to see, correct or delete the personal
            information we hold about you, or object to how we use it. Email {email}.
          </p>
          <p>
            If you are not satisfied with our response, you can complain to the Information Regulator of South Africa.
          </p>
        </Section>
      </Container>
    </>
  )
}

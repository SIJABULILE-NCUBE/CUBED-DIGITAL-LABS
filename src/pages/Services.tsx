import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ServiceVisual from '../components/ServiceVisual'
import Technologies from '../components/Technologies'
import { ClosingInvitation, Container, PageIntro } from '../components/ui'
import { services } from '../content/services'

export default function Services() {
  const { hash } = useLocation()

  // The hero tiles link to one service, for example /services#dashboard.
  useEffect(() => {
    if (!hash) return
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 0)
    return () => clearTimeout(timer)
  }, [hash])

  return (
    <>
      <PageIntro label="Services" title="Digital services tailored to your business.">
        <p>Every project begins with understanding how your business works, the challenges you face and what you want to achieve.</p>
      </PageIntro>
      <Container>
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className="grid items-center gap-8 border-b border-line-strong py-12 last-of-type:border-0 md:py-16 lg:grid-cols-2 lg:gap-16"
          >
            <div className="max-w-[54ch]">
              <h2>{service.name}</h2>
              <p className="mt-4 text-xl">{service.summary}</p>
              <h3 className="mt-6 text-base!">Typically includes</h3>
              <p className="mt-1 text-muted">{service.deliverables}</p>
            </div>
            <div className={index % 2 ? 'lg:order-first' : ''}>
              <ServiceVisual id={service.id} />
            </div>
          </section>
        ))}
        <p className="border-t border-line-strong py-8 text-muted">The final deliverables for each project are agreed in your proposal.</p>
      </Container>
      <Technologies />
      <ClosingInvitation />
    </>
  )
}

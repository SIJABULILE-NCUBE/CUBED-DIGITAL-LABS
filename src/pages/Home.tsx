import { Cube } from '../components/Cubes'
import DailyTip from '../components/DailyTip'
import Faq from '../components/Faq'
import Glossary from '../components/Glossary'
import Hero from '../components/Hero'
import ServiceIcon from '../components/ServiceIcon'
import Technologies from '../components/Technologies'
import { ArrowLink, Award, Badge, ClosingInvitation, Container, FounderPhoto, Label, PhoneScreen } from '../components/ui'
import { products } from '../content/products'
import { processSteps, services } from '../content/services'

export default function Home() {
  return (
    <>
      <Hero />
      <DailyTip />

      <section>
        <Container className="py-14 md:py-20">
          <Label>Services</Label>
          <h2 className="max-w-[20ch]">Digital services that support your business.</h2>
          <ul className="mt-10 border-t border-line-strong md:mt-14">
            {services.map((service) => (
              <li key={service.name} className="grid gap-3 border-b border-line-strong py-6 md:grid-cols-2 md:gap-12">
                <h3 className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-teal text-white">
                    <ServiceIcon id={service.id} className="size-6" />
                  </span>
                  {service.name}
                </h3>
                <p className="max-w-[52ch] text-muted">{service.summary}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ArrowLink to="/services">View what each service includes</ArrowLink>
          </div>
        </Container>
      </section>

      <Technologies />
      <Glossary />

      <section className="border-t border-line">
        <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div>
            <Label>Featured work</Label>
            <h2 className="mb-3 text-2xl!">Thembeka</h2>
            <Badge>Demo prototype. Not a live money-transfer service.</Badge>
            <p className="mb-4 mt-4 max-w-[56ch] text-muted">
              An award-winning prototype exploring how people in South Africa can send money home with greater confidence.
            </p>
            <Award />
            <div className="mt-3">
              <ArrowLink to="/work/thembeka">View project</ArrowLink>
            </div>
          </div>
          <div className="flex h-56 w-full shrink-0 items-start justify-center overflow-hidden rounded-xl bg-panel pt-6 md:w-72">
            <PhoneScreen
              src="/images/thembeka-scam-warning.webp"
              alt="Thembeka flags a payment request as high risk and explains the warning signs"
              className="w-40"
            />
          </div>
        </Container>
      </section>

      <section>
        <Container className="grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Label>Process</Label>
            <h2 className="max-w-[16ch]">A structured process from consultation to launch.</h2>
          </div>
          <ol className="border-t border-line-strong">
            {processSteps.map((step, index) => (
              <li key={step.name} className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-line-strong py-6">
                <span aria-hidden="true" className="relative grid size-11 place-items-center font-heading text-base font-bold text-white">
                  <Cube className="absolute inset-0 size-11 text-teal dark:text-[#1f8074]" />
                  <span className="relative">{index + 1}</span>
                </span>
                <div>
                  <h3>{step.name}</h3>
                  <p className="mt-1 max-w-[52ch] text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:gap-10 md:py-14">
          <FounderPhoto className="max-w-28 shrink-0 md:max-w-32" />
          <div>
            <Label>About</Label>
            <h2 className="max-w-[60ch] text-xl! font-medium! leading-relaxed! tracking-normal!">
              Founded by Sijabulile Ncube, Cubed Digital Labs combines software engineering with practical experience in
              financial services and credit risk.
            </h2>
            <div className="mt-2">
              <ArrowLink to="/about">About us</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-8 py-14 md:py-18 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Label>Innovation</Label>
            <h2 className="max-w-[18ch] text-2xl!">Ideas for practical digital solutions.</h2>
          </div>
          <div>
            <ul className="border-t border-line-strong">
              {products.slice(0, 3).map((product) => (
                <li key={product.name} className="flex flex-col items-start gap-3 border-b border-line-strong py-5 sm:flex-row sm:justify-between">
                  <div>
                    <h3 className="text-xl!">{product.name}</h3>
                    <p className="text-muted">{product.purpose}</p>
                  </div>
                  <span className="shrink-0">
                    <Badge>{product.stage}</Badge>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ArrowLink to="/innovation">Explore our product pipeline</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Label>FAQ</Label>
            <h2 className="max-w-[14ch]">Frequently asked questions.</h2>
          </div>
          <Faq />
        </Container>
      </section>

      <ClosingInvitation />
    </>
  )
}

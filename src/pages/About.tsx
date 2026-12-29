import { ArrowLink, ClosingInvitation, Container, FounderPhoto, Label, PageIntro } from '../components/ui'

const approach = [
  {
    name: 'Understand your business',
    text: 'We take time to understand your goals, processes and challenges before recommending a solution.',
  },
  {
    name: 'Communicate clearly',
    text: 'We explain progress, decisions and next steps in plain language, with opportunities for you to review the work.',
  },
  {
    name: 'Pay attention to detail',
    text: 'Our approach draws on the care and judgement required in credit risk, from asking the right questions to checking how each part of a solution works.',
  },
]

export default function About() {
  return (
    <>
      <PageIntro label="About" title="Software engineering grounded in business experience.">
        <p>
          We create websites, applications and business systems designed around your business and the people who use them.
        </p>
      </PageIntro>
      <Container>
        <section className="grid gap-6 border-t border-line py-14 md:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Label>Founder</Label>
            <h2>Sijabulile Ncube</h2>
            <p className="mt-2 text-muted">Founder and Software Engineer</p>
            <FounderPhoto className="mt-8 max-w-sm" />
          </div>
          <div className="max-w-[62ch] space-y-5 lg:self-center">
            <p>
              Sijabulile brings more than a decade of financial services experience, including credit risk, to her work at
              Cubed Digital Labs. This background shaped her ability to understand business processes, ask thoughtful questions
              and pay close attention to detail.
            </p>
            <p>
              As a full-stack software engineer with an Advanced Diploma in Financial Markets, she combines technical skills with
              practical business understanding to develop solutions that address real needs.
            </p>
            <p>
              Her project, the Thembeka app, won first place at the GAIC × Tether Advanced AI Foundations Bootcamp Demo Day on
              14 November 2026. Thembeka is a demonstration prototype exploring how people in South Africa can send money home to
              other African countries with greater confidence. It is not yet a live money-transfer service.
            </p>
            <ArrowLink to="/work/thembeka">Read the Thembeka case study</ArrowLink>
          </div>
        </section>
        <section className="grid gap-6 border-t border-line py-14 md:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Label>Approach</Label>
            <h2 className="max-w-[14ch]">How we approach your project.</h2>
          </div>
          <dl className="border-t border-line-strong">
            {approach.map((item) => (
              <div key={item.name} className="border-b border-line-strong py-6">
                <dt className="font-heading text-xl font-semibold">{item.name}</dt>
                <dd className="mt-1 max-w-[54ch] text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
      <ClosingInvitation />
    </>
  )
}

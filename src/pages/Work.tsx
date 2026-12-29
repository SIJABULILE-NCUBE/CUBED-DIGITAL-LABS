import { ArrowLink, Award, Badge, ClosingInvitation, Container, PageIntro, PhoneScreen } from '../components/ui'

export default function Work() {
  return (
    <>
      <PageIntro label="Work" title="Explore our work.">
        <p>Discover our projects, with clear information about what each one does and its current stage of development.</p>
      </PageIntro>
      <Container className="py-14 md:py-20">
        <article className="grid overflow-hidden rounded-xl bg-night text-white lg:grid-cols-2">
          <div className="p-7 sm:p-12 lg:p-16">
            <h2 className="mb-5">Thembeka</h2>
            <Badge dark>Demo prototype. Not a live money-transfer service.</Badge>
            <p className="my-6 max-w-[42ch] text-xl">
              An award-winning prototype exploring how people in South Africa can send money home to other African countries with greater confidence.
            </p>
            <Award dark />
            <p className="mt-6 text-white/85">Created with JavaScript and QVAC.</p>
            <div className="mt-6">
              <ArrowLink to="/work/thembeka" light>
                View project
              </ArrowLink>
            </div>
          </div>
          <div className="flex h-[28rem] items-start justify-center overflow-hidden bg-night-raised px-6 pt-12 lg:h-auto lg:max-h-[38rem]">
            <PhoneScreen
              eager
              src="/images/thembeka-scam-warning.webp"
              alt="Thembeka flags a payment request as high risk and explains the warning signs"
              className="w-full max-w-72"
            />
          </div>
        </article>
      </Container>
      <ClosingInvitation />
    </>
  )
}

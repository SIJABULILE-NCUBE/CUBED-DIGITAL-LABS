import { Award, Badge, ClosingInvitation, Container, Label, PhoneScreen } from '../components/ui'

const screens = [
  {
    src: '/images/thembeka-id-check.webp',
    alt: 'Thembeka showing that fictional identity details passed a pre-check on the device',
    caption: 'The identity pre-check looks for missing or expired details before anything is submitted.',
  },
  {
    src: '/images/thembeka-safety-check.webp',
    alt: 'Thembeka screen where a sender pastes a payment request to be checked',
    caption: 'The sender pastes the message asking for money.',
  },
  {
    src: '/images/thembeka-scam-warning.webp',
    alt: 'Thembeka flags a payment request as high risk and explains the warning signs',
    caption: 'Thembeka explains the warning signs. The decision stays with the sender.',
  },
]

const features = [
  { name: 'Identity pre-check', text: 'Checks passport or ID details on the device for gaps and expiry dates.' },
  { name: 'Scam and money mule checks', text: 'Looks for warning signs in a payment request and explains them in plain language.' },
  { name: 'True cost comparison', text: 'Shows the fee and the amount received before sending. Rates in the demo are for illustration.' },
  { name: 'People stay in control', text: 'The sender approves the transfer and the recipient confirms it arrived.' },
  { name: 'Made for weak connections', text: 'Lightweight, with key checks designed to run without internet access.' },
]

const row = 'grid gap-6 border-t border-line py-14 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20'

export default function Thembeka() {
  return (
    <>
      <Container className="grid items-center gap-12 py-14 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Label>Case study</Label>
          <h1>Thembeka</h1>
          <p className="mb-6 mt-4 max-w-[34ch] text-2xl leading-snug text-muted">
            Helping people send money home with greater confidence.
          </p>
          <Badge>Demo prototype. Not a live money-transfer service.</Badge>
          <div className="mt-8">
            <Award />
          </div>
          <p className="mt-8 max-w-[60ch]">
            The Thembeka app is an award-winning prototype exploring how people in South Africa can send money home to
            other African countries using USDT, a digital currency designed to track the US dollar. Thembeka means “be
            trustworthy” in Zulu.
          </p>
          <p className="mt-4 text-muted">Made with JavaScript and QVAC, a toolkit for running AI on the device.</p>
        </div>
        <div className="flex justify-center rounded-xl bg-night px-6 py-12">
          <PhoneScreen eager {...screens[2]} className="w-full max-w-72" />
        </div>
      </Container>

      <Container>
        <section className={row}>
          <div>
            <Label>The problem</Label>
            <h2 className="max-w-[16ch]">Sending money home can involve risk.</h2>
          </div>
          <div className="max-w-[62ch] space-y-4 text-muted">
            <p>
              Some people rely on informal carriers and have little protection if something goes wrong. Fees can be unclear
              until the last step, scam messages imitate family members, and internet access is not always reliable.
            </p>
            <p>
              Thembeka was designed to make those risks and costs visible before money moves. Safer and cheaper transfers
              are what the design is aiming for, not results we have measured.
            </p>
          </div>
        </section>

        <section className={row}>
          <div>
            <Label>Who it is for</Label>
            <h2 className="max-w-[16ch]">People supporting family across borders.</h2>
          </div>
          <p className="max-w-[62ch] text-muted">
            People in South Africa sending money to family in countries such as Zimbabwe, Malawi and Mozambique, and the
            relatives who receive it. These are the countries the design was planned around, not routes that are open today.
          </p>
        </section>

        <section className={row}>
          <div>
            <Label>Prototype features</Label>
            <h2 className="max-w-[16ch]">What the demo shows.</h2>
          </div>
          <dl className="border-t border-line-strong">
            {features.map((feature) => (
              <div key={feature.name} className="border-b border-line-strong py-5">
                <dt className="font-heading text-xl font-semibold">{feature.name}</dt>
                <dd className="mt-1 max-w-[56ch] text-muted">{feature.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>

      <section className="bg-panel">
        <Container className="py-14 md:py-18">
          <h2 className="mb-10">Screens from the prototype</h2>
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-14">
            {screens.map((screen) => (
              <figure key={screen.src}>
                <PhoneScreen src={screen.src} alt={screen.alt} className="mx-auto w-full max-w-72 sm:mx-0" />
                <figcaption className="mx-auto mt-4 max-w-72 text-base sm:mx-0">{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-base">All people, documents and amounts shown are fictional.</p>
        </Container>
      </section>

      <section className="bg-night text-white">
        <Container className="grid gap-6 py-14 md:py-18 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <Label>Important limits</Label>
            <h2 className="max-w-[16ch]">A demonstration, not a financial service.</h2>
          </div>
          <div className="max-w-[62ch] space-y-4 text-white/85">
            <p>
              Thembeka does not move real money. The wallet and the licensed provider in the demo are simulated, and actual
              transfers would need an internet connection.
            </p>
            <p>
              The identity pre-check is not a completed KYC check, which a licensed provider would still have to carry out.
              The scam check can miss things, so it gives a warning rather than a guarantee.
            </p>
          </div>
        </Container>
      </section>

      <Container>
        <section className={`${row} border-t-0`}>
          <div>
            <Label>Our role</Label>
            <h2 className="max-w-[16ch]">Created by our founder for Demo Day.</h2>
          </div>
          <p className="max-w-[62ch] text-muted">
            Sijabulile Ncube created Thembeka for the Gauteng AI Community (GAIC) × Tether Advanced AI Foundations Bootcamp, drawing on her
            experience of banking, fraud risk and customer identity checks.
          </p>
        </section>
        <section className={row}>
          <div>
            <Label>What comes next</Label>
            <h2 className="max-w-[16ch]">Further development is planned.</h2>
          </div>
          <p className="max-w-[62ch] text-muted">
            The next steps we are considering include more features and testing, voice support and African language
            translation. Any launch would need to happen through a licensed partner, and no launch date has been set.
          </p>
        </section>
      </Container>
      <ClosingInvitation />
    </>
  )
}

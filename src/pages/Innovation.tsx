import { ArrowLink, Badge, ClosingInvitation, Container, PageIntro } from '../components/ui'
import { products } from '../content/products'

export default function Innovation() {
  return (
    <>
      <PageIntro label="Innovation" cubes={3} title="Ideas for practical digital solutions.">
        <p>
          Alongside our client services, we are exploring products that address everyday challenges in financial services and
          business operations. Each product’s current stage and proposed next step are outlined below.
        </p>
      </PageIntro>
      <Container className="pb-20 md:pb-28">
        {products.map((product) => (
          <article key={product.name} className="grid gap-8 border-t border-line-strong py-12 first:border-t-0 md:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <h2 className="mb-4">{product.name}</h2>
              <Badge>{product.stageNote ? `${product.stage}. ${product.stageNote}` : product.stage}</Badge>
              {product.link && (
                <div className="mt-5">
                  <ArrowLink to={product.link}>Read the case study</ArrowLink>
                </div>
              )}
            </div>
            <dl className="max-w-[60ch] space-y-6">
              <div>
                <dt className="font-heading text-base font-semibold">The problem</dt>
                <dd className="mt-1 text-xl">{product.problem}</dd>
              </div>
              <div>
                <dt className="font-heading text-base font-semibold">Who it is for</dt>
                <dd className="mt-1 text-muted">{product.audience}</dd>
              </div>
              <div>
                <dt className="font-heading text-base font-semibold">Next milestone</dt>
                <dd className="mt-1 text-muted">{product.nextMilestone}</dd>
              </div>
            </dl>
          </article>
        ))}
      </Container>
      <ClosingInvitation />
    </>
  )
}

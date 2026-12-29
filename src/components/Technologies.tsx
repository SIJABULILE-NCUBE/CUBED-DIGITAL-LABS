import { technologies } from '../content/technologies'
import { Container, Label } from './ui'

export default function Technologies() {
  return (
    <section className="border-t border-line bg-panel">
      <Container className="py-14 md:py-20">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Label>Technology</Label>
            <h2 className="max-w-[20ch]">The technology behind your website or application.</h2>
          </div>
          <p className="max-w-[54ch] text-muted">
            We select technologies that suit your project, budget and ongoing maintenance needs.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {technologies.map((tech) => (
            <li
              key={tech.name}
              className="flex items-center gap-3 rounded-lg border border-line-strong bg-canvas px-4 py-4 font-heading text-base font-semibold lg:flex-col lg:py-6 lg:text-center"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill={tech.color} className="size-7 shrink-0 lg:size-9">
                <path d={tech.path} />
              </svg>
              {tech.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

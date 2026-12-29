import { Fragment, useState } from 'react'
import { glossary, type Term } from '../content/glossary'
import { Cube } from './Cubes'
import { Container, Label } from './ui'

function Meaning({ entry }: { entry: Term }) {
  return (
    <div aria-live="polite" className="rounded-xl border border-line-strong bg-panel p-6 lg:min-h-64 lg:p-8">
      <h3 className="flex items-start gap-3 text-2xl!">
        <Cube className="mt-1 size-6 text-copper" />
        {entry.term}
      </h3>
      <p className="mt-4 text-xl">{entry.meaning}</p>
      <p className="mt-4 text-muted">
        <span className="font-semibold text-fg">Example: </span>
        {entry.example}
      </p>
    </div>
  )
}

export default function Glossary() {
  const [group, setGroup] = useState(0)
  const [selected, setSelected] = useState(0)
  const { terms } = glossary[group]

  return (
    <section className="border-t border-line">
      <Container className="py-14 md:py-20">
        <Label>Plain-language guide</Label>
        <h2 className="max-w-[22ch]">Technical terms, explained simply.</h2>
        <p className="mt-4 max-w-[60ch] text-muted">
          You do not need technical knowledge to work with us. Choose a topic, then select a term to see what it means.
        </p>
        <div role="group" aria-label="Topics" className="mt-8 grid grid-cols-2 gap-x-6 border-b border-line-strong sm:flex sm:gap-8">
          {glossary.map((item, index) => (
            <button
              key={item.group}
              type="button"
              aria-pressed={index === group}
              onClick={() => {
                setGroup(index)
                setSelected(0)
              }}
              className={`-mb-px min-h-12 border-b-[3px] py-2 text-left font-heading text-base font-semibold ${
                index === group ? 'border-copper' : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {item.group}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <ul className="flex flex-wrap content-start gap-3">
            {terms.map((item, index) => (
              <Fragment key={item.term}>
                <li>
                  <button
                    type="button"
                    aria-pressed={index === selected}
                    onClick={() => setSelected(index)}
                    className={`min-h-12 rounded-lg border px-4 py-2.5 text-left font-heading text-base font-semibold transition-colors ${
                      index === selected ? 'border-teal bg-teal text-white' : 'border-line-strong bg-panel hover:border-fg'
                    }`}
                  >
                    {item.term}
                  </button>
                </li>
                {/* On phones, the meaning opens directly below the selected term. */}
                {index === selected && (
                  <li className="basis-full lg:hidden">
                    <Meaning entry={item} />
                  </li>
                )}
              </Fragment>
            ))}
          </ul>
          <div className="hidden lg:block">
            <Meaning entry={terms[selected]} />
          </div>
        </div>
      </Container>
    </section>
  )
}

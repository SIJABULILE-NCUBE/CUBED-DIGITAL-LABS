import { faqs } from '../content/services'

export default function Faq() {
  return (
    <div className="border-t border-line-strong">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-line-strong">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-heading text-lg font-semibold">
            {faq.question}
            <svg
              aria-hidden="true"
              width="14"
              height="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 transition-transform group-open:rotate-180"
            >
              <path d="M1 1l6 6 6-6" />
            </svg>
          </summary>
          <p className="max-w-[60ch] pb-6 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

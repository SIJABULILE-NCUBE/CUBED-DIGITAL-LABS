import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { isLocalPreview, sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from '../lib/enquiry'
import { primaryButton } from './ui'

const empty: Enquiry = { name: '', email: '', company: '', message: '', budget: '', timeline: '', website: '' }

const fields: {
  id: Exclude<keyof Enquiry, 'website'>
  label: string
  type?: string
  autoComplete?: string
  hint?: string
  max: number
}[] = [
  { id: 'name', label: 'Name', autoComplete: 'name', max: 100 },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email', max: 254 },
  { id: 'company', label: 'Company (optional)', autoComplete: 'organization', max: 150 },
  { id: 'message', label: 'Project description', hint: 'What would you like to create or improve, and who will use it?', max: 3000 },
  { id: 'budget', label: 'Budget (optional)', hint: 'An estimated amount or range is enough.', max: 100 },
  { id: 'timeline', label: 'Timeline (optional)', hint: 'When would you like the project to be completed?', max: 150 },
]

type Status = 'idle' | 'sending' | 'sent' | 'failed'

export default function EnquiryForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [attempt, setAttempt] = useState(0)
  const message = useRef<HTMLDivElement>(null)

  // Move focus to the result, so keyboard and screen reader users know what happened.
  useEffect(() => {
    if (attempt > 0) message.current?.focus()
  }, [attempt])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (status === 'sending') return
    const found = validateEnquiry(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus('idle')
      setAttempt((count) => count + 1)
      return
    }
    setStatus('sending')
    const sent = await sendEnquiry(values)
    setStatus(sent ? 'sent' : 'failed')
    if (sent) setValues(empty)
    setAttempt((count) => count + 1)
  }

  if (status === 'sent') {
    return (
      <div ref={message} tabIndex={-1} role="status" className="rounded-lg border-l-4 border-teal bg-panel p-6 md:p-8">
        <h2 className="text-2xl!">Your enquiry has been sent</h2>
        <p className="mt-3">Thank you for contacting {site.name}. We will reply to the email address you gave us.</p>
      </div>
    )
  }

  const errorList = Object.entries(errors)

  return (
    <form name="project-enquiry" noValidate onSubmit={handleSubmit} className="space-y-6">
      {/* Shows only on your own computer. It disappears by itself on the live website. */}
      {isLocalPreview && (
        <p className="rounded-lg bg-panel p-4 text-base">
          Preview only: This form is not yet accepting enquiries. Please contact us by email or WhatsApp.
        </p>
      )}

      {errorList.length > 0 && (
        <div ref={message} tabIndex={-1} role="alert" className="rounded-lg border-l-4 border-danger bg-panel p-5">
          <p className="font-heading font-semibold">Please check these fields</p>
          <ul className="mt-2 list-disc pl-5">
            {errorList.map(([id, text]) => (
              <li key={id}>
                <a href={`#${id}`} className="underline" onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(id)?.focus()
                }}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === 'failed' && (
        <div ref={message} tabIndex={-1} role="alert" className="rounded-lg border-l-4 border-danger bg-panel p-5">
          <p className="font-heading font-semibold">Your enquiry was not sent</p>
          <p className="mt-1">
            Your information has been kept. Please try again, or email{' '}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      {fields.map((field) => {
        const error = errors[field.id]
        const describedBy = [field.hint && `${field.id}-hint`, error && `${field.id}-error`].filter(Boolean).join(' ')
        const shared = {
          id: field.id,
          name: field.id,
          value: values[field.id],
          maxLength: field.max,
          autoComplete: field.autoComplete,
          required: !field.label.includes('optional'),
          'aria-invalid': error ? true : undefined,
          'aria-describedby': describedBy || undefined,
          onChange: (event: { target: { value: string } }) =>
            setValues((current) => ({ ...current, [field.id]: event.target.value })),
          className: `mt-2 block w-full rounded-lg border bg-field px-4 py-3 ${error ? 'border-2 border-danger' : 'border-field-line'}`,
        }
        return (
          <div key={field.id}>
            <label htmlFor={field.id} className="font-heading text-base font-semibold">
              {field.label}
            </label>
            {field.hint && (
              <p id={`${field.id}-hint`} className="text-base text-muted">
                {field.hint}
              </p>
            )}
            {field.id === 'message' ? <textarea rows={6} {...shared} /> : <input type={field.type ?? 'text'} {...shared} />}
            {error && (
              <p id={`${field.id}-error`} className="mt-2 text-base font-semibold text-danger">
                {error}
              </p>
            )}
          </div>
        )
      })}

      {/* Hidden from people. Spam bots tend to fill it in, and Netlify then ignores the message. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
          />
        </label>
      </div>

      <button type="submit" disabled={status === 'sending'} className={`${primaryButton} w-full disabled:opacity-70 sm:w-auto`}>
        {status === 'sending' ? 'Sending your enquiry' : 'Send project enquiry'}
      </button>

      <p className="text-base text-muted">
        We use the information you provide to respond to your enquiry. Please do not include ID numbers, banking details or
        other sensitive information. Read our{' '}
        <Link to="/privacy" className="text-fg underline">
          privacy notice
        </Link>
        .
      </p>
    </form>
  )
}

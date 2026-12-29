export type Enquiry = {
  name: string
  email: string
  company: string
  message: string
  budget: string
  timeline: string
  website: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a full email address, such as name@company.co.za.'
  }
  if (values.message.trim().length < 20) errors.message = 'Please describe your project in at least 20 characters.'
  return errors
}

// There is no Netlify on your own computer, so nothing can be sent from there.
export const isLocalPreview = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)

// Returns true only when Netlify has accepted the enquiry.
export async function sendEnquiry(values: Enquiry): Promise<boolean> {
  if (isLocalPreview) return false
  const body = new URLSearchParams({ 'form-name': 'project-enquiry' })
  for (const [key, value] of Object.entries(values)) body.set(key, value.trim())
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
    return response.ok
  } catch {
    return false
  }
}

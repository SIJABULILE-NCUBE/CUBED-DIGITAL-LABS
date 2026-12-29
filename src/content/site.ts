// Business details used across the whole site. Change them here once.
export const site = {
  name: 'Cubed Digital Labs',
  url: 'https://cubeddigital.co.za',
  email: 'info@cubeddigital.co.za',
  // WhatsApp number in international format, with no plus or spaces. The button, links and
  // QR code all use it, so when the WhatsApp Business number is ready, change these two lines.
  // Set whatsappNumber to null to hide WhatsApp everywhere.
  whatsappNumber: '27743314940' as string | null,
  whatsappDisplay: '074 331 4940',
  whatsappMessage: 'Hi Cubed Digital Labs. Can we discuss a website or application for my business?',
  area: 'Wilrogate, Krugersdorp',
  // The map pin is a public landmark, not your address.
  mapPlace: 'Wilrogate Shopping Centre, CR Swart Road, Wilro Park, South Africa',
}

export const whatsappUrl = site.whatsappNumber
  ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`
  : null
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapPlace)}&z=14&output=embed`
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapPlace)}`

export const navigation = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Innovation', to: '/innovation' },
  { label: 'About', to: '/about' },
]

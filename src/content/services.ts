export type ServiceId = 'website' | 'application' | 'dashboard' | 'automation' | 'support'

export const services: { id: ServiceId; name: string; summary: string; deliverables: string }[] = [
  {
    id: 'website',
    name: 'Business websites',
    summary: 'Professional websites that showcase your services and make it easy for customers to enquire.',
    deliverables: 'Page planning, content guidance, mobile-friendly design, an enquiry form, domain configuration and launch.',
  },
  {
    id: 'application',
    name: 'Custom web applications',
    summary: 'Applications that help your customers make bookings, submit applications, place orders or manage information.',
    deliverables: 'User journey planning, interactive prototypes for your review, application development and user access controls where needed.',
  },
  {
    id: 'dashboard',
    name: 'Business systems and dashboards',
    summary: 'Systems that organise your information, simplify daily administration and help you make informed decisions.',
    deliverables: 'Process mapping, database design, management dashboards, downloadable reports and a handover session for your team.',
  },
  {
    id: 'automation',
    name: 'Integrations and automation',
    summary: 'We connect your existing systems to reduce repetitive tasks and simplify daily operations.',
    deliverables: 'System integrations, scheduled tasks, automated notifications and documentation explaining how everything works.',
  },
  {
    id: 'support',
    name: 'Maintenance and support',
    summary: 'Ongoing maintenance to keep your website or application up to date and running reliably after launch.',
    deliverables: 'Content updates, software updates, bug fixes and minor improvements within an agreed scope.',
  },
]

export const processSteps = [
  { name: 'Discover', text: 'We establish how your business operates, identify your requirements and agree on the scope and priorities.' },
  { name: 'Design', text: 'We prepare the structure and visual design for your approval before development begins.' },
  { name: 'Engineer', text: 'We develop your website or application in stages, with opportunities for you to review our progress.' },
  { name: 'Test and launch', text: 'We test your website or application on mobile and desktop devices, prepare it for launch and complete the handover.' },
  { name: 'Support', text: 'We provide ongoing maintenance within an agreed scope as your business grows.' },
]

export const faqs = [
  {
    question: 'How do we begin?',
    answer: 'Send us an enquiry that outlines your business, your requirements and the outcome you would like to achieve. We will then discuss the scope and next steps with you.',
  },
  {
    question: 'What determines the cost and timeline?',
    answer:
      'Cost and timeline depend on the features required, any connections to other systems, the readiness of your content and the complexity of the work. These are confirmed in a written proposal.',
  },
  {
    question: 'What information do you need from me?',
    answer:
      'We usually require your logo, service information, approved wording and suitable images. We will advise you at an early stage if anything is outstanding.',
  },
  {
    question: 'Who owns the completed work?',
    answer: 'Ownership, third-party licences and handover are set out in the project agreement before work begins.',
  },
  {
    question: 'Do you provide support after launch?',
    answer: 'Yes. We offer ongoing maintenance, with the level of support agreed according to your requirements.',
  },
]

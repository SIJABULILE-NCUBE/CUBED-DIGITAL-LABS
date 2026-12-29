// Browser tab titles and the descriptions shown by Google and in shared links.
export type PageMeta = { path: string; title: string; description: string }

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Cubed Digital Labs | Websites, applications and business systems',
    description:
      'A South African software lab that designs and develops professional websites, custom applications and business systems.',
  },
  {
    path: '/work',
    title: 'Work | Cubed Digital Labs',
    description: 'Projects by Cubed Digital Labs, what each one does and its current stage of development.',
  },
  {
    path: '/work/thembeka',
    title: 'Thembeka case study | Cubed Digital Labs',
    description:
      'Thembeka is an award-winning demo prototype exploring how people in South Africa can send money home with greater confidence.',
  },
  {
    path: '/services',
    title: 'Services | Cubed Digital Labs',
    description:
      'Business websites, custom web applications, dashboards, integrations and ongoing support for South African businesses.',
  },
  {
    path: '/innovation',
    title: 'Innovation | Cubed Digital Labs',
    description: 'The products we are exploring alongside our client work, and the stage each one has reached.',
  },
  {
    path: '/about',
    title: 'About | Cubed Digital Labs',
    description: 'Founded by Sijabulile Ncube, combining software engineering with experience in financial services and credit risk.',
  },
  {
    path: '/contact',
    title: 'Discuss your project | Cubed Digital Labs',
    description: 'Tell us what you would like to create or improve, and we will discuss the scope and next steps with you.',
  },
  {
    path: '/privacy',
    title: 'Privacy notice | Cubed Digital Labs',
    description: 'What we collect when you send an enquiry, why we need it and what your rights are.',
  },
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page not found | Cubed Digital Labs',
  description: 'This page does not exist.',
}

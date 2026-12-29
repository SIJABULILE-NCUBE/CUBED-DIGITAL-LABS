// The "Technical terms explained" section on the homepage reads from this list.
// To add a term, copy a line into the group where it belongs.
export type Term = { term: string; meaning: string; example: string }

export const glossary: { group: string; terms: Term[] }[] = [
  {
    group: 'Planning your project',
    terms: [
      { term: 'Scope', meaning: 'A written list of what is included in the project and what is not.', example: 'Five pages and an enquiry form are included. An online shop is not.' },
      { term: 'Proposal', meaning: 'A document that sets out the work, the cost and the timeline for your approval.', example: 'You review and accept the proposal before work begins.' },
      { term: 'Wireframe', meaning: 'A simple outline of a page that shows where everything will go, before colours and images are added.', example: 'It is similar to a floor plan for a house.' },
      { term: 'Prototype', meaning: 'An early version used to test an idea before the final product is completed.', example: 'You try the main screens and suggest changes early.' },
      { term: 'Software engineering', meaning: 'The careful planning, writing and testing of the software behind your website or system.', example: 'Each part is tested before it is used by your customers.' },
      { term: 'Milestone', meaning: 'An agreed point in the project at which a specific part is complete.', example: 'Your approval of the design is one milestone.' },
      { term: 'Revision', meaning: 'A change you request after reviewing the work.', example: 'You ask for a different photograph on the homepage.' },
      { term: 'Website content', meaning: 'The words, photographs, videos and documents that appear on your website.', example: 'Your service descriptions and team photographs.' },
    ],
  },
  {
    group: 'Your website',
    terms: [
      { term: 'Website', meaning: 'A set of pages about your business that people can open on a phone or computer.', example: 'A customer reads about your services and sends an enquiry.' },
      { term: 'Landing page', meaning: 'A single page with one purpose, such as promoting a service or collecting enquiries.', example: 'An advertisement leads to a page about one special offer.' },
      { term: 'Web application', meaning: 'A website that lets people complete a task, rather than only read information.', example: 'A client signs in, selects a time and confirms a booking.' },
      { term: 'Mobile-friendly design', meaning: 'A layout that adjusts itself to fit any screen, whether a phone, tablet or computer.', example: 'Text remains readable on a phone without zooming in.' },
      { term: 'User experience (UX)', meaning: 'How easy and pleasant it is for people to use your website.', example: 'A customer finds your prices quickly, without searching for them.' },
      { term: 'Call to action', meaning: 'A button or sentence that tells visitors what to do next.', example: '“Request a quotation” or “Book an appointment”.' },
      { term: 'Online shop (e-commerce)', meaning: 'A website where customers can select products and pay for them.', example: 'A customer orders and pays at any time of day.' },
      { term: 'Payment gateway', meaning: 'The secure service that processes card and online payments for your website.', example: 'It performs the same role as a card machine in a shop.' },
    ],
  },
  {
    group: 'Behind the scenes',
    terms: [
      { term: 'Domain name', meaning: 'The address people type to reach your website.', example: 'Our domain name is cubeddigital.co.za.' },
      { term: 'Hosting', meaning: 'The service that keeps your website online so that people can visit it at any time.', example: 'If a domain name is your address, hosting is the premises.' },
      { term: 'Front end', meaning: 'The part of a website that visitors see and use.', example: 'The pages, buttons, menus and images.' },
      { term: 'Back end', meaning: 'The part that works out of sight to process and store information.', example: 'It saves a booking and sends the confirmation.' },
      { term: 'Database', meaning: 'An organised, searchable store of information.', example: 'All your customer records are kept in one place.' },
      { term: 'Content management system (CMS)', meaning: 'A tool that lets you update your website yourself, without writing code.', example: 'You sign in and change a price or add a photograph.' },
      { term: 'Integration', meaning: 'A connection that allows two systems to share information.', example: 'An order on your website also appears in your accounting system.' },
      { term: 'API', meaning: 'The agreed way in which two systems exchange information.', example: 'It is similar to a waiter who carries your order to the kitchen and returns with your meal.' },
      { term: 'Automation', meaning: 'Work that a system completes for you, without anyone doing it by hand.', example: 'A client receives a reminder the day before an appointment.' },
      { term: 'Dashboard', meaning: 'One screen that shows the most important information about your business.', example: 'You see today’s orders, payments and bookings together.' },
      { term: 'Security certificate (SSL)', meaning: 'Protection that scrambles information while it travels between a visitor and your website.', example: 'The website address begins with “https”.' },
    ],
  },
  {
    group: 'Launch and support',
    terms: [
      { term: 'Testing', meaning: 'Checking that everything works correctly before your customers use it.', example: 'We submit the enquiry form and confirm that the message arrives.' },
      { term: 'Going live', meaning: 'The moment your website becomes available to the public.', example: 'Anyone can now open your website address.' },
      { term: 'Handover', meaning: 'The stage at which you receive the completed work, access details and guidance.', example: 'We show you how to use your new system.' },
      { term: 'Search engine optimisation (SEO)', meaning: 'Improvements that help people to find your website through Google and other search engines.', example: 'Someone searches for a service in your area and your website is listed.' },
      { term: 'Website analytics', meaning: 'Reports that show how people find and use your website.', example: 'You see which page receives the most visits.' },
      { term: 'Bug', meaning: 'A fault that causes something to work incorrectly.', example: 'A button that does not respond when it is selected.' },
      { term: 'Backup', meaning: 'A spare copy of your website and its information.', example: 'If something is deleted in error, it can be restored.' },
      { term: 'Maintenance', meaning: 'Regular work that keeps your website secure, current and reliable.', example: 'Software updates, corrections and small content changes.' },
    ],
  },
]

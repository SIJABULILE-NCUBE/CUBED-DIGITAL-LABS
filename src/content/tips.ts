// One tip is shown each day. The list starts again once every tip has been shown.
// To add a tip, copy a line and change the wording.
export type Tip = { topic: string; title: string; detail: string; action: string }

export const tips: Tip[] = [
  { topic: 'Cash flow', title: 'Issue invoices on the day the work is completed', detail: 'Payment terms usually start when the client receives the invoice. A delay in sending it is a delay in being paid.', action: 'Send any invoice that is still outstanding for completed work.' },
  { topic: 'Website', title: 'Give every page one clear next step', detail: 'Visitors are more likely to act when a page asks them to do one thing, such as requesting a quotation or making a booking.', action: 'Open your homepage and confirm that the main button is easy to see.' },
  { topic: 'Finance', title: 'Separate business and personal finances', detail: 'A dedicated business account simplifies record keeping and gives lenders a clear view of how the business performs.', action: 'List any business expenses that still come from your personal account.' },
  { topic: 'Security', title: 'Turn on two-step verification', detail: 'A second step at sign-in helps to protect your accounts, even if a password is stolen.', action: 'Start with your email account, because it can be used to reset your other passwords.' },
  { topic: 'Customers', title: 'Respond to enquiries promptly', detail: 'Many customers contact several businesses at once. A prompt, courteous response shows that you are reliable.', action: 'Prepare a short standard reply that you can send as soon as an enquiry arrives.' },
  { topic: 'Finance', title: 'Know your break-even point', detail: 'This is the income you need each month to cover your costs. It supports better decisions on pricing and spending.', action: 'Add up your fixed monthly costs and compare the total with your average income.' },
  { topic: 'Marketing', title: 'Claim your Google Business Profile', detail: 'A profile helps customers to find your contact details, trading hours and location on Google Search and Maps.', action: 'Search for your business name on Google and check that the details are correct.' },
  { topic: 'Contracts', title: 'Confirm the scope of work in writing', detail: 'A written scope, price and timeline helps both parties to avoid misunderstandings later.', action: 'Review your quotation template and add a section on what is not included.' },
  { topic: 'Website', title: 'Test your website on a mobile phone', detail: 'Many customers will first see your business on a small screen. Text, buttons and forms should be easy to use there.', action: 'Complete your own enquiry form on your phone and note anything that is difficult.' },
  { topic: 'Operations', title: 'Document your most frequent task', detail: 'A written process makes it easier to train staff, delegate work and maintain a consistent standard.', action: 'Write down the steps of one task that you complete every week.' },
  { topic: 'Privacy', title: 'Collect only the information you need', detail: 'South African privacy law, known as POPIA, expects businesses to collect personal information for a specific purpose and to protect it.', action: 'Review one form and remove any question that is not necessary.' },
  { topic: 'Cash flow', title: 'Request a deposit before work begins', detail: 'A deposit confirms the client’s commitment and helps to cover your initial costs.', action: 'State your deposit terms clearly on your next quotation.' },
  { topic: 'Marketing', title: 'Ask new clients how they found you', detail: 'The answers show which marketing activities bring in work and which can be reduced.', action: 'Add the question to your enquiry form or first telephone call.' },
  { topic: 'Security', title: 'Verify changes to banking details', detail: 'Fraudsters may pose as suppliers and ask for payments to be sent to a new account.', action: 'Confirm any change by calling a number you already have on record.' },
  { topic: 'Pricing', title: 'Price according to value', detail: 'Clients pay for a result. Your price should reflect the benefit you provide as well as the hours you work.', action: 'Describe the result of your main service in one sentence and add it to your quotations.' },
  { topic: 'Website', title: 'Keep your contact details consistent', detail: 'Different telephone numbers or addresses across platforms can confuse customers and reduce trust.', action: 'Compare the details on your website, Google profile and social media pages.' },
  { topic: 'Operations', title: 'Back up your records automatically', detail: 'Equipment can fail or be stolen. An automatic backup helps you to recover important information quickly.', action: 'Confirm when your last backup took place and that you can open the files.' },
  { topic: 'Customers', title: 'Stay in contact with existing clients', detail: 'A client who already trusts you may need further work or recommend you to others.', action: 'Send a short follow-up message to one past client.' },
  { topic: 'Finance', title: 'Review your subscriptions every quarter', detail: 'Small monthly payments can continue long after a service is no longer used.', action: 'Check your latest bank statement and cancel one service you do not need.' },
  { topic: 'Marketing', title: 'Request a review after a successful project', detail: 'Genuine reviews help prospective customers to decide with confidence.', action: 'Ask one satisfied client to write a short, honest review.' },
  { topic: 'Website', title: 'Use photographs of your own work', detail: 'Genuine photographs show customers what they can expect and set you apart from businesses that use stock images.', action: 'Take three clear photographs of your work in natural light.' },
  { topic: 'Finance', title: 'Set money aside for tax', detail: 'Reserving a portion of each payment helps you to avoid pressure when tax is due.', action: 'Ask your accountant or tax practitioner what portion suits your business.' },
  { topic: 'Customers', title: 'Answer common questions on your website', detail: 'Clear answers save time for your team and help customers to make decisions sooner.', action: 'Write down the three questions customers ask most often.' },
  { topic: 'Operations', title: 'Automate one repetitive task', detail: 'Reminders, confirmations and follow-up messages can often be sent without manual work.', action: 'Identify one message that you type repeatedly each week.' },
  { topic: 'Security', title: 'Use a different password for each account', detail: 'If one service is compromised, a unique password helps to keep your other accounts secure.', action: 'Consider a reputable password manager for your business accounts.' },
  { topic: 'Planning', title: 'Set one priority for the week', detail: 'A single clear priority makes it easier to decide what can wait.', action: 'Write down the one result that would make this week successful.' },
  { topic: 'Website', title: 'Remove outdated information', detail: 'Expired promotions and old trading hours can make a business appear inactive.', action: 'Read one page of your website and update anything that is no longer correct.' },
  { topic: 'Finance', title: 'Follow up overdue payments politely', detail: 'A courteous reminder is often enough, and a consistent process keeps the relationship professional.', action: 'Send a reminder for your oldest unpaid invoice.' },
  { topic: 'Marketing', title: 'Describe benefits before features', detail: 'Customers want to know how a service will help them before they consider the detail.', action: 'Rewrite one service description so that it begins with the benefit to the customer.' },
  { topic: 'Planning', title: 'Keep key documents in one place', detail: 'Registration, tax and banking documents are often requested at short notice by clients and lenders.', action: 'Create one secure folder and note the expiry date of each document.' },
]

const DAY = 86_400_000
const SOUTH_AFRICA_OFFSET = 2 * 3_600_000 // South Africa is always two hours ahead of UTC.

// Changes at midnight, South African time.
export const tipForDate = (now: number) => tips[Math.floor((now + SOUTH_AFRICA_OFFSET) / DAY) % tips.length]
export const untilMidnight = (now: number) => DAY - ((now + SOUTH_AFRICA_OFFSET) % DAY)

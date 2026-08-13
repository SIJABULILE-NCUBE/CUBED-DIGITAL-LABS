export interface Tip {
  t: string;
  d: string;
}

/** Practical business tips, aimed at the small business owners who visit the site. */
export const tips: Tip[] = [
  { t: "Get paid faster by asking sooner", d: "Invoices sent the same day a job finishes get paid noticeably faster than ones sent at month end. The longer you wait to ask, the longer you wait to be paid." },
  { t: "Keep business and personal money apart", d: "A separate business bank account makes tax season simpler, makes your books credible to a lender, and shows you exactly what the business really earns." },
  { t: "Know your break-even number", d: "The amount you must bring in each month just to cover costs. Once you know it, every pricing and spending decision becomes far easier to make." },
  { t: "Your quote is a document, not a chat", d: "Putting scope, price and timeline in writing before work starts prevents most client disputes before they can happen." },
  { t: "Cash flow kills more businesses than profit", d: "A profitable business can still fail if the money arrives later than the bills do. Track when cash actually lands, not just what you have invoiced." },
  { t: "Deposits protect both sides", d: "Asking for a deposit before starting work filters out clients who were never going to commit, and covers your time if a project stalls." },
  { t: "Repeat customers cost less than new ones", d: "Winning a new customer almost always costs more than keeping an existing one. A follow-up message to a past client is often the cheapest marketing you can do." },
  { t: "Price on value, not on hours", d: "Clients buy the result, not your time. If your work saves them money or wins them customers, that is what the price should reflect." },
  { t: "Write down how you do things", d: "A simple written process for your most repeated task means you can hand it over, train someone, or step away without everything stopping." },
  { t: "Check your business credit record", d: "Just like a personal credit score, a business record affects the finance you can access and the terms suppliers offer. Check it before you need it." },
  { t: "One clear call to action beats five", d: "A website that asks visitors to do one obvious thing converts better than one offering many options at once." },
  { t: "Answer speed wins work", d: "Many small businesses lose enquiries simply by replying too late. Being first to respond is often the whole reason you get chosen." },
  { t: "Back up before you need to", d: "Most data loss stories start with something routine, not something dramatic. An automatic backup costs far less than reconstructing your records." },
  { t: "Protect customer data properly", d: "Under POPIA, personal information should only be collected for a specific purpose and kept only as long as that purpose requires. Collect less, and you risk less." },
  { t: "Review your subscriptions quarterly", d: "Software and service subscriptions quietly accumulate. A quarterly review of what leaves your account often frees up meaningful cash." },
  { t: "Ask every new client how they found you", d: "One question, asked consistently, tells you which marketing is actually working and which you can stop paying for." },
];

/**
 * Picks the current tip. Rotates twice a day, at 06:00 and 18:00 local time,
 * so a returning visitor sees something new later the same day.
 */
export function getTodaysTip(): Tip {
  const now = new Date();
  const shifted = new Date(now.getTime() - 6 * 60 * 60 * 1000);
  const halfDayNumber = Math.floor(shifted.getTime() / (12 * 60 * 60 * 1000));
  return tips[((halfDayNumber % tips.length) + tips.length) % tips.length];
}

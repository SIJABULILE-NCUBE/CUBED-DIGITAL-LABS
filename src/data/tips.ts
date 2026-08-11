export interface Tip {
  t: string;
  d: string;
}

export const tips: Tip[] = [
  { t: "The 5 C's of Credit", d: "Lenders traditionally assess Character, Capacity, Capital, Collateral, and Conditions before approving credit. The same discipline can be applied to assessing any business risk, technical or financial." },
  { t: "Why HTTPS matters", d: "A site without HTTPS doesn't just risk a browser warning: data sent over plain HTTP can be intercepted in transit, including anything typed into a form." },
  { t: "POPIA, in one line", d: "South Africa's POPIA requires that personal information only be collected for a specific purpose, and only kept for as long as that purpose requires." },
  { t: "What a credit score actually measures", d: "A credit score isn't a measure of income. It's a measure of how reliably debt has been repaid over time." },
  { t: "The cost of a slow site", d: "Studies on web performance consistently show that page load delays of even one to two seconds measurably increase visitor drop-off, especially on mobile." },
  { t: "React's real job", d: "React doesn't render your whole page on every update. It compares a virtual copy of the page to the last version and only changes what's different." },
  { t: "Why forensic auditors follow the trail, not the story", d: "Forensic and investigative auditing is built on verifying evidence independently, rather than accepting an explanation at face value: a habit that transfers directly to debugging software." },
  { t: "APIs, simply", d: "An API is just an agreed set of rules for how two pieces of software talk to each other: your site asking a server for data, and the server replying in a predictable format." },
  { t: "The real cost of cheap web hosting", d: "The cheapest hosting plans often share server resources across hundreds of sites. Fine for a small brochure site, risky for anything handling customer data or payments." },
  { t: "What NCA compliance protects against", d: "South Africa's National Credit Act exists to prevent reckless lending, protecting both the consumer and the credibility of the credit industry." },
  { t: "Why version control isn't optional", d: "Git doesn't just back up code. It lets a developer see exactly what changed, when, and undo a mistake without losing everything built around it." },
  { t: "Two-factor authentication, in numbers", d: "Major platform security research has repeatedly shown that enabling two-factor authentication blocks the vast majority of automated account-takeover attempts." },
  { t: "Risk isn't the same as danger", d: "In risk management, \"risk\" simply means uncertainty about an outcome. A well-run business doesn't eliminate risk, it identifies and prices it correctly." },
  { t: "Why databases use indexes", d: "A database index works like a book's index. Without one, the system has to scan every row to find a match, which gets painfully slow as data grows." },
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

export interface Fact {
  stat: string;
  label: string;
}

export const interestingFacts: Fact[] = [
  { stat: "3 sec", label: "the rough point at which most mobile visitors start abandoning a slow-loading page." },
  { stat: "POPIA", label: "requires a lawful, specific reason to collect personal information, not just consent to collect it." },
  { stat: "HTTPS", label: "isn't optional anymore. Browsers now actively flag non-secure sites to visitors before they even load." },
  { stat: "1 breach", label: "is often enough to end customer trust in a small business, long before it shows up in the accounts." },
  { stat: "5 C's", label: "Character, Capacity, Capital, Collateral, Conditions: the traditional lens for assessing credit risk, useful for assessing business risk generally." },
  { stat: "0 backups", label: "is the most common reason a routine hosting issue turns into a permanent data loss story." },
];

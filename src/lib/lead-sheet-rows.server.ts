import type { LeadSheetPayload } from "./lead-sheet.server";

// Field names are the sheet's column headers and must match them exactly.
const SITE = "The Genesis Moment";

export interface DonationInput {
  amount: number;
  frequency: "monthly" | "once";
  email: string;
  name: string;
  phone?: string;
  message?: string;
}

export interface PaidDonation {
  sessionId: string;
  paidAt: Date;
  amountTotal: number | null;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
}

export interface StoryInput {
  mode: "self" | "nominate";
  name: string;
  email: string;
  phone: string;
  business: string;
  website: string;
  nominee: string;
  nomineeContact: string;
  story: string;
}

function filledIn(fields: Record<string, string | null | undefined>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    const trimmed = value?.trim();
    if (trimmed) out[key] = trimmed;
  }
  return out;
}

const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;

/** Without a session id, the row records that Stripe Checkout did not open. */
export function donationCheckoutRow(input: DonationInput, sessionId?: string): LeadSheetPayload {
  return {
    tab: "Genesis Donations",
    entry_id: sessionId ?? crypto.randomUUID(),
    fields: filledIn({
      Site: SITE,
      Page: "/donate",
      Form: "Donation",
      Status: sessionId ? "Checkout opened" : "Checkout did not open",
      Name: input.name,
      Email: input.email,
      Phone: input.phone,
      Amount: dollars(Math.round(input.amount * 100)),
      Frequency: input.frequency === "monthly" ? "Monthly" : "One time",
      Note: input.message,
      "Stripe checkout": sessionId,
    }),
  };
}

/** Shares its entry_id with the "Checkout opened" row, so it updates that row. */
export function donationPaidRow(paid: PaidDonation): LeadSheetPayload {
  return {
    tab: "Genesis Donations",
    entry_id: paid.sessionId,
    fields: filledIn({
      Site: SITE,
      Page: "/donate",
      Form: "Donation",
      Status: "Paid",
      "Paid at": paid.paidAt.toISOString(),
      Name: paid.name,
      Email: paid.email,
      Phone: paid.phone,
      Amount: paid.amountTotal === null ? undefined : dollars(paid.amountTotal),
      "Stripe checkout": paid.sessionId,
    }),
  };
}

export function storyRow(input: StoryInput): LeadSheetPayload {
  return {
    tab: "Genesis Stories",
    entry_id: crypto.randomUUID(),
    fields: filledIn({
      Site: SITE,
      Page: "/tell-your-story",
      Form: "Story or nomination",
      Status: "Received",
      Name: input.name,
      Email: input.email,
      Phone: input.phone,
      Type: input.mode === "nominate" ? "Nomination" : "Story",
      "Business or organization": input.business,
      Website: input.website,
      Nominee: input.nominee,
      "Nominee contact": input.nomineeContact,
      Story: input.story,
    }),
  };
}

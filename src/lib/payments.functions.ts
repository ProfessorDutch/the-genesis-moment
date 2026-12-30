import { createServerFn } from "@tanstack/react-start";
import Stripe from "stripe";
import { z } from "zod";
import { donationCheckoutRow, donationPaidRow } from "./lead-sheet-rows.server";
import { sendToLeadSheet } from "./lead-sheet.server";

const GHL_ENDPOINT = "https://emmy-call-flow-fix.lovable.app/api/public/ghl-lead";
const STRIPE_API_VERSION = "2025-08-27.basil" as Stripe.LatestApiVersion;

export const createDonationCheckout = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      amount: number;
      frequency: "monthly" | "once";
      email: string;
      name: string;
      phone?: string;
      message?: string;
    }) => data,
  )
  .handler(async ({ data }) => {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      await sendToLeadSheet(donationCheckoutRow(data));
      throw new Error("Stripe is not configured.");
    }

    const origin =
      process.env.SITE_URL || "https://thegenesismoment.com";

    const [firstName, ...rest] = data.name.split(" ");
    const lastName = rest.join(" ") || "—";

    // Forward the lead to GHL in parallel so the donation intent is recorded
    // even if the donor is about to leave for Stripe Checkout.
    const ghlPromise = fetch(GHL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email: data.email,
        phone: data.phone || "",
        business_name: "The Genesis Moment — Donation",
        website: `${origin}/donate?amount=${data.amount}&freq=${data.frequency}`,
        message: data.message || "",
        amount: data.amount,
        frequency: data.frequency,
        gift_type:
          data.frequency === "monthly" ? "recurring_monthly" : "one_time",
        source: `genesis-moment-donate-${data.frequency}`,
      }),
    }).catch((err) => {
      console.error("GHL lead forward failed:", err);
    });

    let session: Stripe.Checkout.Session;
    let url: string;
    try {
      const stripe = new Stripe(secretKey, {
        apiVersion: STRIPE_API_VERSION,
      });

      const existing = await stripe.customers.list({
        email: data.email,
        limit: 1,
      });
      let customerId = existing.data[0]?.id;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: data.email,
          name: data.name,
          phone: data.phone || undefined,
        });
        customerId = customer.id;
      }

      session = await stripe.checkout.sessions.create({
        customer: customerId,
        customer_email: customerId ? undefined : data.email,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name:
                  data.frequency === "monthly"
                    ? "Monthly Support — The Genesis Moment"
                    : "One-time Support — The Genesis Moment",
                description: data.message?.trim()
                  ? `From ${data.name}: ${data.message.trim()}`
                  : `Donation from ${data.name}`,
              },
              unit_amount: Math.round(data.amount * 100),
              recurring:
                data.frequency === "monthly"
                  ? { interval: "month" }
                  : undefined,
            },
            quantity: 1,
          },
        ],
        mode: data.frequency === "monthly" ? "subscription" : "payment",
        success_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/payment-canceled`,
        metadata: {
          donor_name: data.name,
          donor_email: data.email,
          donor_phone: data.phone || "",
          message: data.message || "",
          frequency: data.frequency,
        },
      });

      if (!session.url) {
        throw new Error("Stripe session did not return a checkout URL.");
      }
      url = session.url;
    } catch (err) {
      await sendToLeadSheet(donationCheckoutRow(data));
      throw err;
    }

    await Promise.all([ghlPromise, sendToLeadSheet(donationCheckoutRow(data, session.id))]);

    return { url };
  });

/** When Stripe took the money, so reopening the thank-you page keeps the original time. */
async function findPaidAt(stripe: Stripe, session: Stripe.Checkout.Session): Promise<Date> {
  let seconds: number | null | undefined;
  try {
    if (typeof session.payment_intent === "string") {
      const intent = await stripe.paymentIntents.retrieve(session.payment_intent, {
        expand: ["latest_charge"],
      });
      seconds = typeof intent.latest_charge === "object" ? intent.latest_charge?.created : null;
    } else if (typeof session.invoice === "string") {
      const invoice = await stripe.invoices.retrieve(session.invoice);
      seconds = invoice.status_transitions.paid_at;
    }
  } catch {
    console.error("Could not read the donation's payment time from Stripe.");
  }
  return seconds ? new Date(seconds * 1000) : new Date();
}

/** Public endpoint: it returns nothing about the session, and ignores ids it cannot use. */
export const recordPaidDonation = createServerFn({ method: "POST" })
  .inputValidator((data: { sessionId: string }) =>
    z.object({ sessionId: z.string().max(255) }).parse(data),
  )
  .handler(async ({ data }): Promise<void> => {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey || !/^cs_[A-Za-z0-9_]+$/.test(data.sessionId)) return;

    const stripe = new Stripe(secretKey, { apiVersion: STRIPE_API_VERSION });
    const session = await stripe.checkout.sessions.retrieve(data.sessionId).catch(() => null);
    if (session?.payment_status !== "paid") return;

    await sendToLeadSheet(
      donationPaidRow({
        sessionId: session.id,
        paidAt: await findPaidAt(stripe, session),
        amountTotal: session.amount_total,
        name: session.customer_details?.name,
        email: session.customer_details?.email,
        phone: session.customer_details?.phone,
      }),
    );
  });

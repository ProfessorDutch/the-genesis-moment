import { expect, test } from "vitest";
import { donationCheckoutRow, donationPaidRow, storyRow } from "./lead-sheet-rows.server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

test("an opened checkout is filed under its Stripe session id", () => {
  const row = donationCheckoutRow(
    {
      amount: 25,
      frequency: "monthly",
      name: "Ruth Hale",
      email: "ruth@example.com",
      phone: "555-0100",
      message: "For the kids",
    },
    "cs_test_1",
  );
  expect(row).toEqual({
    tab: "Genesis Donations",
    entry_id: "cs_test_1",
    fields: {
      Site: "The Genesis Moment",
      Page: "/donate",
      Form: "Donation",
      Status: "Checkout opened",
      Name: "Ruth Hale",
      Email: "ruth@example.com",
      Phone: "555-0100",
      Amount: "$25.00",
      Frequency: "Monthly",
      Note: "For the kids",
      "Stripe checkout": "cs_test_1",
    },
  });
});

test("a checkout that did not open gets a random id and leaves out what is missing", () => {
  const row = donationCheckoutRow({
    amount: 12.5,
    frequency: "once",
    name: "Ruth Hale",
    email: "ruth@example.com",
    phone: "",
    message: "",
  });
  expect(row.entry_id).toMatch(UUID);
  expect(row.fields).toEqual({
    Site: "The Genesis Moment",
    Page: "/donate",
    Form: "Donation",
    Status: "Checkout did not open",
    Name: "Ruth Hale",
    Email: "ruth@example.com",
    Amount: "$12.50",
    Frequency: "One time",
  });
});

test("a paid donation updates the row of its checkout", () => {
  const row = donationPaidRow({
    sessionId: "cs_test_1",
    paidAt: new Date("2026-12-30T04:14:00Z"),
    amountTotal: 2500,
    name: "Ruth Hale",
    email: "ruth@example.com",
    phone: null,
  });
  expect(row).toEqual({
    tab: "Genesis Donations",
    entry_id: "cs_test_1",
    fields: {
      Site: "The Genesis Moment",
      Page: "/donate",
      Form: "Donation",
      Status: "Paid",
      "Paid at": "2026-12-30T04:14:00.000Z",
      Name: "Ruth Hale",
      Email: "ruth@example.com",
      Amount: "$25.00",
      "Stripe checkout": "cs_test_1",
    },
  });
});

const story = {
  mode: "self" as const,
  name: "Ruth Hale",
  email: "ruth@example.com",
  phone: "",
  business: "",
  website: "",
  nominee: "",
  nomineeContact: "",
  story: "It began in a garage.",
};

test("a story sends only the fields the visitor filled in", () => {
  const row = storyRow(story);
  expect(row.tab).toBe("Genesis Stories");
  expect(row.entry_id).toMatch(UUID);
  expect(row.fields).toEqual({
    Site: "The Genesis Moment",
    Page: "/tell-your-story",
    Form: "Story or nomination",
    Status: "Received",
    Name: "Ruth Hale",
    Email: "ruth@example.com",
    Type: "Story",
    Story: "It began in a garage.",
  });
});

test("a nomination carries the nominee and every optional field", () => {
  const { fields } = storyRow({
    ...story,
    mode: "nominate",
    phone: "555-0100",
    business: "Hale Electric",
    website: "hale.co",
    nominee: "Sam Ortiz",
    nomineeContact: "sam@example.com",
  });
  expect(fields).toMatchObject({
    Type: "Nomination",
    Phone: "555-0100",
    "Business or organization": "Hale Electric",
    Website: "hale.co",
    Nominee: "Sam Ortiz",
    "Nominee contact": "sam@example.com",
  });
});

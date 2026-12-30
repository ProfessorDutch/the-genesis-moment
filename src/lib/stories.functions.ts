import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { storyRow } from "./lead-sheet-rows.server";
import { sendToLeadSheet } from "./lead-sheet.server";

const text = z.string().max(5000);

const storySchema = z.object({
  mode: z.enum(["self", "nominate"]),
  name: text.min(1),
  email: text.min(1),
  phone: text,
  business: text,
  website: text,
  nominee: text,
  nomineeContact: text,
  story: text,
});

/** `saved` is true only when the owner's sheet confirmed the row. */
export const saveStory = createServerFn({ method: "POST" })
  .inputValidator((data: z.input<typeof storySchema>) => storySchema.parse(data))
  .handler(async ({ data }) => ({ saved: await sendToLeadSheet(storyRow(data)) }));

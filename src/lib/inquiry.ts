import { z } from "zod";
import { inquiryEmail } from "./inquiry-email";

export function berlinToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(
    new Date(),
  );
}

const line = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[^\r\n]+$/);
const needsLocation = "Bitte geben Sie den Lieferort an.";
export const inquirySchema = z
  .object({
    article: z.string().regex(/^(?:[1-9]\d{0,8})?$/),
    from: z.iso.date(),
    until: z.iso.date(),
    quantity: z.string().regex(/^[1-9]\d{0,4}$/),
    method: z.enum(["pickup", "delivery"]),
    location: z.string().trim().max(200).default(""),
    name: line,
    email: z.email().max(254),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d ()/.-]{5,40}$/)
      .refine((v) => v.replace(/\D/g, "").length >= 5),
    message: z.string().trim().max(2000),
    website: z.literal(""),
  })
  .superRefine((data, ctx) => {
    const issue = (field: string, message: string) =>
      ctx.addIssue({ code: "custom", message, path: [field] });
    if (data.from < berlinToday() || data.until < data.from)
      issue("until", "Bitte prüfen Sie den Mietzeitraum.");
    if (data.method === "delivery" && !data.location)
      issue("location", needsLocation);
    if (!data.article && !data.message)
      issue("message", "Bitte beschreiben Sie Ihren Mietbedarf.");
  });

export type Inquiry = z.infer<typeof inquirySchema>;
type Outgoing = ReturnType<typeof inquiryEmail>;
export type Outcome =
  | "sent"
  | "noReceipt"
  | "invalid"
  | "unavailable"
  | "limit"
  | "failed"
  | "preview";
export async function deliverInquiry(
  data: Inquiry,
  article: string,
  send: (mail: Outgoing) => Promise<unknown>,
): Promise<Outcome> {
  await send(inquiryEmail(data, article, "office"));
  // A failed receipt must not invite a second submission to the office.
  try {
    await send(inquiryEmail(data, article, "customer"));
    return "sent";
  } catch {
    console.error(
      "Eingangsbestätigung der Mietanfrage konnte nicht versendet werden.",
    );
    return "noReceipt";
  }
}

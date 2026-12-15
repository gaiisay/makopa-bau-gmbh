"use server";

import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";
import { allowInquiry } from "@/cms/inquiry-limits";
import { deliverInquiry, inquirySchema, type Outcome } from "@/lib/inquiry";

export async function submitInquiry(form: FormData): Promise<Outcome> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return "invalid";
  const data = parsed.data;
  try {
    const payload = await getPayload({ config });
    let article = "Allgemeine Mietanfrage";
    if (data.article) {
      const item = await payload.findByID({
        collection: "rentals",
        id: Number(data.article),
        overrideAccess: false,
        disableErrors: true,
        depth: 0,
      });
      if (
        !item?.published ||
        (item.isDemo && process.env.VERCEL_ENV !== "preview")
      )
        return "unavailable";
      article = `${item.title} (${item.code})`
        .replace(/[\r\n]/g, " ")
        .slice(0, 160);
    }
    if (!process.env.SMTP_PASSWORD) return "preview";
    const h = await headers();
    const ip =
      h.get("x-vercel-forwarded-for") ??
      h.get("x-forwarded-for")?.split(",")[0] ??
      "local";
    if (!(await allowInquiry(payload, ip, data.email))) return "limit";
    if (process.env.VERCEL_ENV === "preview") article = "[Vorschau] " + article;
    return await deliverInquiry(data, article, (mail) =>
      payload.sendEmail(mail),
    );
  } catch {
    console.error("Mietanfrage konnte nicht verarbeitet werden.");
    return "failed";
  }
}

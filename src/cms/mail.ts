import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { contact } from "../lib/site-data";
import type { EmailAdapter } from "payload";

export function cmsMail(env: NodeJS.ProcessEnv) {
  const { SMTP_PASSWORD } = env;
  const SMTP_HOST =
    env.SMTP_HOST ?? (SMTP_PASSWORD ? "smtp.ionos.de" : undefined);
  const SMTP_USER =
    env.SMTP_USER ?? (SMTP_PASSWORD ? contact.rentalEmail : undefined);
  const from = env.SMTP_FROM ?? contact.rentalEmail;
  if (!SMTP_HOST && !SMTP_USER && !SMTP_PASSWORD) {
    // Payload's console fallback would print full password reset links.
    if (env.VERCEL_ENV === "preview") {
      const disabled: EmailAdapter = () => ({
        name: "preview-no-delivery",
        defaultFromName: "Makopa Bau GmbH",
        defaultFromAddress: from,
        sendEmail: async () => {
          throw new Error("E-Mail-Versand in dieser Vorschau deaktiviert.");
        },
      });
      return disabled;
    }
    if (env.NODE_ENV !== "production" && env.VERCEL_ENV !== "production")
      return undefined;
  }
  if (!(SMTP_HOST && SMTP_USER && SMTP_PASSWORD))
    throw new Error(
      "Configure SMTP_HOST, SMTP_USER and SMTP_PASSWORD for outgoing mail.",
    );
  const port = Number(env.SMTP_PORT ?? 465);
  if (port !== 465 && port !== 587)
    throw new Error("Use SMTP_PORT 465 or 587.");
  return nodemailerAdapter({
    defaultFromAddress: from,
    defaultFromName: "Makopa Bau GmbH",
    skipVerify: true,
    transportOptions: {
      host: SMTP_HOST,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    },
  });
}

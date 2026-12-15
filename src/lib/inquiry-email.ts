import { readFileSync } from "node:fs";
import path from "node:path";
import { contact } from "./site-data";
import type { Inquiry } from "./inquiry";

const logoId = "logo@makopa.de";
const teal = "#2b756e";
const ink = "#23272a";
const signature = [
  "Makopa Bau GmbH",
  contact.address,
  "Geschäftsführer: Marc Berger, Johannes Bruns",
  "Amtsgericht Köln · HRB 103782",
];

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label: string, value: string) {
  return `<tr>
    <th scope="row" align="left" valign="top" width="34%" style="padding:10px 10px 10px 0;border-bottom:1px solid #e4e4e2;color:#5e6265;font-size:14px;font-weight:400">${label}</th>
    <td valign="top" style="padding:10px 0;border-bottom:1px solid #e4e4e2;font-weight:600;overflow-wrap:anywhere;word-break:break-word">${value}</td>
  </tr>`;
}

function link(href: string, label: string) {
  return `<a href="${escapeHtml(href)}" style="color:${teal};text-decoration:underline">${escapeHtml(label)}</a>`;
}

const table =
  'width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;table-layout:fixed"';
const phone = link(contact.phoneHref, contact.phone);
const mail = link("mailto:" + contact.rentalEmail, contact.rentalEmail);

export function inquiryEmail(
  data: Inquiry,
  article: string,
  audience: "office" | "customer",
) {
  const office = audience === "office";
  const date = (iso: string) => iso.split("-").reverse().join(".");
  const period = `${date(data.from)} bis ${date(data.until)}`;
  const title = office ? "Neue Mietanfrage" : "Vielen Dank für Ihre Anfrage";
  const greeting = office ? "" : `Guten Tag ${data.name},`;
  const intro = office
    ? ""
    : "wir prüfen, ob das gewünschte Gerät in Ihrem Zeitraum verfügbar ist, und melden uns bei Ihnen.";
  const notice =
    "Ihre Anfrage ist bei uns eingegangen. Für eine Reservierung ist eine separate Bestätigung erforderlich.";
  const handover = data.method === "pickup" ? "Abholung" : "Lieferung";
  const recipient = office ? data.email : contact.rentalEmail;
  const reply = `mailto:${recipient}?subject=${encodeURIComponent("Mietanfrage · " + article)}`;
  const subject = office
    ? `Mietanfrage: ${article} · ${period}`
    : "Ihre Mietanfrage bei Makopa Bau";
  const text = [
    greeting,
    intro,
    [
      article,
      `Mietzeitraum: ${period}`,
      `Stückzahl: ${data.quantity}`,
      `Übergabe: ${handover}`,
      office && data.method === "delivery" && `Lieferort: ${data.location}`,
    ]
      .filter(Boolean)
      .join("\n"),
    office
      ? `Name: ${data.name}\nTelefon: ${data.phone}\nE-Mail: ${data.email}`
      : notice,
    office && data.message && `Nachricht:\n${data.message}`,
    office
      ? "Zum Antworten genügt ein Klick auf „Antworten“."
      : "Bei Fragen antworten Sie direkt auf diese E-Mail.",
    [
      ...signature,
      contact.phone,
      contact.rentalEmail,
      "https://www.makopa.de/impressum",
    ].join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");

  // Inline styles and table layout also work in clients without responsive CSS.
  const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(subject)}</title>
<style>@media only screen and (max-width:480px){.pad{padding-left:20px!important;padding-right:20px!important}.outer{padding:0!important}.headline{font-size:26px!important}.period{font-size:18px!important}}</style></head>
<body style="margin:0;padding:0;background:#f4f4f2;color:${ink};font:16px/1.5 Arial,Helvetica,sans-serif">
<table role="presentation" ${table}><tr><td class="outer" align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:600px;table-layout:fixed;border-collapse:collapse;color:${ink};font:16px/1.5 Arial,Helvetica,sans-serif;text-align:left">
<tr><td class="pad" style="padding:28px 36px;border-top:4px solid #409c94">
<img src="cid:${logoId}" width="164" height="40" alt="Makopa Bau GmbH" style="display:block;border:0;color:${teal};font-weight:bold"></td></tr>
<tr><td class="pad" style="padding:0 36px 24px">
<h1 class="headline" style="font-size:30px;line-height:1.15;letter-spacing:-0.8px;margin:0">${title}</h1>
${office ? "" : `<p style="margin:20px 0 0;overflow-wrap:anywhere">${escapeHtml(greeting)}<br>${intro}</p>`}
</td></tr>
<tr><td class="pad" style="padding:0 36px">
<table role="presentation" ${table}><tr><td bgcolor="${ink}" style="padding:16px 20px;color:#ffffff">
<div style="color:#86d3cb;font-size:13px;font-weight:bold">Mietzeitraum</div>
<div class="period" style="font-size:22px;font-weight:bold;line-height:1.4;margin-top:3px">${period}</div>
</td></tr></table>
<table aria-label="Mietdetails" ${table}>
${row(data.article ? "Mietgerät" : "Anliegen", escapeHtml(article))}
${row("Stückzahl", data.quantity)}
${row("Übergabe", handover)}
${office && data.method === "delivery" ? row("Lieferort", escapeHtml(data.location)) : ""}
</table>
${
  office
    ? `<h2 style="margin:24px 0 4px;font-size:19px">Kontakt</h2>
<table aria-label="Kontaktdaten" ${table}>
${row("Name", escapeHtml(data.name))}
${row("Telefon", link("tel:" + data.phone.replace(/[^0-9+]/g, ""), data.phone))}
${row("E-Mail", link("mailto:" + data.email, data.email))}
</table>
${data.message ? `<h2 style="margin:24px 0 6px;font-size:19px">Nachricht</h2><p style="margin:0;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(data.message).replace(/\r?\n/g, "<br>")}</p>` : ""}`
    : `<p style="margin:22px 0 0;color:#505457;font-size:15px">${notice}</p>`
}
</td></tr>
<tr><td class="pad" style="padding:24px 36px 32px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${teal}" style="mso-padding-alt:14px 22px">
<a href="${escapeHtml(reply)}" style="display:inline-block;padding:14px 22px;color:white;font-size:15px;font-weight:bold;text-decoration:none">${office ? "Auf Anfrage antworten" : "Rückfrage stellen"}</a>
</td></tr></table>
</td></tr>
<tr><td class="pad" style="border-top:1px solid #e4e4e2;padding:22px 36px 26px;color:#5e6265;font-size:13px;line-height:1.6">
<strong style="color:${ink}">${signature[0]}</strong><br>${signature.slice(1).join("<br>")}<br>
${phone} &nbsp; ${mail}<br>
${link("https://www.makopa.de/impressum", "Impressum")} &nbsp; ${link("https://www.makopa.de/datenschutz", "Datenschutz")}
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return {
    to: office ? contact.rentalEmail : data.email,
    replyTo: recipient,
    subject,
    text,
    html,
    attachments: [
      {
        filename: "makopa.png",
        content: readFileSync(
          path.join(process.cwd(), "src/lib/makopa-mail.png"),
        ),
        contentType: "image/png",
        cid: logoId,
        contentDisposition: "inline" as const,
      },
    ],
  };
}

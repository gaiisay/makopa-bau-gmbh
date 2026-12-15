import type { Payload } from "payload";
import assert from "node:assert/strict";
import { test } from "node:test";
import { isPublicAnalyticsPath } from "../src/lib/analytics-scope";
import {
  formatEuro,
  generalRentalInquiryHref,
  getAvailability,
  rentalInquiryHref,
  validateStock,
} from "../src/lib/rentals";

void test("CMS and API routes are excluded from analytics and session recordings", () => {
  for (const path of [
    "/admin",
    "/admin/login",
    "/admin/collections/rentals/1",
    "/api",
    "/api/rentals",
  ]) {
    assert.equal(isPublicAnalyticsPath(path), false);
  }
  for (const path of ["/", "/vermietung", "/kontakt"]) {
    assert.equal(isPublicAnalyticsPath(path), true);
  }
});

void test("availability distinguishes partial stock, empty stock and individual enquiries", () => {
  const stock = {
    availabilityMode: "stock" as const,
    totalQuantity: 3,
    availableQuantity: 3,
  };
  assert.equal(getAvailability(stock).label, "Verfügbar");
  assert.equal(
    getAvailability({ ...stock, availableQuantity: 1 }).label,
    "Eingeschränkt verfügbar",
  );
  assert.equal(
    getAvailability({ ...stock, availableQuantity: 0 }).label,
    "Derzeit nicht verfügbar",
  );
  assert.equal(
    getAvailability({ ...stock, availabilityMode: "on_request" }).label,
    "Auf Anfrage",
  );
});

void test("stock rejects fractional, negative, nonfinite and excessive quantities", () => {
  const stock = {
    availabilityMode: "stock" as const,
    totalQuantity: 3,
    availableQuantity: 1,
  };
  assert.equal(validateStock(stock), true);
  for (const availableQuantity of [-1, 0.5, 4, NaN, Infinity]) {
    assert.notEqual(validateStock({ ...stock, availableQuantity }), true);
  }
  for (const totalQuantity of [0, -1, 1.5, NaN]) {
    assert.notEqual(validateStock({ ...stock, totalQuantity }), true);
  }
});

void test("an expected return date never implicitly makes an item available", () => {
  const stock = {
    availabilityMode: "stock" as const,
    totalQuantity: 1,
    availableQuantity: 0,
    expectedAvailableDate: "2020-01-01",
  };
  assert.equal(getAvailability(stock).tone, "unavailable");
});

void test("prices display both fractional euros and zero", () => {
  assert.match(formatEuro(45.99), /45,99/);
  assert.match(formatEuro(0), /0,00/);
});

void test("inquiry links only include the selected rental ID", () => {
  assert.equal(generalRentalInquiryHref, "/vermietung/anfrage");
  assert.equal(rentalInquiryHref(42), "/vermietung/anfrage?artikel=42");
});

void test("only previews can build without SMTP while in production mode", async () => {
  const { cmsMail } = await import("../src/cms/mail");
  const production = { NODE_ENV: "production" as const };
  assert.throws(() => cmsMail(production), /SMTP_HOST/);
  const preview = { ...production, VERCEL_ENV: "preview" };
  assert.throws(
    () => cmsMail({ ...preview, SMTP_HOST: "smtp.example.test" }),
    /SMTP_USER/,
  );
  const adapter = await cmsMail(preview);
  assert.ok(adapter);
  const mail = adapter({ payload: {} as Payload });
  await assert.rejects(mail.sendEmail({ subject: "Test" }), /deaktiviert/);
});

import { deliverInquiry, inquirySchema } from "../src/lib/inquiry";
const inquiry = {
  article: "52",
  from: "2099-01-02",
  until: "2099-01-04",
  quantity: "2",
  method: "delivery",
  location: "Leverkusen",
  name: "Test Person",
  phone: "0221 123456",
  email: "test@example.org",
  website: "",
  message: "Ab 9 Uhr",
};
void test("inquiry checks dates, delivery, quantity and contact fields", () => {
  for (const bad of [
    { from: "2000-01-01" },
    { until: "2099-01-01" },
    { location: "" },
    { quantity: "0" },
    { email: "a@b.de\nBcc: other@example.org" },
    { article: "", message: "" },
    { website: "spam" },
  ]) {
    assert.equal(
      inquirySchema.safeParse({ ...inquiry, ...bad }).success,
      false,
    );
  }
});
void test("office gets the request before the customer receives a receipt", async () => {
  const messages: Parameters<Parameters<typeof deliverInquiry>[2]>[0][] = [];
  const status = await deliverInquiry(
    inquirySchema.parse(inquiry),
    "Bagger",
    async (m) => messages.push(m),
  );
  assert.equal(status, "sent");
  assert.equal(messages[0]?.to, "vermietung@makopa.de");
  assert.equal(messages[0]?.replyTo, inquiry.email);
  assert.match(messages[0].text, /Leverkusen/);
  assert.equal(messages[1]?.to, inquiry.email);
  assert.doesNotMatch(messages[1].text, /Ab 9 Uhr/);
  assert.match(messages[1].text, /Reservierung/);
});
void test("failed delivery never produces a misleading receipt", async () => {
  let count = 0;
  const data = inquirySchema.parse(inquiry);
  await assert.rejects(
    deliverInquiry(data, "Bagger", () => {
      count++;
      return Promise.reject(new Error("offline"));
    }),
  );
  assert.equal(count, 1);
  assert.equal(
    await deliverInquiry(data, "Bagger", (m) =>
      m.to === data.email
        ? Promise.reject(new Error("offline"))
        : Promise.resolve(),
    ),
    "noReceipt",
  );
});

void test("branded emails embed the logo and keep free text and contact details in the office copy", async () => {
  const messages: Parameters<Parameters<typeof deliverInquiry>[2]>[0][] = [];
  const data = inquirySchema.parse({
    ...inquiry,
    name: "Müller & Sohn",
    location: "Lager <West>",
    message: "Vor 9 Uhr\nBitte <Tor> öffnen.",
  });
  await deliverInquiry(data, "Bagger & Zubehör", async (mail) =>
    messages.push(mail),
  );
  for (const message of messages) {
    const [logo] = message.attachments;
    assert.ok(logo?.content.length);
    assert.ok(message.html.includes("cid:" + logo.cid));
    assert.equal(logo.contentType, "image/png");
    assert.match(message.html, /Müller &amp; Sohn/);
    assert.match(message.html, /Bagger &amp; Zubehör/);
    assert.match(message.html, /02\.01\.2099 bis 04\.01\.2099/);
    assert.ok(message.text.includes("Bagger & Zubehör"));
  }
  const [office, customer] = messages;
  assert.ok(office && customer);
  assert.match(office.html, /Vor 9 Uhr<br>Bitte &lt;Tor&gt; öffnen/);
  assert.match(office.html, /Lager &lt;West&gt;/);
  assert.ok(office.html.includes("mailto:test@example.org?subject="));
  assert.ok(customer.html.includes("mailto:vermietung@makopa.de?subject="));
  assert.doesNotMatch(customer.html, /Vor 9 Uhr|Lager|0221 123456/);
  assert.match(customer.html, /Guten Tag Müller &amp; Sohn,/);
  assert.match(customer.html, /Reservierung/);
});

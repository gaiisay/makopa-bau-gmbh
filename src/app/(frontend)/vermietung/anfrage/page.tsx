import { getPayload } from "payload";
import config from "@payload-config";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/site/container";
import { berlinToday } from "@/lib/inquiry";
import { InquiryForm } from "./form";

export const metadata = {
  title: "Mietanfrage",
  robots: { index: false, follow: false },
};

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ artikel?: string }>;
}) {
  const { artikel } = await searchParams;
  const preview = process.env.VERCEL_ENV === "preview";
  let options: { id: number; label: string }[] = [];
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "rentals",
      overrideAccess: false,
      depth: 0,
      pagination: false,
      sort: "title",
      select: { title: true, code: true, isDemo: true },
    });
    options = docs
      .filter((item) => preview || !item.isDemo)
      .map((item) => ({ id: item.id, label: `${item.title} · ${item.code}` }));
  } catch {
    console.error("Artikelauswahl nicht verfügbar.");
  }
  const initial = options.find((item) => String(item.id) === artikel);
  return (
    <main>
      <PageHero
        size="compact"
        title="Mietanfrage"
        intro="Wann brauchen Sie welches Gerät? Wir prüfen die Verfügbarkeit und schicken Ihnen ein unverbindliches Angebot."
      />
      <Container className="py-12 md:py-20">
        <InquiryForm
          key={artikel}
          options={options}
          initial={initial ? String(initial.id) : ""}
          missing={!!artikel && !initial}
          today={berlinToday()}
          preview={preview}
          enabled={Boolean(process.env.SMTP_PASSWORD)}
        />
      </Container>
    </main>
  );
}

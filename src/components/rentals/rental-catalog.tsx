"use client";

import { Eyebrow } from "@/components/site/eyebrow";
import { Container } from "@/components/site/container";
import { ButtonLink } from "@/components/site/button-link";
import { SectionHeader } from "@/components/site/section-header";
import { useState } from "react";
import { Plus, PackageOpen, Search } from "lucide-react";
import type { Rental } from "@/payload-types";
import {
  formatEuro,
  formatRentalDate,
  generalRentalInquiryHref,
  getAvailability,
  rentalCategories,
  rentalInquiryHref,
} from "@/lib/rentals";

export function RentalCatalog({
  items,
  unavailable = false,
  preview = false,
}: {
  items: Rental[];
  unavailable?: boolean;
  preview?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const filtered = items.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (!onlyAvailable ||
        (item.availabilityMode === "stock" && item.availableQuantity > 0)) &&
      `${item.title} ${item.code} ${item.description}`
        .toLocaleLowerCase("de")
        .includes(query.toLocaleLowerCase("de").trim()),
  );

  return (
    <section
      id="mietkatalog"
      aria-labelledby="catalog-heading"
      className="bg-paper scroll-mt-24 py-20 md:py-28"
    >
      <Container>
        <SectionHeader
          id="catalog-heading"
          title="Mietkatalog"
          className="mb-7 md:mb-9"
          intro="Fragen Sie Ihren Mietzeitraum unverbindlich an. Wir prüfen die Verfügbarkeit und schicken Ihnen ein Angebot."
        />
        {items.length > 0 ? (
          <>
            <div className="mb-6 grid items-center gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_300px_auto] lg:gap-8">
              <div>
                <label htmlFor="rental-search" className="sr-only">
                  Gerät suchen
                </label>
                <div className="relative">
                  <Search
                    className="text-ink-muted absolute top-3.5 left-0 h-5 w-5"
                    aria-hidden="true"
                  />
                  <input
                    id="rental-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Gerät oder Artikelkennung suchen"
                    className="border-line-strong focus-visible:outline-teal-dark placeholder:text-ink-muted min-h-12 w-full border-b py-2 pr-3 pl-8 text-base focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="rental-category" className="sr-only">
                  Kategorie
                </label>
                <select
                  id="rental-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="border-line-strong focus-visible:outline-teal-dark min-h-12 w-full border-b text-base focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <option value="all">Alle Kategorien</option>
                  {Object.entries(rentalCategories).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <label className="text-graphite flex min-h-12 cursor-pointer items-center gap-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(event) => setOnlyAvailable(event.target.checked)}
                  className="accent-teal-dark h-5 w-5"
                />
                Nur aktuell verfügbar
              </label>
            </div>
            <p role="status" className="sr-only">
              {filtered.length}{" "}
              {filtered.length === 1 ? "Mietangebot" : "Mietangebote"}
            </p>
          </>
        ) : null}
        {filtered.length ? (
          <div className="divide-line-strong border-line-strong divide-y border-y">
            {filtered.map((item) => (
              <RentalCard key={item.id} item={item} preview={preview} />
            ))}
          </div>
        ) : (
          <div className="border-line border bg-white px-6 py-12">
            <PackageOpen
              className="text-teal-dark mb-4 h-9 w-9"
              aria-hidden="true"
            />
            <h3 className="text-teal-dark text-xl font-bold">
              {items.length
                ? "Kein passendes Mietangebot gefunden"
                : unavailable
                  ? "Mietangebote aktuell nicht abrufbar"
                  : "Ihr Mietbedarf – persönlich geklärt"}
            </h3>
            <p className="text-ink-muted mt-3 max-w-xl">
              {items.length
                ? "Passen Sie Ihre Suche an oder sprechen Sie uns direkt auf das benötigte Gerät an."
                : "Kontaktieren Sie uns für Geräte, Preise und verfügbare Mietzeiträume. Wir stellen Ihnen ein passendes Angebot zusammen."}
            </p>
            {items.length ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setOnlyAvailable(false);
                }}
                className="text-teal-dark mt-5 mr-5 min-h-11 font-semibold underline underline-offset-4"
              >
                Filter zurücksetzen
              </button>
            ) : null}
            <a
              href={generalRentalInquiryHref}
              className="text-teal-dark mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
            >
              Mietbedarf anfragen
            </a>
          </div>
        )}
        <p className="text-ink-muted mt-7 max-w-3xl text-sm leading-relaxed">
          Die Bestandsanzeige beschreibt die aktuelle Verfügbarkeit. Für Ihren
          Mietzeitraum prüfen wir den Bestand gesondert. Eine Anfrage ist noch
          keine Reservierung.
        </p>
      </Container>
    </section>
  );
}

function RentalCard({ item, preview }: { item: Rental; preview: boolean }) {
  const availability = getAvailability(item);
  const photo =
    item.image && typeof item.image === "object" ? item.image : null;
  const imageUrl = photo?.sizes?.card?.url ?? photo?.url;
  const fixedPrice = item.priceMode === "fixed" && item.dayPrice != null;

  return (
    <article className="grid gap-6 py-9 [overflow-wrap:anywhere] md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-10">
      <div className="relative flex aspect-[4/3] w-full items-center justify-center self-start overflow-hidden bg-white">
        {imageUrl /* Upload URLs can be local or Blob URLs. Avoid a broad remote image host allowlist. */ ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={photo?.alt ?? item.title}
            loading="lazy"
            width={900}
            height={650}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <PackageOpen
            className="text-ink-muted h-16 w-16"
            strokeWidth={1}
            aria-hidden="true"
          />
        )}
        <span className="bg-graphite absolute top-0 left-0 px-3 py-2 font-mono text-[13px] text-white">
          {item.isDemo ? "Beispiel · " : ""}
          {item.code}
        </span>
      </div>
      <div className="min-w-0">
        <Eyebrow className="mb-3">{rentalCategories[item.category]}</Eyebrow>
        <h3 className="heading-card text-3xl">{item.title}</h3>
        <p className="text-ink-muted mt-3 text-base leading-relaxed">
          {item.description}
        </p>
        <div className="mt-5">
          <p className="flex items-center gap-2.5 text-[15px] font-semibold">
            <span
              aria-hidden
              className={
                availability.tone === "available" ||
                availability.tone === "limited"
                  ? "bg-teal size-2"
                  : "bg-ink-muted size-2"
              }
            />
            {item.availabilityMode === "stock"
              ? `${item.availableQuantity} von ${item.totalQuantity} aktuell verfügbar`
              : "Verfügbarkeit auf Anfrage"}
          </p>
          {item.availabilityMode === "stock" &&
          item.availableQuantity < item.totalQuantity &&
          item.expectedAvailableDate ? (
            <p className="text-ink-muted mt-2 text-sm">
              Voraussichtliche Rückgabe:{" "}
              {formatRentalDate(item.expectedAvailableDate)}
            </p>
          ) : null}
        </div>
        <details className="group border-line-strong mt-5 border-t pt-3">
          <summary className="text-teal-dark flex cursor-pointer items-center justify-between gap-3 py-2 text-sm font-semibold">
            Technische Angaben & Mietbedingungen{" "}
            <Plus
              aria-hidden
              className="size-5 shrink-0 group-open:rotate-45"
            />
          </summary>
          {item.specifications?.length ? (
            <dl className="mt-4 space-y-2 text-sm">
              {item.specifications.map((spec, index) => (
                <div
                  key={spec.id ?? index}
                  className="flex justify-between gap-4"
                >
                  <dt className="text-ink-muted">{spec.label}</dt>
                  <dd className="text-graphite text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className="text-ink-muted mt-4 text-sm leading-relaxed whitespace-pre-line">
            {item.rentalTerms}
          </p>
        </details>
      </div>
      <div className="lg:border-line-strong md:col-start-2 lg:col-start-3 lg:self-start lg:border-l lg:pl-8">
        <div className="mb-5">
          <p className="heading-card text-graphite text-3xl">
            {fixedPrice ? (
              <>
                {formatEuro(item.dayPrice!)}{" "}
                <span className="text-ink-muted text-sm font-normal">
                  / Tag
                </span>
              </>
            ) : (
              "Preis auf Anfrage"
            )}
          </p>
          {fixedPrice && item.weekPrice != null ? (
            <p className="text-ink-muted mt-1 text-sm">
              {formatEuro(item.weekPrice)} / Woche
            </p>
          ) : null}
          {fixedPrice ? (
            <p className="text-ink-muted mt-2 text-xs">
              Mietpreise inkl. gesetzlicher MwSt.
            </p>
          ) : null}
          {item.deposit != null ? (
            <p className="text-ink-muted mt-2 text-sm">
              Kaution: {formatEuro(item.deposit)}
            </p>
          ) : null}
        </div>
        {item.isDemo && !preview ? (
          <p className="text-ink-muted text-sm">
            Beispiel zur Vorschau – keine Mietanfrage möglich.
          </p>
        ) : (
          <ButtonLink href={rentalInquiryHref(item.id)} arrow>
            Mietanfrage stellen
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

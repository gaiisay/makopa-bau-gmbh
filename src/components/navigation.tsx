"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { captureAnalyticsEvent } from "@/lib/analytics";
import { Menu, X, ChevronDown, Download } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Container } from "@/components/site/container";
import { brochure, businessAreas, contact } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const mainLinks = [
  { name: "Projekte", href: "/projekte" },
  { name: "Team", href: "/team" },
];

const serviceHrefs = businessAreas.map((area) => area.href);

const desktopLinkClass =
  "border-b-2 px-3.5 py-2.5 text-[15px] font-medium transition-colors xl:px-4";

function desktopLinkState(active: boolean) {
  return active
    ? "border-teal text-graphite"
    : "border-transparent text-[#55595C] hover:text-graphite";
}

function trackBrochureDownload() {
  captureAnalyticsEvent("company_brochure_downloaded", {
    placement: "navigation",
  });
}

export function Navigation() {
  const pathname = usePathname();
  // Menüs merken sich den Pfad, auf dem sie geöffnet wurden, und schließen
  // sich dadurch automatisch nach jeder Navigation.
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null);
  const [leistungenOpenOn, setLeistungenOpenOn] = useState<string | null>(
    null,
  );
  const mobileOpen = mobileOpenOn === pathname;
  const mobileLeistungenOpen = leistungenOpenOn === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileOpenOn(open ? pathname : null);
  const setMobileLeistungenOpen = (open: boolean) =>
    setLeistungenOpenOn(open ? pathname : null);
  const servicesActive = serviceHrefs.includes(pathname);

  return (
    <>
      {/* Topbar — scrollt weg */}
      <div data-surface="dark" className="bg-graphite text-[13px] text-[#D6D7D8]">
        <Container className="flex flex-wrap justify-between gap-x-7 gap-y-2 py-2.5">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <a
              href={contact.phoneHref}
              onClick={() =>
                captureAnalyticsEvent("phone_contact_initiated", {
                  placement: "navigation",
                })
              }
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <span aria-hidden="true" className="size-1.5 bg-teal" />
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              onClick={() =>
                captureAnalyticsEvent("email_contact_initiated", {
                  placement: "navigation",
                })
              }
              className="hidden transition-colors hover:text-white sm:inline"
            >
              {contact.email}
            </a>
          </div>
          <span className="hidden md:inline">{contact.address}</span>
        </Container>
      </div>

      {/* Header — bleibt stehen */}
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Link href="/" aria-label="Makopa Bau GmbH – Startseite">
            <Logo className="h-9 lg:h-11" />
          </Link>

          <nav
            aria-label="Hauptnavigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(desktopLinkClass, desktopLinkState(pathname === "/"))}
            >
              Home
            </Link>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      desktopLinkClass,
                      desktopLinkState(servicesActive),
                      "h-auto bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-graphite data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent",
                    )}
                  >
                    Leistungen
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-72 p-1">
                      {businessAreas.map((area) => (
                        <li key={area.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={area.href}
                              aria-current={
                                pathname === area.href ? "page" : undefined
                              }
                              className="flex flex-row items-baseline gap-3 px-3 py-2.5 text-[15px] font-medium text-graphite transition-colors hover:bg-paper aria-[current=page]:text-teal-dark"
                            >
                              <span className="font-mono text-xs text-ink-muted">
                                {area.num}
                              </span>
                              {area.navTitle}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-line pt-1">
                        <NavigationMenuLink asChild>
                          <a
                            href={brochure.href}
                            download={brochure.download}
                            aria-label={brochure.ariaLabel}
                            onClick={trackBrochureDownload}
                            className="flex flex-row items-center justify-between gap-3 px-3 py-2.5 text-[15px] font-medium text-graphite transition-colors hover:bg-paper"
                          >
                            {brochure.label}
                            <Download
                              className="size-4 shrink-0 text-teal-dark"
                              aria-hidden="true"
                            />
                          </a>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  desktopLinkClass,
                  desktopLinkState(pathname === link.href),
                )}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/kontakt"
              aria-current={pathname === "/kontakt" ? "page" : undefined}
              className="ml-3 bg-teal-dark px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-teal-darker"
            >
              Kontakt
            </Link>
          </nav>

          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileOpen ? (
              <X className="size-6 text-graphite" aria-hidden="true" />
            ) : (
              <Menu className="size-6 text-graphite" aria-hidden="true" />
            )}
          </button>
        </Container>

        {mobileOpen ? (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <Container className="py-2">
              <ul className="m-0 list-none p-0">
                <li className="border-b border-line">
                  <Link
                    href="/"
                    aria-current={pathname === "/" ? "page" : undefined}
                    className="block py-4 text-base font-medium text-graphite aria-[current=page]:text-teal-dark"
                  >
                    Home
                  </Link>
                </li>
                <li className="border-b border-line">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-base font-medium text-graphite"
                    onClick={() => setMobileLeistungenOpen(!mobileLeistungenOpen)}
                    aria-expanded={mobileLeistungenOpen}
                    aria-controls="mobile-leistungen"
                  >
                    Leistungen
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 text-ink-muted transition-transform duration-200",
                        mobileLeistungenOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {mobileLeistungenOpen ? (
                    <ul id="mobile-leistungen" className="m-0 list-none pb-3 pl-0">
                      {businessAreas.map((area) => (
                        <li key={area.href}>
                          <Link
                            href={area.href}
                            aria-current={
                              pathname === area.href ? "page" : undefined
                            }
                            className="flex items-baseline gap-3 py-2.5 text-[15px] text-graphite-soft aria-[current=page]:text-teal-dark"
                          >
                            <span className="font-mono text-xs text-ink-muted">
                              {area.num}
                            </span>
                            {area.navTitle}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <a
                          href={brochure.href}
                          download={brochure.download}
                          aria-label={brochure.ariaLabel}
                          onClick={() => {
                            trackBrochureDownload();
                            setMobileOpen(false);
                          }}
                          className="flex items-center gap-2 py-2.5 text-[15px] text-graphite-soft"
                        >
                          {brochure.label}
                          <Download
                            className="size-4 shrink-0 text-teal-dark"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    </ul>
                  ) : null}
                </li>
                {mainLinks.map((link) => (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      className="block py-4 text-base font-medium text-graphite aria-[current=page]:text-teal-dark"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/kontakt"
                className="my-4 flex justify-center bg-teal-dark px-5 py-4 text-base font-semibold text-white transition-colors hover:bg-teal-darker"
              >
                Kontakt
              </Link>
            </Container>
          </nav>
        ) : null}
      </header>
    </>
  );
}

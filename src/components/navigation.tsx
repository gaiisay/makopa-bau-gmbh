"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { captureAnalyticsEvent } from "@/lib/analytics";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Download,
} from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Logo } from "./logo";

const NAVY_LIGHT = "#224B7A";

type LeistungLink = {
  name: string;
  href: string;
  download?: string;
  ariaLabel?: string;
};

const leistungen: LeistungLink[] = [
  { name: "Baustellenmanagement", href: "/baustellenmanagement" },
  { name: "Erdarbeiten & Außenanlagen", href: "/erdarbeiten-aussenanlagen" },
  { name: "Speziallösungen / Abbruch", href: "/spezialloesungen-abbruch" },
  { name: "Vermietung", href: "/vermietung" },
  {
    name: "Unternehmensbroschüre",
    href: "/downloads/makopa-unternehmensbroschuere.pdf",
    download: "Makopa-Unternehmensbroschuere.pdf",
    ariaLabel: "Makopa-Unternehmensbroschüre als PDF herunterladen",
  },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileLeistungenOpen, setMobileLeistungenOpen] = useState(false);

  const handleServiceLinkClick = (item: LeistungLink) => {
    if (item.download) {
      captureAnalyticsEvent("company_brochure_downloaded", {
        placement: "navigation",
      });
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Top bar — navy */}
      <div className="text-white" style={{ backgroundColor: NAVY_LIGHT }}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs">
          <div className="flex items-center gap-6">
            <a
              href="tel:+4922389356034"
              onClick={() =>
                captureAnalyticsEvent("phone_contact_initiated", {
                  placement: "navigation",
                })
              }
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              +49 (0) 2238 9356034
            </a>
            <a
              href="mailto:kontakt@makopa.de"
              onClick={() =>
                captureAnalyticsEvent("email_contact_initiated", {
                  placement: "navigation",
                })
              }
              className="hidden items-center gap-1.5 transition-colors hover:text-white md:flex"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              kontakt@makopa.de
            </a>
          </div>
          <div className="hidden items-center gap-1.5 md:flex">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            Ringstraße 66, 51371 Leverkusen
          </div>
        </div>
      </div>

      {/* Main nav — white, clean */}
      <div className="border-b border-slate-200/60 bg-white/98 backdrop-blur-lg">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-12" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="rounded-md px-4 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              Home
            </Link>

            {/* Leistungen Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-auto rounded-md bg-transparent px-4 py-2 text-[15px] font-medium text-slate-600 shadow-none transition-colors hover:bg-slate-50 hover:text-slate-900 focus:bg-slate-50 data-[state=open]:bg-slate-50">
                    Leistungen
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-64 gap-0.5 p-1.5">
                      {leistungen.map((item) => (
                        <li key={item.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              download={item.download}
                              aria-label={item.ariaLabel}
                              prefetch={item.download ? false : undefined}
                              onClick={() => handleServiceLinkClick(item)}
                              className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                            >
                              {item.name}
                              {item.download ? (
                                <Download
                                  className="text-primary h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link
              href="/projekte"
              className="rounded-md px-4 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              Projekte
            </Link>
            <Link
              href="/team"
              className="rounded-md px-4 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              Team
            </Link>
            <Link
              href="/kontakt"
              className="rounded-md px-4 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              Kontakt
            </Link>
          </nav>

          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-slate-700" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6 text-slate-700" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          id="mobile-navigation"
          className="border-b border-slate-200 bg-white px-6 py-4 lg:hidden"
        >
          <Link
            href="/"
            className="block py-2.5 text-sm font-medium text-slate-600"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>

          {/* Mobile Leistungen Accordion */}
          <button
            className="flex w-full items-center justify-between py-2.5 text-sm font-medium text-slate-600"
            onClick={() => setMobileLeistungenOpen(!mobileLeistungenOpen)}
            aria-expanded={mobileLeistungenOpen}
            aria-controls="mobile-leistungen"
          >
            Leistungen
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${mobileLeistungenOpen ? "rotate-180" : ""}`}
            />
          </button>
          {mobileLeistungenOpen && (
            <div id="mobile-leistungen" className="pl-4">
              {leistungen.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  download={item.download}
                  aria-label={item.ariaLabel}
                  prefetch={item.download ? false : undefined}
                  className="flex items-center gap-2 py-2 text-sm text-slate-500"
                  onClick={() => {
                    handleServiceLinkClick(item);
                    setMobileOpen(false);
                    setMobileLeistungenOpen(false);
                  }}
                >
                  {item.name}
                  {item.download ? (
                    <Download
                      className="text-primary h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/projekte"
            className="block py-2.5 text-sm font-medium text-slate-600"
            onClick={() => setMobileOpen(false)}
          >
            Projekte
          </Link>
          <Link
            href="/team"
            className="block py-2.5 text-sm font-medium text-slate-600"
            onClick={() => setMobileOpen(false)}
          >
            Team
          </Link>
          <Link
            href="/kontakt"
            className="block py-2.5 text-sm font-medium text-slate-600"
            onClick={() => setMobileOpen(false)}
          >
            Kontakt
          </Link>
        </motion.div>
      )}
    </header>
  );
}

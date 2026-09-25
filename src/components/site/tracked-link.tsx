"use client";

import type { ReactNode } from "react";
import { captureAnalyticsEvent } from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  event: { name: string; properties: Record<string, string> };
  className?: string;
  children: ReactNode;
  external?: boolean;
};

/** Normaler Anker, der beim Klick ein Analytics-Event sendet. */
export function TrackedLink({
  href,
  event,
  className,
  children,
  external = false,
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => captureAnalyticsEvent(event.name, event.properties)}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

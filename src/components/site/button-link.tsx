"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { captureAnalyticsEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const buttonLinkVariants = cva(
  "inline-flex items-center justify-center gap-2.5 font-semibold transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-teal-dark text-white hover:bg-teal-darker",
        outline:
          "border border-line-strong text-graphite hover:border-teal-dark",
        outlineDark: "border border-white/30 text-white hover:border-white",
        outlineTeal:
          "border border-teal text-white hover:border-teal-dark hover:bg-teal-dark",
      },
      size: {
        md: "px-6 py-4 text-[15px]",
        sm: "px-5 py-3 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type AnalyticsEvent = { name: string; properties: Record<string, string> };

type ButtonLinkProps = VariantProps<typeof buttonLinkVariants> & {
  href: string;
  children: ReactNode;
  arrow?: boolean;
  icon?: ReactNode;
  event?: AnalyticsEvent;
  className?: string;
  target?: string;
};

export function ButtonLink({
  href,
  children,
  arrow = false,
  icon,
  event,
  variant,
  size,
  className,
  target,
}: ButtonLinkProps) {
  const classes = cn(buttonLinkVariants({ variant, size }), className);
  const handleClick = event
    ? () => captureAnalyticsEvent(event.name, event.properties)
    : undefined;
  const content = (
    <>
      {icon}
      {children}
      {arrow ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
    </>
  );

  if (/^(tel:|mailto:|https?:)/.test(href)) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={classes}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={classes}>
      {content}
    </Link>
  );
}

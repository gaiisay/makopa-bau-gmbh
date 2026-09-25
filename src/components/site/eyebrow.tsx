import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark" | "hero";
  as?: "span" | "p" | "h2";
  className?: string;
};

const toneClasses = {
  light: "text-teal-dark",
  dark: "text-teal-light",
  hero: "text-[#B5B6B8]",
};

export function Eyebrow({
  children,
  tone = "light",
  as: Tag = "p",
  className,
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "label-mono flex items-center gap-3.5",
        toneClasses[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "shrink-0 bg-teal",
          tone === "hero" ? "h-[3px] w-12" : "h-0.5 w-8",
        )}
      />
      {children}
    </Tag>
  );
}

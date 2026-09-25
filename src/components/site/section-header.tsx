import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

type SectionHeaderProps = {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  tone?: "light" | "dark";
  id?: string;
  className?: string;
};

export function SectionHeader({
  title,
  intro,
  eyebrow,
  tone = "light",
  id,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 grid items-end gap-6 md:mb-14 lg:grid-cols-2 lg:gap-16",
        className,
      )}
    >
      <div>
        {eyebrow ? (
          <Eyebrow tone={tone} className="mb-5">
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h2 id={id} className="heading-section m-0">
          {title}
        </h2>
      </div>
      {intro ? (
        <p
          className={cn(
            "m-0 max-w-[520px] text-[17px] leading-relaxed text-pretty",
            tone === "dark" ? "text-on-dark" : "text-ink-muted",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

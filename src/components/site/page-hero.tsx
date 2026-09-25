import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  intro?: ReactNode;
  image?: { src: string; alt: string; position?: string };
  actions?: ReactNode;
  children?: ReactNode;
  size?: "large" | "default" | "compact";
  titleClassName?: string;
};

const sizeClasses = {
  large: "min-h-[600px] py-20 md:min-h-[660px] md:py-24",
  default: "min-h-[460px] py-20 md:min-h-[520px] md:py-24",
  compact: "py-16 md:py-20",
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  intro,
  image,
  actions,
  children,
  size = "default",
  titleClassName,
}: PageHeroProps) {
  return (
    <section
      data-surface="dark"
      className="relative overflow-hidden bg-graphite text-white"
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-graphite/80 md:bg-transparent md:bg-[linear-gradient(90deg,rgba(35,39,42,0.94)_0%,rgba(35,39,42,0.8)_50%,rgba(35,39,42,0.2)_100%)]"
          />
        </>
      ) : null}
      <Container
        className={cn("relative flex flex-col justify-center", sizeClasses[size])}
      >
        <div className="max-w-[680px]">
          <Eyebrow tone="hero" className="mb-8 md:mb-9">
            {eyebrow}
          </Eyebrow>
          <h1
            className={cn(
              "heading-hero m-0",
              size === "compact" && "text-[clamp(40px,5vw,64px)]",
              titleClassName,
            )}
          >
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-7 mb-0 text-[clamp(18px,1.8vw,22px)] font-semibold tracking-[0.04em] text-teal-light uppercase [font-stretch:110%]">
              {subtitle}
            </p>
          ) : null}
          {children}
          {intro ? (
            <p className="mt-7 mb-0 max-w-[540px] text-lg leading-relaxed text-pretty text-on-dark">
              {intro}
            </p>
          ) : null}
          {actions ? (
            <div className="mt-10 flex flex-wrap gap-3">{actions}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

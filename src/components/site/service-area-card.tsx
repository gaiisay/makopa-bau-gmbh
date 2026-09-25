"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BusinessArea } from "@/lib/site-data";
import { captureAnalyticsEvent } from "@/lib/analytics";
import { SiteImage } from "./site-image";
import { SquareBullet } from "./square-bullet";

type ServiceAreaCardProps = {
  area: BusinessArea;
  placement: string;
  compact?: boolean;
};

export function ServiceAreaCard({
  area,
  placement,
  compact = false,
}: ServiceAreaCardProps) {
  return (
    <Link
      href={area.href}
      onClick={() =>
        captureAnalyticsEvent("service_area_selected", {
          service_area: area.slug,
          placement,
        })
      }
      className="group flex h-full flex-col border-b-[3px] border-transparent bg-paper text-graphite transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-teal"
    >
      <div className="relative">
        <SiteImage
          src={area.image.src}
          alt={area.image.alt}
          sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3]"
        />
        <span className="absolute top-0 left-0 bg-graphite px-3 py-2 font-mono text-[13px] text-white">
          {area.num}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-6 pb-6">
        <h3 className="heading-card m-0 mb-2.5 text-[21px]">{area.title}</h3>
        {compact ? null : (
          <>
            <p className="m-0 mb-5 text-[15px] leading-[1.55] text-pretty text-ink-muted">
              {area.description}
            </p>
            <ul className="m-0 mb-6 grid list-none gap-2 p-0">
              {area.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-sm text-graphite-soft"
                >
                  <SquareBullet className="mt-[0.45em]" />
                  {highlight}
                </li>
              ))}
            </ul>
          </>
        )}
        <span className="mt-auto flex items-center justify-between border-t border-[#DCDCDA] pt-4 text-sm font-semibold text-teal-dark">
          Mehr erfahren
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

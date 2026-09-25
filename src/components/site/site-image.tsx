import Image from "next/image";
import { cn } from "@/lib/utils";

type SiteImageProps = {
  src?: string;
  alt: string;
  sizes: string;
  /** Beschriftung des Platzhalters, solange noch kein Foto vorliegt. */
  placeholder?: string;
  priority?: boolean;
  objectPosition?: string;
  className?: string;
};

export function SiteImage({
  src,
  alt,
  sizes,
  placeholder = "Foto folgt",
  priority,
  objectPosition,
  className,
}: SiteImageProps) {
  if (!src) {
    return (
      <div
        className={cn(
          "relative flex items-end overflow-hidden bg-graphite-soft",
          className,
        )}
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 14px)",
        }}
      >
        <span className="label-mono m-5 flex items-center gap-2.5 text-[12px] text-on-dark">
          <span aria-hidden="true" className="size-1.5 bg-teal" />
          {placeholder}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-graphite-soft", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={objectPosition ? { objectPosition } : undefined}
      />
    </div>
  );
}

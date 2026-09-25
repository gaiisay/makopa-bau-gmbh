import { cn } from "@/lib/utils";

export function SquareBullet({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("mt-[0.55em] size-1.5 shrink-0 bg-teal", className)}
    />
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type NumberedLinkListProps = {
  items: { num: string; label: string; href: string }[];
};

export function NumberedLinkList({ items }: NumberedLinkListProps) {
  return (
    <ul className="m-0 grid list-none border-t border-white/15 p-0">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="flex items-center justify-between gap-4 border-b border-white/15 py-4 text-[17px] font-semibold text-white transition-[color,padding] hover:pl-2 hover:text-teal-light"
          >
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs font-normal text-[#8FA9A6]">
                {item.num}
              </span>
              {item.label}
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-teal-light"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

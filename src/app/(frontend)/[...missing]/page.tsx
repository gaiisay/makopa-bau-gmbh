import { notFound } from "next/navigation";

// Keep unmatched public URLs inside the website layout with its custom 404.
export default function MissingPage() {
  notFound();
}

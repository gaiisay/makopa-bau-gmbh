import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only absolute top-4 left-4 z-[60] bg-white px-4 py-2 text-sm font-semibold text-graphite focus:not-sr-only"
      >
        Zum Inhalt springen
      </a>
      <Navigation />
      <div id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </div>
      <Footer />
    </div>
  );
}

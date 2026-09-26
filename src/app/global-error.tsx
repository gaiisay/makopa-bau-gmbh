"use client";

import { useEffect } from "react";
import { captureAnalyticsException } from "@/lib/analytics";

export default function GlobalError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    captureAnalyticsException(error);
  }, [error]);

  // Das globale Stylesheet ist hier nicht garantiert geladen, daher Inline-Styles.
  return (
    <html lang="de">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#23272A",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: 640, padding: "64px 32px" }}>
          <p
            style={{
              margin: "0 0 24px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "ui-monospace, monospace",
              fontSize: 13,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#B5B6B8",
            }}
          >
            <span style={{ width: 32, height: 2, background: "#409C94" }} />
            Fehler
          </p>
          <h1 style={{ margin: "0 0 16px", fontSize: 44, lineHeight: 1.05 }}>
            Etwas ist schiefgelaufen
          </h1>
          <p style={{ margin: "0 0 32px", fontSize: 18, color: "#C9CACB" }}>
            Bitte versuchen Sie es erneut.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              border: 0,
              padding: "16px 24px",
              background: "#2B756E",
              color: "#FFFFFF",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Erneut versuchen
          </button>
        </main>
      </body>
    </html>
  );
}

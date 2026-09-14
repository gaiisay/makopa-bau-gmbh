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

  return (
    <html lang="de">
      <body>
        <main>
          <h1>Etwas ist schiefgelaufen</h1>
          <p>Bitte versuchen Sie es erneut.</p>
          <button type="button" onClick={() => reset()}>
            Erneut versuchen
          </button>
        </main>
      </body>
    </html>
  );
}

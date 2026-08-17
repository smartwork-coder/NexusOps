"use client";

import { useEffect, useState, ReactNode } from "react";

let mswPromise: Promise<any> | null = null;

export function MSWProvider({ children }: { children: ReactNode }) {
  const [mswReady, setMswReady] = useState(false);

  useEffect(() => {
    // Check if mocks are explicitly enabled
    if (process.env.NEXT_PUBLIC_ENABLE_MOCKS !== 'true') {
      setMswReady(true);
      return;
    }

    // Only initialize MSW in development mode in the browser
    if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
      if (!mswPromise) {
        mswPromise = import("../mocks/browser").then(({ worker }) => {
          return worker.start({
            onUnhandledRequest: "bypass",
            quiet: false,
          });
        });
      }
      
      mswPromise.then(() => {
        setMswReady(true);
      }).catch(console.error);
    } else {
      setMswReady(true);
    }
  }, []);

  if (!mswReady) {
    return null; // Don't render children until MSW is ready, so initial requests get intercepted
  }

  return <>{children}</>;
}

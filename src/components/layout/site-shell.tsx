import type { ReactNode } from "react";

import { SiteHeader } from "@/components/navigation/site-header";

import { LocalClock } from "./local-clock";
import { SkipLink } from "./skip-link";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SkipLink />
      <div className="relative flex min-h-svh flex-col">
        <SiteHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 flex-col pb-12 focus:outline-none"
        >
          {children}
        </main>
        <div className="pointer-events-none fixed bottom-[max(var(--space-shell-y),env(safe-area-inset-bottom))] right-[var(--space-shell)] z-20">
          <LocalClock />
        </div>
      </div>
    </>
  );
}

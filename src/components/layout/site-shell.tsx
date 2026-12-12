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
          className="flex flex-1 flex-col focus:outline-none"
        >
          {children}
        </main>
        <footer className="flex w-full items-center justify-end px-[var(--space-shell)] py-[var(--space-shell-y)]">
          <LocalClock />
        </footer>
      </div>
    </>
  );
}

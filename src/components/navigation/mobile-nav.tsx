"use client";

import { useEffect, useRef, useState } from "react";

import type { NavigationItem } from "@/content/site/navigation";
import { cn } from "@/lib/utils";

import { SiteNav } from "./site-nav";

type MobileNavProps = {
  items: NavigationItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock body scroll and focus the first link once the panel has painted
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const frame = requestAnimationFrame(() => {
        panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      });
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = prev;
      };
    }
    document.body.style.overflow = "";
  }, [open]);

  // Return focus to the trigger on close (not on initial mount)
  const prevOpenRef = useRef(false);
  useEffect(() => {
    if (prevOpenRef.current && !open) triggerRef.current?.focus();
    prevOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // Trap Tab inside the open panel
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    panel.addEventListener("keydown", onKeyDown);
    return () => panel.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center relative z-40 rounded-md border border-border/40 px-3.5 text-base font-medium text-text-soft transition-[background-color,color,transform] duration-fast ease-out hover:bg-bg-muted hover:text-text active:scale-[0.97] active:duration-instant"
      >
        Menu
      </button>

      {/* Backdrop */}
      <button
        type="button"
        aria-hidden={!open}
        aria-label="Close menu"
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-30 bg-bg/60 transition-opacity ease-out",
          open
            ? "opacity-100 duration-base"
            : "pointer-events-none opacity-0 duration-fast",
        )}
      />

      <div
        id="mobile-navigation"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        {...(!open ? ({ inert: true } as unknown as React.HTMLAttributes<HTMLDivElement>) : {})}
        aria-hidden={!open}
        className={cn(
          "absolute inset-x-0 top-full z-40 grid px-shell transition-[transform,opacity]",
          open
            ? "translate-y-0 opacity-100 duration-base ease-out-strong"
            : "pointer-events-none -translate-y-2 opacity-0 duration-fast ease-out",
        )}
      >
        <div className="overflow-hidden rounded-lg border border-border/40 bg-bg-elevated p-3 shadow-[0_16px_40px_-16px_hsl(0_0%_0%_/_0.45)]">
          <div className="mobile-nav-stagger" data-open={open ? "true" : "false"}>
            <SiteNav
              items={items}
              orientation="vertical"
              onNavigateAction={() => setOpen(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

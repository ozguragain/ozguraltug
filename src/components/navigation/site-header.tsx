"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logo from "@/app/apple-icon.png";
import { navigationItems } from "@/content/site/navigation";
import { cn } from "@/lib/utils";

import { ThemeToggle } from "../theme/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex w-full items-center justify-between px-[var(--space-shell)] py-[var(--space-shell-y)]">
      <Link
        href="/"
        aria-label="Home"
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm transition-[opacity,transform] duration-fast ease-out hover:opacity-75 active:scale-[0.95] active:duration-instant"
      >
        <Image
          src={logo}
          alt=""
          width={24}
          height={24}
          priority
          className="h-6 w-6 rounded-[5px]"
        />
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-5">
        {navigationItems.map((item) => {
          const isActive =
            pathname === item.href || pathname?.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-8 items-center text-[0.8125rem] font-normal transition-colors duration-fast ease-out hover:text-text hover:underline",
                isActive ? "text-text underline" : "text-text-muted",
              )}
            >
              {item.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}

import Link from "next/link";

import { navigationItems } from "@/content/site/navigation";
import { profile } from "@/content/site/profile";

import { Container } from "./container";

export function Footer() {
  return (
    <footer className="py-16 sm:py-20">
      <Container size="prose">
        <div className="w-full space-y-10">
          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label="Footer">
              <ul className="space-y-5">
                {navigationItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center rounded-sm text-base text-text-muted transition-[color,transform] duration-fast ease-out active:scale-[0.96] hover:text-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sm:justify-self-end">
              <ul className="space-y-5 text-left sm:text-right">
                {profile.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer noopener" : undefined}
                      className="inline-flex min-h-11 items-center rounded-sm text-base text-text-muted transition-[color,transform] duration-fast ease-out active:scale-[0.96] hover:text-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

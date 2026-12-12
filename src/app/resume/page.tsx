import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { ExperienceList } from "@/components/content/experience-list";
import { Section } from "@/components/layout/section";
import { experienceItems } from "@/content/site/experience";
import { profile } from "@/content/site/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume and experience.",
};

export default function ResumePage() {
  return (
    <Section inset="lg">
      <Container size="prose">
        <div className="space-y-10">
          <header className="space-y-4">
            <h1 className="type-display">{profile.name}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-text-soft">
              {profile.role} · {profile.education.degree} ·{" "}
              {profile.education.institution}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {profile.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-11 items-center text-sm text-text transition-colors duration-fast ease-out hover:text-text-muted"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </header>

          <section>
            <h2 className="type-section text-text">Education</h2>
            <div className="mt-6 space-y-2">
              <div className="flex items-baseline gap-3">
                <h3 className="shrink-0 text-sm font-semibold text-text">
                  {profile.education.institution}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex-1 self-center border-t border-dashed border-border/15"
                />
                <p className="shrink-0 text-sm text-text-muted">
                  {profile.education.period}
                </p>
              </div>
              <p className="max-w-3xl text-base leading-relaxed text-text-soft">
                {profile.education.degree}
              </p>
            </div>
          </section>

          <section>
            <h2 className="type-section text-text">Experience</h2>
            <div className="mt-6">
              <ExperienceList items={experienceItems} />
            </div>
          </section>
        </div>
      </Container>
    </Section>
  );
}

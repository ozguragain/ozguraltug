import Link from "next/link";

import { ExperienceList } from "@/components/content/experience-list";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { experienceItems } from "@/content/site/experience";
import { profile } from "@/content/site/profile";

export default function HomePage() {
  return (
    <>
      <Section inset="lg" className="pb-12 sm:pb-14 lg:pb-16">
        <Container size="prose">
          <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="type-display">{profile.name}</h1>
                <p className="text-base font-medium leading-normal text-text-soft sm:text-lg">
                  {profile.role}
                </p>
              </div>
              <div className="space-y-3 text-base leading-relaxed text-text-soft sm:text-lg">
                <p>{profile.summary}</p>
                <p>{profile.detail}</p>
              </div>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                {profile.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer noopener" : undefined}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-text transition-colors duration-fast ease-out hover:text-text-muted"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
          </div>
        </Container>
      </Section>

      <Section inset="md">
        <Container size="prose">
          <div className="space-y-10">
            <h2 className="type-section text-text">Experience</h2>
            <ExperienceList items={experienceItems} />
          </div>
        </Container>
      </Section>

      <Section inset="md">
        <Container size="prose">
          <div className="space-y-10">
            <h2 className="type-section text-text">Education</h2>
            <article className="space-y-2">
              <div className="flex items-baseline gap-3">
                <h3 className="shrink-0 text-sm font-semibold text-text">
                  {profile.education.institution}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex-1 border-t border-dashed border-border/15 self-center"
                />
                <p className="shrink-0 text-sm text-text-muted">
                  {profile.education.period}
                </p>
              </div>
              <p className="max-w-3xl text-base leading-relaxed text-text-soft">
                {profile.education.degree}
              </p>
            </article>
          </div>
        </Container>
      </Section>
    </>
  );
}

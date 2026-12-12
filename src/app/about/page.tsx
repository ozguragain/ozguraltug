import type { Metadata } from "next";
import Link from "next/link";

import { ExperienceList } from "@/components/content/experience-list";
import { experienceItems } from "@/content/site/experience";
import { profile } from "@/content/site/profile";
import { projectItems } from "@/content/site/projects";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience, projects, and education for Ozgur Altug.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[34rem] space-y-12 px-[var(--space-shell)] py-10 sm:py-16">
      <header className="space-y-3">
        <h1 className="type-display">{profile.name}</h1>
        <div className="space-y-2 text-[0.875rem] leading-[1.6] text-text-soft">
          <p>{profile.summary}</p>
          <p>{profile.detail}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
          {profile.links.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-8 items-center text-[0.8125rem] text-text-muted transition-colors duration-fast ease-out hover:text-text hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <section className="space-y-4">
        <h2 className="type-section">Experience</h2>
        <ExperienceList items={experienceItems} />
      </section>

      <section id="projects" className="space-y-4">
        <h2 className="type-section">Projects</h2>
        <ul className="space-y-5">
          {projectItems.map((project) => (
            <li key={project.title} className="space-y-1">
              <div className="flex items-baseline justify-between gap-4">
                <Link
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.title} on GitHub (opens in new tab)`}
                  className="group inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-text transition-colors duration-fast ease-out hover:underline"
                >
                  <span>{project.title}</span>
                  <span
                    aria-hidden="true"
                    className="text-[0.75rem] text-text-muted transition-transform duration-fast ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
                  >
                    ↗
                  </span>
                </Link>
              </div>
              <p className="text-[0.875rem] leading-[1.6] text-text-soft">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="type-section">Education</h2>
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[0.875rem] font-medium text-text">
              {profile.education.institution}
            </h3>
            <p className="shrink-0 text-[0.75rem] tabular-nums text-text-muted">
              {profile.education.period}
            </p>
          </div>
          <p className="text-[0.875rem] text-text-soft">
            {profile.education.degree}
          </p>
        </div>
      </section>
    </div>
  );
}

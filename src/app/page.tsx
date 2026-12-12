import Link from "next/link";

import { profile } from "@/content/site/profile";
import { projectItems } from "@/content/site/projects";

/*
type WorkItem = {
  title: string;
  company: string;
  year: string;
  summary?: string;
  href?: string;
  image?: string;
};

// Add work-life projects, screenshots, and details here as they are ready.
const workItems: WorkItem[] = [];
*/

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="flex min-h-[calc(100svh-8.5rem)] items-center justify-center px-[var(--space-shell)] py-12">
        <div className="w-full max-w-[34rem] space-y-10">
          <div className="space-y-3">
            <h1 className="text-[0.875rem] font-medium text-text">
              {profile.name}
            </h1>
            <div className="space-y-1.5 text-[0.875rem] leading-[1.6] text-text-soft">
              <p>{profile.role} in Istanbul.</p>
              <p>
                Building software across web, systems, and developer tooling.
              </p>
            </div>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
              {profile.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer noopener" : undefined}
                    className="inline-flex min-h-8 items-center text-[0.8125rem] text-text-muted transition-colors duration-fast ease-out hover:text-text hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="projects" className="space-y-4">
            <h2 className="type-section">Projects</h2>
            <ul className="space-y-5">
              {projectItems.map((project) => (
                <li key={project.title} className="space-y-1">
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
                  <p className="text-[0.875rem] leading-[1.6] text-text-soft">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/*
      <section
        id="works"
        aria-labelledby="works-heading"
        className="mx-auto w-full max-w-[34rem] px-[var(--space-shell)] py-16 sm:py-24"
      >
        <h2 id="works-heading" className="type-section">
          Works
        </h2>

        {workItems.length > 0 ? (
          <div className="mt-8 space-y-14">
            {workItems.map((item) => (
              <article key={item.title} className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[0.875rem] font-medium text-text">
                    {item.title}
                  </h3>
                  <p className="shrink-0 text-[0.75rem] tabular-nums text-text-muted">
                    {item.company} · {item.year}
                  </p>
                </div>
                {item.summary ? (
                  <p className="text-[0.875rem] leading-[1.6] text-text-soft">
                    {item.summary}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 min-h-[12rem]" />
        )}
      </section>
      */}
    </div>
  );
}

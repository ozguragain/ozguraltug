import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and experiments.",
};

const projects = [
  {
    title: "yuna",
    description:
      "A model-agnostic Text-to-SQL Slack agent with a Go orchestrator and Python AI engine. Built around read-only PostgreSQL execution, PII redaction, human-in-the-loop approvals, and adaptive schema retrieval.",
    href: "https://github.com/ozguragain/yuna",
    external: true,
  },
  {
    title: "mdp",
    description:
      "A minimal, fast, and extensible Markdown parser written in Go.",
    href: "https://github.com/ozguragain/mdp",
    external: true,
  },
];

export default function ProjectsPage() {
  return (
    <Section inset="lg">
      <Container size="prose">
        <div className="space-y-8">
          <header className="space-y-4">
            <h1 className="type-display">Projects</h1>
            <p className="text-base text-text-muted">
              Selected things I&apos;ve built.
            </p>
          </header>

          <div>
            {projects.length === 0 ? (
              <p className="text-sm text-text-muted">
                Nothing here yet. Check back soon.
              </p>
            ) : (
              <ul className="space-y-6">
                {projects.map((project) => (
                  <li key={project.title}>
                    <div className="flex items-baseline gap-3">
                      <h2 className="text-base font-semibold text-text">
                        {project.title}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="flex-1 self-center border-t border-dashed border-border/15"
                      />
                      <Link
                        href={project.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} on GitHub (opens in new tab)`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-text-muted transition-colors duration-fast ease-out hover:text-text"
                      >
                        ↗
                      </Link>
                    </div>
                    <p className="mt-2 max-w-3xl text-base leading-relaxed text-text-soft">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="text-sm text-text-muted">
              more on{" "}
              <Link
                href="https://github.com/ozguragain"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile (opens in new tab)"
                className="text-text transition-colors duration-fast ease-out hover:text-text-muted"
              >
                GitHub
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

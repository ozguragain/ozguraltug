export type ProjectItem = {
  title: string;
  description: string;
  href: string;
};

export const projectItems: ProjectItem[] = [
  {
    title: "yuna",
    description:
      "A model-agnostic Text-to-SQL Slack agent with a Go orchestrator and Python AI engine. Built around read-only PostgreSQL execution, PII redaction, human-in-the-loop approvals, and adaptive schema retrieval.",
    href: "https://github.com/ozguragain/yuna",
  },
  {
    title: "mdp",
    description:
      "A minimal, fast, and extensible Markdown parser written in Go.",
    href: "https://github.com/ozguragain/mdp",
  },
];

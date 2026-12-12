import type { ExperienceItem } from "@/content/site/experience";

type ExperienceListProps = {
  items: ExperienceItem[];
};

export function ExperienceList({ items }: ExperienceListProps) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <article
          key={`${item.organization}-${item.period}-${item.role}`}
          className="space-y-1"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[0.875rem] font-medium text-text">
              {item.organization}
            </h3>
            <p className="shrink-0 text-[0.75rem] tabular-nums text-text-muted">
              {item.period}
            </p>
          </div>
          <p className="text-[0.875rem] text-text-soft">{item.role}</p>
        </article>
      ))}
    </div>
  );
}

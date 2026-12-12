import type { ExperienceItem } from "@/content/site/experience";

type ExperienceListProps = {
  items: ExperienceItem[];
};

export function ExperienceList({ items }: ExperienceListProps) {
  return (
    <div className="space-y-8">
      {items.map((item) => (
        <article key={`${item.organization}-${item.period}-${item.role}`} className="space-y-2">
          <div className="flex items-baseline gap-3">
            <h3 className="shrink-0 text-sm font-semibold text-text">
              {item.organization}
            </h3>
            <span
              aria-hidden="true"
              className="flex-1 border-t border-dashed border-border/15 self-center"
            />
            <p className="shrink-0 text-sm text-text-muted">
              {item.period}
            </p>
          </div>
          <p className="max-w-3xl text-base leading-relaxed text-text-soft">
            {item.role}
          </p>
        </article>
      ))}
    </div>
  );
}

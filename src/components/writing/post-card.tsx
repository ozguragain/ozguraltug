import Link from "next/link";
import { ArrowIcon } from "@/components/ui/arrow-icon";

import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/writing";

export function PostCard({ post }: { post: Post }) {
  const { slug, frontmatter } = post;

  return (
    <article>
      <Link
        href={`/writing/${slug}`}
        className="group flex min-h-11 items-baseline justify-between gap-4 py-3 transition-colors duration-fast ease-out hover:text-text"
      >
        <h2 className="text-[0.875rem] font-normal text-text text-balance transition-colors duration-fast group-hover:underline">
          {frontmatter.title}
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <time
            dateTime={frontmatter.date}
            className="text-[0.75rem] tabular-nums text-text-muted transition-colors duration-fast group-hover:text-text"
          >
            {formatDate(frontmatter.date)}
          </time>
          <span
            aria-hidden="true"
            className="inline-flex text-[0.75rem] text-text-muted -translate-x-1 opacity-0 transition-[transform,opacity] duration-fast ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          >
<ArrowIcon direction="right" />
          </span>
        </div>
      </Link>
    </article>
  );
}

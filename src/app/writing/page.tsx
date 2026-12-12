import type { Metadata } from "next";

import { PostCard } from "@/components/writing/post-card";
import { getSortedPosts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical writing on software engineering, systems, and developer tooling.",
};

export default function WritingPage() {
  const posts = getSortedPosts();

  return (
    <div className="mx-auto w-full max-w-[34rem] space-y-8 px-[var(--space-shell)] py-10 sm:py-16">
      <header className="space-y-1.5">
        <h1 className="type-display">Writing</h1>
        <p className="text-[0.875rem] text-text-muted">
          Technical notes on software engineering and beyond.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="space-y-1">
          <p className="text-[0.875rem] text-text-soft">No posts yet.</p>
          <p className="text-[0.8125rem] text-text-muted">
            New writing will show up here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border/50">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

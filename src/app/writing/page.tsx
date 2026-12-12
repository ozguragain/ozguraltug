import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PostCard } from "@/components/writing/post-card";
import { getSortedPosts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical writing on software engineering, systems, and developer tooling.",
};

export default function WritingPage() {
  const posts = getSortedPosts();

  return (
    <Section inset="lg">
      <Container size="prose">
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="type-display">Writing</h1>
            <p className="text-base text-text-muted">
              Technical notes on software engineering and beyond.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="space-y-1">
              <p className="text-base text-text-soft">No posts yet.</p>
              <p className="text-sm text-text-muted">New writing will show up here.</p>
            </div>
          ) : (
            <div>
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

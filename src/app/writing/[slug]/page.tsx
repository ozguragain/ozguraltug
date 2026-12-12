import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { notFound } from "next/navigation";

import { formatDate } from "@/lib/format";
import { renderPost } from "@/lib/render";
import { getAllSlugs, getPostBySlug } from "@/lib/writing";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { markdown, frontmatter } = post;
  const html = await renderPost(markdown);

  return (
    <div className="mx-auto w-full max-w-[38rem] space-y-8 px-[var(--space-shell)] py-10 sm:py-16">
      <header className="space-y-3">
        <Link
          href="/writing"
          className="inline-flex min-h-8 items-center gap-1.5 text-[0.8125rem] text-text-muted transition-colors duration-fast ease-out hover:text-text hover:underline"
        >
          <ArrowIcon direction="left" />
          Writing
        </Link>

        <h1 className="type-article">{frontmatter.title}</h1>

        <time
          dateTime={frontmatter.date}
          className="block text-[0.75rem] tabular-nums text-text-muted"
        >
          {formatDate(frontmatter.date)}
        </time>
      </header>

      <article
        className="prose-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

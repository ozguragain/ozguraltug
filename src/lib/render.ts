import { compileHtml } from "@ozguragain/mdp";
import { unified } from "unified";
import rehypeParse from "rehype-parse";
import rehypePrettyCode from "rehype-pretty-code";
import { toHtml } from "hast-util-to-html";

const prettyCodeOptions = {
  theme: {
    dark: "github-dark-dimmed",
    light: "github-light",
  },
  keepBackground: false,
} as const;

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/** Opens http(s) links in a new tab. */
function externalLinks() {
  const mark = (node: HastNode) => {
    const href = node.properties?.href;
    if (node.tagName === "a" && typeof href === "string" && /^https?:\/\//.test(href)) {
      node.properties = { ...node.properties, target: "_blank", rel: "noopener noreferrer" };
    }
    node.children?.forEach(mark);
  };
  return (tree: HastNode) => mark(tree);
}

const processor = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypePrettyCode, prettyCodeOptions)
  .use(externalLinks);

/** Markdown to HTML via mdp, with highlighted code blocks and external links. */
export async function renderPost(markdown: string): Promise<string> {
  const html = compileHtml(markdown);
  const tree = await processor.run(processor.parse(html) as never);
  return toHtml(tree as never);
}

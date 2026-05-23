import React, { Children, isValidElement } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MermaidBlock } from "@/components/MermaidBlock";
import { sitePath } from "@/lib/sitePath";

function slugifyAnchor(text: string) {
  return text
    .replace(/\\\|/g, "|")
    .trim()
    .toLowerCase()
    .replace(/[()\[\].,:/]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function convertWikiLinks(content: string) {
  return content.replace(/\[\[([^\]]+)\]\]/g, (_match, inner: string) => {
    const normalizedInner = inner.replace(/\\\|/g, "|");
    const normalizedParts = normalizedInner.split("|");
    const normalizedTargetRaw = normalizedParts[0] ?? "";
    const normalizedLabelRaw = normalizedParts.slice(1).join("|");
    const target = normalizedTargetRaw.trim();
    const label = (normalizedLabelRaw || target).trim();
    const [slug, anchor] = target.split("#");
    const href = slug ? `/pages/${slug}${anchor ? `#${slugifyAnchor(anchor)}` : ""}` : "#";
    return `[${label}](${href})`;
  });
}

function flattenText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join("");
  if (isValidElement<{ children?: React.ReactNode }>(node)) return flattenText(node.props.children);
  return "";
}

function headingId(children: React.ReactNode) {
  return slugifyAnchor(flattenText(children));
}

function termAnchor(children: React.ReactNode) {
  const items = Children.toArray(children);
  const first = items[0];
  if (isValidElement<{ children?: React.ReactNode }>(first) && first.type === "strong") {
    const text = flattenText(first.props.children).trim();
    if (text) return slugifyAnchor(text);
  }
  return undefined;
}

export function MarkdownPage({ content }: { content: string }) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 id={headingId(children)}>{children}</h1>,
          h2: ({ children }) => <h2 id={headingId(children)}>{children}</h2>,
          h3: ({ children }) => <h3 id={headingId(children)}>{children}</h3>,
          h4: ({ children }) => <h4 id={headingId(children)}>{children}</h4>,
          h5: ({ children }) => <h5 id={headingId(children)}>{children}</h5>,
          h6: ({ children }) => <h6 id={headingId(children)}>{children}</h6>,
          p: ({ children }) => {
            const id = termAnchor(children);
            return <p id={id}>{children}</p>;
          },
          a: ({ href, children }) => {
            if (!href) return <span>{children}</span>;
            const isInternal = href.startsWith("/") || href.startsWith("#");
            return isInternal ? (
              <a href={sitePath(href)}>{children}</a>
            ) : (
              <a href={href} target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
          code: ({ className, children }) => {
            const value = String(children).replace(/\n$/, "");
            if (className?.includes("language-mermaid")) {
              return <MermaidBlock chart={value} />;
            }
            return <code className={className}>{children}</code>;
          },
        }}
      >
        {convertWikiLinks(content)}
      </ReactMarkdown>
    </div>
  );
}

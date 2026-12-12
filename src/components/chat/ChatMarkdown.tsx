import type { ComponentPropsWithoutRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import rehypeHighlight from 'rehype-highlight';
import { CodeBlock } from './CodeBlock.js';

export interface ChatMarkdownProps extends Omit<ComponentPropsWithoutRef<typeof ReactMarkdown>, 'components'> {
  /** Extra `react-markdown` component overrides, merged on top of the defaults. */
  components?: ComponentPropsWithoutRef<typeof ReactMarkdown>['components'];
}

/**
 * Markdown renderer for chat messages: GFM tables/strikethrough/task lists,
 * single line breaks preserved, syntax highlighting via rehype-highlight and
 * fenced code blocks rendered through {@link CodeBlock} (with copy button and
 * Mermaid support).
 */
export function ChatMarkdown({ components, children, ...props }: ChatMarkdownProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      rehypePlugins={[rehypeHighlight]}
      components={{ pre: CodeBlock, ...components }}
      {...props}
    >
      {children}
    </ReactMarkdown>
  );
}
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Combines class names via `clsx` and resolves Tailwind conflicts via `tailwind-merge`. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Extracts the language id from a highlighter class name (e.g. `language-ts`). */
export function getLanguageFromClassName(cls?: string): string | null {
  return /language-(\w+)/.exec(cls ?? '')?.[1] ?? null;
}

/** Whether the given language id refers to a Mermaid diagram block. */
export function isMermaid(lang?: string | null): boolean {
  return lang === 'mermaid';
}
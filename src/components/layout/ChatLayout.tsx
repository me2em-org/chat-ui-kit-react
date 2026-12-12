import type { ReactNode } from 'react';
import { cn } from '../../lib/utils.js';

export interface ChatLayoutProps {
  /** Sidebar slot (typically {@link Sidebar}). Rendered before the main column. */
  sidebar?: ReactNode;
  /** Top bar slot (typically {@link TopBar}). Rendered above the main content. */
  topBar?: ReactNode;
  /** Main chat area content. */
  children: ReactNode;
  className?: string;
}

/**
 * Base application shell: sidebar on the left, top bar and scrollable main
 * area on the right. All slots are optional — compose only what you need.
 */
export function ChatLayout({ sidebar, topBar, children, className }: ChatLayoutProps) {
  return (
    <div className={cn('flex h-screen w-full overflow-hidden', className)}>
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        {topBar}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
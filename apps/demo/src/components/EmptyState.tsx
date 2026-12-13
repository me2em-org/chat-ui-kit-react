import { MessageSquare } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
      <MessageSquare className="h-10 w-10 opacity-40" />
      <p className="text-sm">Select a conversation to start chatting.</p>
      <p className="text-xs opacity-70">Press ⌘K / Ctrl+K to open the command palette.</p>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { MessageBubble } from './MessageBubble';

function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 text-muted-foreground">
      <div className="flex gap-1">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
      </div>
      <span className="text-xs">{name} is typing…</span>
    </div>
  );
}

export function MessageList({
  messages,
  typingName,
}: {
  messages: Message[];
  typingName: string | null;
}) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingName]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto py-4">
      {messages.map(m => (
        <MessageBubble key={m.id} message={m} />
      ))}
      {typingName && <TypingIndicator name={typingName} />}
      <div ref={endRef} />
    </div>
  );
}

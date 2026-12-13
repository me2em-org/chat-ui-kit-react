import { Check, CheckCheck, Clock } from 'lucide-react';
import { ChatMarkdown } from '@me2em/chat-ui-kit-react';
import type { Message, MessageStatus } from '../types';

function Avatar({ initials, isOwn }: { initials: string; isOwn: boolean }) {
  return (
    <div
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
        isOwn ? 'bg-primary text-primary-foreground' : 'bg-tertiary text-tertiary-foreground'
      }`}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  );
}

function Status({ status }: { status: MessageStatus }) {
  if (status === 'sending') return <Clock className="h-3 w-3 text-muted-foreground" />;
  if (status === 'sent') return <Check className="h-3 w-3 text-muted-foreground" />;
  if (status === 'delivered') return <CheckCheck className="h-3 w-3 text-muted-foreground" />;
  if (status === 'read') return <CheckCheck className="h-3 w-3 text-primary" />;
  return null;
}

export function MessageBubble({ message }: { message: Message }) {
  const isOwn = message.role === 'user';
  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return (
    <div className={`flex gap-2.5 px-4 py-1.5 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
      <Avatar initials={message.authorInitials} isOwn={isOwn} />
      <div className={`flex max-w-[78%] flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={`flex items-baseline gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-xs font-medium text-foreground">{message.authorName}</span>
          <span className="text-[10px] text-muted-foreground">{time}</span>
        </div>
        <div
          className={`chat-markdown mt-0.5 rounded-2xl px-3.5 py-2 ${
            isOwn
              ? 'bg-message-own text-message-own-text rounded-br-sm'
              : 'bg-message-other text-message-other-text rounded-bl-sm'
          }`}
        >
          <ChatMarkdown>{message.content}</ChatMarkdown>
        </div>
        {isOwn && message.status && (
          <div className="mt-0.5">
            <Status status={message.status} />
          </div>
        )}
      </div>
    </div>
  );
}

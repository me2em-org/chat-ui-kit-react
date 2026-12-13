import type { Conversation, Message } from '../types';
import { MessageList } from './MessageList';
import { Composer } from './Composer';

export function ConversationView({
  conversation,
  messages,
  typingName,
  onSend,
}: {
  conversation: Conversation;
  messages: Message[];
  typingName: string | null;
  onSend: (text: string) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <MessageList messages={messages} typingName={typingName} />
      <Composer onSend={onSend} disabled={typingName !== null} />
    </div>
  );
}

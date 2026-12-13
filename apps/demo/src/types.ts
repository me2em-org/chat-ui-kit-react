export type MessageRole = 'user' | 'contact' | 'system';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  authorName: string;
  authorInitials: string;
  /** Markdown content (rendered via ChatMarkdown). */
  content: string;
  createdAt: number;
  status?: MessageStatus;
}

export interface Conversation {
  id: string;
  title: string;
  /** Grouping key in the sidebar (e.g. category). */
  category: string;
  contactName: string;
  contactInitials: string;
  online: boolean;
  unread: number;
  lastMessagePreview: string;
  lastMessageAt: number;
}

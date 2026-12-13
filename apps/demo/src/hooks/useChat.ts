import { useCallback, useMemo, useState } from 'react';
import type { Conversation, Message } from '../types';
import { DEMO_USER, initialConversations, initialMessages } from '../mocks/data';
import { nextId, pickReply, randomDelay } from '../mocks/simulation';

export interface UseChat {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  activeMessages: Message[];
  /** Contact name currently typing in the active conversation, or null. */
  typingName: string | null;
  selectConversation: (id: string) => void;
  createConversation: () => void;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, title: string) => void;
  sendMessage: (text: string) => void;
}

export function useChat(): UseChat {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [activeId, setActiveId] = useState<string | null>('c1');
  const [typingConvId, setTypingConvId] = useState<string | null>(null);

  const activeConversation = useMemo(
    () => conversations.find(c => c.id === activeId) ?? null,
    [conversations, activeId],
  );

  const activeMessages = useMemo(
    () =>
      messages
        .filter(m => m.conversationId === activeId)
        .sort((a, b) => a.createdAt - b.createdAt),
    [messages, activeId],
  );

  const typingName =
    typingConvId === activeId && activeConversation ? activeConversation.contactName : null;

  const patchConv = useCallback((id: string, patch: Partial<Conversation>) => {
    setConversations(prev => prev.map(c => (c.id === id ? { ...c, ...patch } : c)));
  }, []);

  const selectConversation = useCallback(
    (id: string) => {
      setActiveId(id);
      patchConv(id, { unread: 0 });
    },
    [patchConv],
  );

  const createConversation = useCallback(() => {
    const id = nextId('c');
    const conv: Conversation = {
      id,
      title: 'New chat',
      category: 'Pinned',
      contactName: 'New contact',
      contactInitials: 'NC',
      online: true,
      unread: 0,
      lastMessagePreview: '',
      lastMessageAt: Date.now(),
    };
    setConversations(prev => [conv, ...prev]);
    setActiveId(id);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    setMessages(prev => prev.filter(m => m.conversationId !== id));
    setTypingConvId(curr => (curr === id ? null : curr));
    setActiveId(curr => (curr === id ? null : curr));
  }, []);

  const renameConversation = useCallback(
    (id: string, title: string) => {
      patchConv(id, { title });
    },
    [patchConv],
  );

  const sendMessage = useCallback(
    (text: string) => {
      if (!activeId) return;
      const convId = activeId;
      const conv = conversations.find(c => c.id === convId);
      if (!conv) return;

      const userMsg: Message = {
        id: nextId(),
        conversationId: convId,
        role: 'user',
        authorName: DEMO_USER.name,
        authorInitials: DEMO_USER.initials,
        content: text,
        createdAt: Date.now(),
        status: 'sent',
      };
      setMessages(prev => [...prev, userMsg]);
      patchConv(convId, {
        lastMessagePreview: text.slice(0, 60),
        lastMessageAt: Date.now(),
      });

      // Simulate the contact typing, then replying.
      setTypingConvId(convId);
      window.setTimeout(
        () => {
          const reply: Message = {
            id: nextId(),
            conversationId: convId,
            role: 'contact',
            authorName: conv.contactName,
            authorInitials: conv.contactInitials,
            content: pickReply(text),
            createdAt: Date.now(),
            status: 'delivered',
          };
          setMessages(prev => [...prev, reply]);
          setTypingConvId(curr => (curr === convId ? null : curr));
          patchConv(convId, {
            lastMessagePreview: reply.content.slice(0, 60),
            lastMessageAt: Date.now(),
          });
        },
        randomDelay(),
      );
    },
    [activeId, conversations, patchConv],
  );

  return {
    conversations,
    activeConversation,
    activeMessages,
    typingName,
    selectConversation,
    createConversation,
    deleteConversation,
    renameConversation,
    sendMessage,
  };
}

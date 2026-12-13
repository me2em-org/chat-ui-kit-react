import type { Conversation, Message } from '../types';

// Mock data — no backend. Times are relative to module load so the demo always
// looks "live".
const now = Date.now();
const min = 60 * 1000;
const hour = 60 * min;

export const initialConversations: Conversation[] = [
  {
    id: 'c1',
    title: 'Alice Chen',
    category: 'Work',
    contactName: 'alice.chen@leteem.io',
    contactInitials: 'AC',
    online: true,
    unread: 0,
    lastMessagePreview: 'Pushed the crypto refactor — PTAL',
    lastMessageAt: now - 4 * min,
  },
  {
    id: 'c2',
    title: 'Bob Martinez',
    category: 'Friends',
    contactName: 'bob',
    contactInitials: 'BM',
    online: false,
    unread: 2,
    lastMessagePreview: 'see you friday?',
    lastMessageAt: now - 3 * hour,
  },
  {
    id: 'c3',
    title: 'Support Bot',
    category: 'Bots',
    contactName: 'support@me2em',
    contactInitials: 'SB',
    online: true,
    unread: 0,
    lastMessagePreview: 'Here is a quick start guide…',
    lastMessageAt: now - 26 * hour,
  },
  {
    id: 'c4',
    title: 'Design Team',
    category: 'Work',
    contactName: 'design',
    contactInitials: 'DT',
    online: false,
    unread: 0,
    lastMessagePreview: 'New theme tokens merged',
    lastMessageAt: now - 48 * hour,
  },
];

export const initialMessages: Message[] = [
  // c1 — Alice (work, crypto refactor)
  {
    id: 'm1',
    conversationId: 'c1',
    role: 'contact',
    authorName: 'Alice Chen',
    authorInitials: 'AC',
    createdAt: now - 2 * hour,
    status: 'read',
    content: 'Morning! Did the **crypto refactor** land yet?',
  },
  {
    id: 'm2',
    conversationId: 'c1',
    role: 'user',
    authorName: 'You',
    authorInitials: 'Y',
    createdAt: now - 2 * hour + min,
    status: 'read',
    content: 'Just opened the PR. Replaced `lib/crypto` with `@me2em/crypto` — ~2.3k LOC deleted.',
  },
  {
    id: 'm3',
    conversationId: 'c1',
    role: 'contact',
    authorName: 'Alice Chen',
    authorInitials: 'AC',
    createdAt: now - 30 * min,
    status: 'read',
    content:
      'Nice. Key derivation via `deriveRootKey`?\n\n```ts\nconst root = me2emCrypto.deriveRootKey(seed);\nconst pub  = me2emCrypto.getPublicKey(root);\n```\n\nTag me when CI is green.',
  },
  {
    id: 'm4',
    conversationId: 'c1',
    role: 'user',
    authorName: 'You',
    authorInitials: 'Y',
    createdAt: now - 4 * min,
    status: 'delivered',
    content: 'Pushed the crypto refactor — PTAL 🙏',
  },
  // c2 — Bob (friends)
  {
    id: 'm5',
    conversationId: 'c2',
    role: 'contact',
    authorName: 'Bob Martinez',
    authorInitials: 'BM',
    createdAt: now - 5 * hour,
    status: 'read',
    content: 'yo, still on for friday?',
  },
  {
    id: 'm6',
    conversationId: 'c2',
    role: 'contact',
    authorName: 'Bob Martinez',
    authorInitials: 'BM',
    createdAt: now - 3 * hour,
    status: 'delivered',
    content: 'see you friday?',
  },
  // c3 — Support Bot (markdown showcase)
  {
    id: 'm7',
    conversationId: 'c3',
    role: 'contact',
    authorName: 'Support Bot',
    authorInitials: 'SB',
    createdAt: now - 26 * hour,
    status: 'read',
    content:
      '## Quick start\n\n1. `pnpm add @me2em/chat-ui-kit-react`\n2. Import the styles:\n\n```css\n@import "@me2em/chat-ui-kit-react/styles.css";\n```\n\n3. Wrap your app in `<ThemeProvider>`.\n\n> Themes switch via the `data-theme` attribute.',
  },
  // c4 — Design Team
  {
    id: 'm8',
    conversationId: 'c4',
    role: 'contact',
    authorName: 'Design Team',
    authorInitials: 'DT',
    createdAt: now - 48 * hour,
    status: 'read',
    content:
      'New theme tokens merged: `--message-own`, `--message-other`, `--tertiary`. Light/dark for **leteem / besafe / minimal** all updated.',
  },
];

export const DEMO_USER = { name: 'You', initials: 'Y' } as const;

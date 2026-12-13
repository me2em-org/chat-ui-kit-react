// Mock conversation simulation — replaces business logic with canned replies.

const REPLIES: Array<{ test: RegExp; reply: string }> = [
  { test: /hello|hi|hey|привет/i, reply: 'Hey! 👋 How can I help?' },
  { test: /thank|thanks|спасибо/i, reply: "You're welcome — anytime." },
  { test: /\?$/, reply: 'Good question — let me think about that for a sec…' },
  {
    test: /code|refactor|crypto|ui-kit/i,
    reply:
      'Got it. Here is a sketch:\n\n```ts\nimport { ChatLayout, ThemeProvider } from "@me2em/chat-ui-kit-react";\n```\n\nPing me when ready.',
  },
];

export function pickReply(userText: string): string {
  const hit = REPLIES.find(r => r.test.test(userText));
  return (
    hit?.reply ??
    `Mock reply to: "${userText.slice(0, 80)}". (Simulated — no real backend.)`
  );
}

export function randomDelay(): number {
  return 700 + Math.floor(Math.random() * 1600);
}

let counter = 0;
export function nextId(prefix = 'm'): string {
  counter += 1;
  return `${prefix}-${Date.now()}-${counter}`;
}

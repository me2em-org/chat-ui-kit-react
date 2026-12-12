# @me2em/chat-ui-kit-react

UI-кит для создания чат-интерфейсов на React. Готовые компоненты чата, система темизации (3 темы × light/dark), layout и утилиты на базе **Tailwind CSS v4** и **Radix UI**. Все компоненты — управляемые (controlled): бизнес-логика остаётся в вашем приложении (Zustand, Redux, Context — на ваш выбор).

## Установка

```bash
npm install @me2em/chat-ui-kit-react
```

Peer-зависимости ставятся одной командой:

```bash
npm install react react-dom tailwindcss \
  @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select \
  @radix-ui/react-switch @radix-ui/react-tooltip \
  lucide-react react-markdown remark-gfm remark-breaks rehype-highlight
```

Опционально (для рендеринга mermaid-диаграмм в `CodeBlock`):

```bash
npm install mermaid
```

## Настройка Tailwind CSS v4

Подключите стили кита в главном CSS-файле проекта **после** импорта Tailwind:

```css
/* src/index.css */
@import "tailwindcss";
@import "@me2em/chat-ui-kit-react/styles.css";
```

Файл стилей содержит:

- `@theme inline` — маппинг CSS-переменных на токены Tailwind (`bg-primary`, `text-muted-foreground` и т.д.);
- три темы (`leteem`, `besafe`, `minimal`) в light/dark вариантах через `[data-theme]`;
- глобальные стили: скроллбары, `.chat-markdown`, анимации `pulse-red`, классы `.glass` / `.glass-strong`.

Темы переключаются атрибутом `data-theme` и классом `dark` на `<html>` — за это отвечает `ThemeProvider` (см. ниже). Если хотите задать тему вручную, достаточно:

```js
document.documentElement.setAttribute('data-theme', 'besafe');
document.documentElement.classList.add('dark');
```

Для подсветки синтаксиса в блоках кода опционально подключите тему highlight.js (цвета токенов), например `@import "highlight.js/styles/github-dark.css";`.

## Использование

### Обёртка приложения: ThemeProvider + переключение тем

```tsx
import { ThemeProvider, TopBar, ChatLayout } from '@me2em/chat-ui-kit-react';

function App() {
  return (
    <ThemeProvider>
      <MyChat />
    </ThemeProvider>
  );
}
```

`ThemeProvider` сам управляет атрибутами `data-theme` / `dark` на `<html>`, следит за системной темой (`prefers-color-scheme`) и сохраняет выбор в `localStorage`. Пропсы: `themes`, `defaultTheme`, `storageKeys`. Значения текущей темы доступны через хук `useTheme()` (`theme`, `mode`, `isDark`, `setTheme`, `setMode`).

### Базовый ChatLayout с TopBar и Sidebar

```tsx
import { useState } from 'react';
import {
  ChatLayout,
  TopBar,
  Sidebar,
  useTheme,
  type SidebarSession,
} from '@me2em/chat-ui-kit-react';

function MyChat() {
  const { theme, mode, setTheme, setMode } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sessions, setSessions] = useState<SidebarSession[]>([]);

  return (
    <ChatLayout
      sidebar={
        <Sidebar
          isOpen={sidebarOpen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sessions={sessions}
          onSelectSession={(id) => {/* ваша логика */}}
          onCreateSession={() => {/* ваша логика */}}
          onDeleteSession={(id) => {/* ваша логика */}}
          onEditSession={(id, title) => {/* ваша логика */}}
        />
      }
      topBar={
        <TopBar
          title="Мой чат"
          subtitle="gpt-4o"
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          theme={theme}
          mode={mode}
          onThemeChange={setTheme}
          onModeChange={setMode}
        />
      }
    >
      {/* область сообщений */}
      <div className="p-4">Сообщения чата…</div>
    </ChatLayout>
  );
}
```

### Рендеринг сообщений: ChatMarkdown

`ChatMarkdown` — обёртка над `react-markdown` с `remark-gfm`, `remark-breaks` и `rehype-highlight`. Блоки кода рендерятся через `CodeBlock` (кнопка копирования; блоки ```` ```mermaid ```` превращаются в диаграммы).

```tsx
import { ChatMarkdown } from '@me2em/chat-ui-kit-react';

function Message({ text }: { text: string }) {
  return (
    <div className="chat-markdown">
      <ChatMarkdown>{text}</ChatMarkdown>
    </div>
  );
}
```

### CommandPalette

```tsx
import { CommandPalette, type CommandPaletteItem } from '@me2em/chat-ui-kit-react';

<CommandPalette
  isOpen={paletteOpen}
  onClose={() => setPaletteOpen(false)}
  query={query}
  onQueryChange={setQuery}
  items={items as CommandPaletteItem[]}
  onSelect={(id) => {/* ваша логика */}}
/>;
```

## API

| Экспорт | Назначение |
|---|---|
| `ThemeProvider`, `useTheme` | Темизация: `leteem` / `besafe` / `minimal`, light/dark/system |
| `ChatLayout` | Каркас приложения (sidebar + top bar + контент) |
| `TopBar` | Верхняя панель: заголовок, действия, меню темы |
| `Sidebar` | Список сессий с поиском, переименованием и удалением |
| `CommandPalette` | Оверлей поиска с клавиатурной навигацией |
| `ChatMarkdown` | Markdown для сообщений (GFM, подсветка, mermaid) |
| `CodeBlock` | Блок кода с кнопкой копирования |
| `Button`, `Input`, `Textarea`, `Switch`, `Dialog`, `DropdownMenu`, `Select`, `Tooltip` | Базовые UI-компоненты (Radix + CVA) |
| `cn` | Комбинация `clsx` + `tailwind-merge` |

Все пропсы и типы экспортированы (`ButtonProps`, `SidebarProps`, `TopBarProps`, `CommandPaletteProps`, `ChatMarkdownProps`, `CodeBlockProps`, `ChatLayoutProps`, `SidebarSession`, `CommandPaletteItem`, `Theme`, `Mode` и др.).

## Разработка

```bash
npm install
npm run dev        # tsup --watch
npm run build      # ESM + CJS + .d.ts в dist/
npm run lint       # eslint, 0 warnings
npm run typecheck  # tsc --noEmit
```

## Лицензия

MIT
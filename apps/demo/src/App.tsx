import { useEffect, useState } from 'react';
import {
  ChatLayout,
  CommandPalette,
  Sidebar,
  ThemeProvider,
  TopBar,
  useTheme,
  type CommandPaletteItem,
  type SidebarSession,
} from '@me2em/chat-ui-kit-react';
import { ConversationView } from './components/ConversationView';
import { EmptyState } from './components/EmptyState';
import { useChat } from './hooks/useChat';

function ChatApp() {
  const { theme, mode, setTheme, setMode } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');

  const {
    conversations,
    activeConversation,
    activeMessages,
    typingName,
    selectConversation,
    createConversation,
    deleteConversation,
    renameConversation,
    sendMessage,
  } = useChat();

  // ⌘K / Ctrl+K toggles the command palette.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(o => !o);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const sessions: SidebarSession[] = conversations.map(c => ({
    id: c.id,
    title: c.title,
    category: c.category,
    active: c.id === activeConversation?.id,
  }));

  const paletteItems: CommandPaletteItem[] = conversations.map(c => ({
    id: c.id,
    label: c.title,
    hint: c.category,
  }));

  const closePalette = () => {
    setPaletteOpen(false);
    setPaletteQuery('');
  };

  return (
    <>
      <ChatLayout
        sidebar={
          <Sidebar
            isOpen={sidebarOpen}
            searchQuery={search}
            onSearchChange={setSearch}
            sessions={sessions}
            onSelectSession={selectConversation}
            onCreateSession={createConversation}
            onDeleteSession={deleteConversation}
            onEditSession={renameConversation}
            footer="⌘K · mock data"
          />
        }
        topBar={
          <TopBar
            title={activeConversation?.title ?? 'Demo Messenger'}
            subtitle={activeConversation?.contactName}
            onToggleSidebar={() => setSidebarOpen(o => !o)}
            theme={theme}
            mode={mode}
            onThemeChange={setTheme}
            onModeChange={setMode}
          />
        }
      >
        {activeConversation ? (
          <ConversationView
            conversation={activeConversation}
            messages={activeMessages}
            typingName={typingName}
            onSend={sendMessage}
          />
        ) : (
          <EmptyState />
        )}
      </ChatLayout>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={closePalette}
        query={paletteQuery}
        onQueryChange={setPaletteQuery}
        items={paletteItems}
        onSelect={id => {
          selectConversation(id);
          closePalette();
        }}
        placeholder="Search conversations…"
      />
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ChatApp />
    </ThemeProvider>
  );
}

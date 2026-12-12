import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Plus,
  MessageSquare,
  FolderOpen,
  Trash2,
  Edit3,
} from 'lucide-react';

export interface SidebarSession {
  id: string;
  title: string;
  /** Group key used to cluster sessions in the list (e.g. category). */
  category?: string;
  active?: boolean;
}

export interface SidebarProps {
  isOpen: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sessions: SidebarSession[];
  onSelectSession: (id: string) => void;
  onCreateSession: () => void;
  onDeleteSession: (id: string) => void;
  onEditSession: (id: string, title: string) => void;
  /** Optional footer text rendered at the bottom of the sidebar. */
  footer?: string;
}

/**
 * Sessions sidebar with search, inline rename and delete actions.
 * Fully controlled: sessions, search query and all mutations come from props.
 */
export function Sidebar({
  isOpen,
  searchQuery,
  onSearchChange,
  sessions,
  onSelectSession,
  onCreateSession,
  onDeleteSession,
  onEditSession,
  footer,
}: SidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editingId]);

  const handleStartEdit = (session: SidebarSession) => {
    setEditingId(session.id);
    setEditTitle(session.title);
  };

  const handleSaveEdit = () => {
    if (!editingId || !editTitle.trim()) {
      setEditingId(null);
      return;
    }
    onEditSession(editingId, editTitle.trim());
    setEditingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const grouped = filteredSessions.reduce<Record<string, SidebarSession[]>>((acc, s) => {
    const cat = s.category || 'Uncategorized';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s);
    return acc;
  }, {});

  return (
    <aside
      aria-hidden={!isOpen}
      className={`${
        isOpen ? 'w-72' : 'w-0'
      } border-r border-border bg-card transition-all duration-200 overflow-hidden flex flex-col`}
    >
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={onCreateSession}
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-3 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search sessions..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search sessions"
            className="w-full pl-8 pr-3 py-2 text-sm bg-secondary border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {Object.keys(grouped).length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No sessions found
          </div>
        ) : (
          Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="mb-3">
              <div className="flex items-center gap-1.5 py-1.5 px-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <FolderOpen className="w-3.5 h-3.5" />
                {category}
              </div>
              <div className="space-y-0.5">
                {items.map((session) => (
                  <div
                    key={session.id}
                    role="button"
                    tabIndex={0}
                    className={`group flex items-center gap-2 px-2 py-1.5 rounded-md text-sm cursor-pointer transition-colors ${
                      session.active
                        ? 'bg-primary/10 text-primary'
                        : 'hover:bg-accent'
                    }`}
                    onClick={() => onSelectSession(session.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSession(session.id);
                      }
                    }}
                  >
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                    {editingId === session.id ? (
                      <input
                        ref={editInputRef}
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={handleSaveEdit}
                        onKeyDown={handleKeyDown}
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Session title"
                        className="flex-1 min-w-0 bg-transparent border-b border-primary outline-none text-sm"
                      />
                    ) : (
                      <span className="flex-1 min-w-0 truncate">
                        {session.title || 'Untitled'}
                      </span>
                    )}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartEdit(session);
                        }}
                        aria-label="Rename session"
                        className="p-0.5 hover:bg-muted rounded"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                        }}
                        aria-label="Delete session"
                        className="p-0.5 hover:bg-muted rounded text-destructive"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {footer && (
        <div className="p-3 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{sessions.length} sessions</span>
            <span>{footer}</span>
          </div>
        </div>
      )}
    </aside>
  );
}
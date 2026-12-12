import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

export interface CommandPaletteItem {
  id: string;
  label: string;
  /** Optional secondary text shown on the right (e.g. model name). */
  hint?: string;
}

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  query: string;
  onQueryChange: (query: string) => void;
  items: CommandPaletteItem[];
  onSelect: (id: string) => void;
  /** Placeholder shown in the search input. */
  placeholder?: string;
}

/**
 * Lightweight command palette overlay. Fully controlled: visibility, query
 * and result list are provided by the consumer. Keyboard navigation
 * (ArrowUp/ArrowDown/Enter/Escape) is handled internally.
 */
export function CommandPalette({
  isOpen,
  onClose,
  query,
  onQueryChange,
  items,
  onSelect,
  placeholder = 'Search...',
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && items[selectedIndex]) {
      e.preventDefault();
      onSelect(items[selectedIndex].id);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/50"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="w-full max-w-lg bg-card border border-border rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label="Search"
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="px-1.5 py-0.5 text-xs bg-muted rounded text-muted-foreground"
          >
            ESC
          </button>
        </div>

        {items.length > 0 && (
          <div className="max-h-64 overflow-y-auto">
            {items.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  idx === selectedIndex ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
                }`}
              >
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.hint && (
                  <span className="text-xs text-muted-foreground">
                    {item.hint}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {query.length > 0 && items.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            Nothing found
          </div>
        )}

        {query.length === 0 && (
          <div className="px-4 py-6 text-center text-xs text-muted-foreground">
            Type to search
          </div>
        )}
      </div>
    </div>
  );
}
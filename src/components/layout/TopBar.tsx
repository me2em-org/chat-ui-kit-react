import { MessageSquare, LayoutDashboard, Settings2, Sparkles, Palette } from 'lucide-react';
import { Button } from '../ui/button.js';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';
import type { Theme, Mode } from '../../providers/ThemeProvider.js';

export interface TopBarThemeOption {
  value: Theme;
  label: string;
}

export interface TopBarModeOption {
  value: Mode;
  label: string;
}

export interface TopBarProps {
  /** Text shown next to the sidebar toggle (e.g. current session title). */
  title?: string;
  /** Optional secondary badge text (e.g. current model name). */
  subtitle?: string;
  onToggleSidebar?: () => void;
  onOpenDashboard?: () => void;
  onOpenAiHelper?: () => void;
  onOpenSave?: () => void;
  theme?: Theme;
  onThemeChange?: (theme: Theme) => void;
  mode?: Mode;
  onModeChange?: (mode: Mode) => void;
  /** Theme entries shown in the appearance menu. Defaults to leteem / besafe / minimal. */
  themes?: TopBarThemeOption[];
  /** Mode entries shown in the appearance menu. Defaults to light / dark / system. */
  modes?: TopBarModeOption[];
}

const defaultThemes: TopBarThemeOption[] = [
  { value: 'leteem', label: 'Leteem' },
  { value: 'besafe', label: 'Besafe' },
  { value: 'minimal', label: 'Minimal' },
];

const defaultModes: TopBarModeOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

function CheckMark() {
  return (
    <span className="text-primary">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

/**
 * Application top bar: sidebar toggle, title/subtitle and appearance controls.
 * Fully controlled — every action is delivered through callbacks.
 */
export function TopBar({
  title,
  subtitle,
  onToggleSidebar,
  onOpenDashboard,
  onOpenAiHelper,
  onOpenSave,
  theme,
  onThemeChange,
  mode,
  onModeChange,
  themes = defaultThemes,
  modes = defaultModes,
}: TopBarProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <header className="h-12 flex items-center justify-between px-4 border-b border-border bg-card min-h-12">
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onToggleSidebar} aria-label="Toggle sidebar">
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Toggle sidebar</TooltipContent>
            </Tooltip>
          )}
          <span className="font-semibold text-sm text-foreground truncate max-w-[200px]">
            {title || 'Chat'}
          </span>
          {subtitle && (
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
              {subtitle}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onOpenDashboard && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onOpenDashboard} aria-label="Dashboard">
                  <LayoutDashboard className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Dashboard</TooltipContent>
            </Tooltip>
          )}
          {onOpenAiHelper && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onOpenAiHelper} aria-label="AI Helper">
                  <Sparkles className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">AI Helper</TooltipContent>
            </Tooltip>
          )}
          {onOpenSave && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onOpenSave} aria-label="Save">
                  <Settings2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Save</TooltipContent>
            </Tooltip>
          )}
          {onThemeChange && onModeChange && (
            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Theme">
                      <Palette className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent side="bottom">Theme</TooltipContent>
              </Tooltip>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Theme</DropdownMenuLabel>
                  {themes.map((t) => (
                    <DropdownMenuItem
                      key={t.value}
                      className="justify-between"
                      onClick={() => onThemeChange(t.value)}
                    >
                      {t.label}
                      {theme === t.value && <CheckMark />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Mode</DropdownMenuLabel>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      {mode === 'system' ? 'System' : mode === 'dark' ? 'Dark' : 'Light'}
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        {modes.map((m) => (
                          <DropdownMenuItem
                            key={m.value}
                            className="justify-between"
                            onClick={() => onModeChange(m.value)}
                          >
                            {m.label}
                            {mode === m.value && <CheckMark />}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </header>
    </TooltipProvider>
  );
}
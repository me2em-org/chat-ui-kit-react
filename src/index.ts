// @me2em/chat-ui-kit-react — public API.

// Utilities
export { cn, getLanguageFromClassName, isMermaid } from './lib/utils.js';

// Theming
export { ThemeProvider, useTheme } from './providers/ThemeProvider.js';
export type { Theme, Mode, ThemeContextValue, ThemeProviderProps } from './providers/ThemeProvider.js';

// Base UI components
export { Button, buttonVariants } from './components/ui/button.js';
export type { ButtonProps } from './components/ui/button.js';

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from './components/ui/dialog.js';

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from './components/ui/dropdown-menu.js';

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from './components/ui/select.js';

export { Switch } from './components/ui/switch.js';
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/ui/tooltip.js';
export { Input } from './components/ui/input.js';
export type { InputProps } from './components/ui/input.js';
export { Textarea } from './components/ui/textarea.js';
export type { TextareaProps } from './components/ui/textarea.js';

// Chat components
export { CodeBlock } from './components/chat/CodeBlock.js';
export type { CodeBlockProps } from './components/chat/CodeBlock.js';
export { ChatMarkdown } from './components/chat/ChatMarkdown.js';
export type { ChatMarkdownProps } from './components/chat/ChatMarkdown.js';

// Layout components
export { ChatLayout } from './components/layout/ChatLayout.js';
export type { ChatLayoutProps } from './components/layout/ChatLayout.js';
export { TopBar } from './components/layout/TopBar.js';
export type {
  TopBarProps,
  TopBarThemeOption,
  TopBarModeOption,
} from './components/layout/TopBar.js';
export { Sidebar } from './components/layout/Sidebar.js';
export type { SidebarProps, SidebarSession } from './components/layout/Sidebar.js';
export { CommandPalette } from './components/layout/CommandPalette.js';
export type { CommandPaletteProps, CommandPaletteItem } from './components/layout/CommandPalette.js';
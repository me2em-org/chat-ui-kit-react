import { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type Theme = 'leteem' | 'besafe' | 'minimal';
export type Mode = 'light' | 'dark' | 'system';

export interface ThemeContextValue {
  theme: Theme;
  mode: Mode;
  setTheme: (theme: Theme) => void;
  setMode: (mode: Mode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const DEFAULT_THEME_KEY = 'chat-ui-kit-theme';
const DEFAULT_MODE_KEY = 'chat-ui-kit-mode';

function getSystemMode(): Mode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  /** Available themes. Defaults to `['leteem', 'besafe', 'minimal']`. */
  themes?: readonly Theme[];
  /** Initial theme (before localStorage is consulted). Defaults to `'leteem'`. */
  defaultTheme?: Theme;
  /** Override the localStorage keys used for persistence. */
  storageKeys?: { theme?: string; mode?: string };
}

export function ThemeProvider({
  children,
  themes = ['leteem', 'besafe', 'minimal'],
  defaultTheme = 'leteem',
  storageKeys,
}: ThemeProviderProps) {
  const themeKey = storageKeys?.theme ?? DEFAULT_THEME_KEY;
  const modeKey = storageKeys?.mode ?? DEFAULT_MODE_KEY;

  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(themeKey);
    if (stored && (themes as readonly string[]).includes(stored)) {
      return stored as Theme;
    }
    return defaultTheme;
  });

  const [mode, setModeState] = useState<Mode>(() => {
    const stored = localStorage.getItem(modeKey);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
    return 'system';
  });

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);

    if (mode === 'system') {
      setIsDark(getSystemMode() === 'dark');
    } else {
      setIsDark(mode === 'dark');
    }
  }, [theme, mode]);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    if (mode === 'system') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => {
        setIsDark(getSystemMode() === 'dark');
      };
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    }
  }, [mode]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem(themeKey, t);
  }, [themeKey]);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    localStorage.setItem(modeKey, m);
  }, [modeKey]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, setMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
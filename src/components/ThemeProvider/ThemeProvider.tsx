import { useCallback, useEffect, useMemo, useState } from 'react';
import ThemeProviderContext from './ThemeProviderContext';
import type { ResolvedTheme, Theme } from './ThemeProviderTypes';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

const isTheme = (value: string | null): value is Theme =>
  value === 'dark' || value === 'light' || value === 'system';

const getStoredTheme = (
  storageKey: string,
  defaultTheme: Theme,
): { theme: Theme; error: string | null } => {
  if (typeof window === 'undefined') {
    return {
      theme: defaultTheme,
      error: null,
    };
  }

  try {
    const storedTheme = window.localStorage.getItem(storageKey);

    return {
      theme: isTheme(storedTheme) ? storedTheme : defaultTheme,
      error: null,
    };
  } catch (error) {
    console.warn('Unable to read the stored theme preference.', error);
    return {
      theme: defaultTheme,
      error: 'Your theme preference could not be loaded and will not be persisted.',
    };
  }
};

export default function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'rest-countries-api-theme',
}: ThemeProviderProps) {
  const [storedTheme] = useState(() => getStoredTheme(storageKey, defaultTheme));
  const [theme, setTheme] = useState<Theme>(storedTheme.theme);
  const [storageError, setStorageError] = useState<string | null>(storedTheme.error);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    theme === 'dark' ? 'dark' : 'light',
  );

  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (resolvedTheme: 'light' | 'dark') => {
      root.classList.remove('light', 'dark');
      root.classList.add(resolvedTheme);
      setResolvedTheme(resolvedTheme);
    };

    const applySystemTheme = () => {
      applyTheme(mediaQuery.matches ? 'dark' : 'light');
    };

    if (theme === 'system') {
      applySystemTheme();

      mediaQuery.addEventListener('change', applySystemTheme);

      return () => {
        mediaQuery.removeEventListener('change', applySystemTheme);
      };
    }

    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return;
      }

      setTheme(isTheme(event.newValue) ? event.newValue : defaultTheme);
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [defaultTheme, storageKey]);

  const updateTheme = useCallback(
    (nextTheme: Theme) => {
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(storageKey, nextTheme);
          setStorageError(null);
        } catch (error) {
          console.warn('Unable to persist the theme preference.', error);
          setStorageError('Your theme changed, but your preference could not be saved.');
        }
      }

      setTheme(nextTheme);
    },
    [storageKey],
  );

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      storageError,
      setTheme: updateTheme,
    }),
    [theme, resolvedTheme, storageError, updateTheme],
  );

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
      {storageError && (
        <div
          role="status"
          aria-live="polite"
          className="bg-surface text-foreground border-border fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-md border px-4 py-3 shadow-lg"
        >
          {storageError}
        </div>
      )}
    </ThemeProviderContext.Provider>
  );
}

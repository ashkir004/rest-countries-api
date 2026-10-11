export type Theme = 'dark' | 'light' | 'system';
export type ResolvedTheme = Exclude<Theme, 'system'>;

export type ThemeProviderState = {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  storageError: string | null;
  setTheme: (theme: Theme) => void;
};

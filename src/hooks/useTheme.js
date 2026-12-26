import { useState } from 'react';

const THEME_KEY = 'my-store-app:theme'; // Also read by the script in index.html.

export function useTheme() {
  // index.html has already resolved the saved or system theme.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked: the theme still applies until the page closes.
    }
  };

  return [theme, toggleTheme];
}

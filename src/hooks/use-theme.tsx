import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

// The initial theme is set by the inline script in index.html (saved choice, else OS preference).
const current = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#fafaf7' : '#09090b');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}

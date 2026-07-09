import { createContext, useContext, useEffect, useState } from 'react';

const SiteSettingsContext = createContext(null);

const STORAGE_KEY = 'revnox-settings';

function loadInitialDark() {
  if (typeof window === 'undefined') return false;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (typeof saved.dark === 'boolean') return saved.dark;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

export function SiteSettingsProvider({ children }) {
  const [dark, setDark] = useState(loadInitialDark);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ dark }));
    } catch {
      /* localStorage unavailable — ignore */
    }
  }, [dark]);

  const toggleTheme = () => setDark((d) => !d);

  return (
    <SiteSettingsContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) throw new Error('useSiteSettings must be used inside SiteSettingsProvider');
  return ctx;
}

import { createContext, useContext, useEffect, useState } from 'react';

const SiteSettingsContext = createContext(null);

const STORAGE_KEY = 'revnox-settings';

const DEFAULTS = {
  dark: false,
  navStyle: 'pills', // 'pills' | 'dock'
  homeHero: 'split', // 'split' | 'centered'
  episodesLayout: 'grid', // 'grid' | 'list'
};

function loadInitial() {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return { ...DEFAULTS, dark: saved.dark ?? prefersDark ?? false, ...saved };
  } catch {
    return DEFAULTS;
  }
}

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadInitial);

  useEffect(() => {
    document.body.dataset.theme = settings.dark ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* localStorage unavailable — ignore */
    }
  }, [settings]);

  const update = (patch) => setSettings((s) => ({ ...s, ...patch }));
  const toggleTheme = () => update({ dark: !settings.dark });

  return (
    <SiteSettingsContext.Provider value={{ ...settings, update, toggleTheme }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) throw new Error('useSiteSettings must be used inside SiteSettingsProvider');
  return ctx;
}

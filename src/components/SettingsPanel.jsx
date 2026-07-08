import { useEffect, useRef, useState } from 'react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function SettingsPanel({ anchorClass = '' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { navStyle, homeHero, episodesLayout, update } = useSiteSettings();

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div className="settings-wrap" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-label="Layout settings"
        onClick={() => setOpen((o) => !o)}
      >
        ⚙
      </button>
      {open && (
        <div className={`settings-panel ${anchorClass}`}>
          <div className="settings-title">Layout options</div>
          <div className="settings-field">
            <label htmlFor="opt-nav">Nav style</label>
            <select
              id="opt-nav"
              value={navStyle}
              onChange={(e) => update({ navStyle: e.target.value })}
            >
              <option value="pills">Top pills</option>
              <option value="dock">Floating dock</option>
            </select>
          </div>
          <div className="settings-field">
            <label htmlFor="opt-hero">Home hero</label>
            <select
              id="opt-hero"
              value={homeHero}
              onChange={(e) => update({ homeHero: e.target.value })}
            >
              <option value="split">Split with gauge</option>
              <option value="centered">Centered</option>
            </select>
          </div>
          <div className="settings-field">
            <label htmlFor="opt-eps">Episodes layout</label>
            <select
              id="opt-eps"
              value={episodesLayout}
              onChange={(e) => update({ episodesLayout: e.target.value })}
            >
              <option value="grid">Card grid</option>
              <option value="list">List rows</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

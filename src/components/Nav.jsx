import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';
import SettingsPanel from './SettingsPanel';

function isActive(pathname, to) {
  if (to === '/') return pathname === '/';
  return pathname.startsWith(to);
}

function ThemeToggle({ className = 'icon-btn' }) {
  const { dark, toggleTheme } = useSiteSettings();
  return (
    <button
      type="button"
      className={className}
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
    >
      {dark ? '☀' : '☾'}
    </button>
  );
}

function useIsMobile(breakpoint = 860) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
}

function TopPillsNav() {
  const isMobile = useIsMobile();
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setNavOpen(false), [pathname]);

  return (
    <header className="topbar">
      <div className="wrap">
        <button
          className="brandmark"
          onClick={() => navigate('/')}
          aria-label="Revnox home"
        >
          <span className="dot" />
          REVNOX
        </button>

        {!isMobile && (
          <nav className="topnav">
            {navLinks.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link${isActive(pathname, n.to) ? ' active' : ''}`}
              >
                {n.label}
              </Link>
            ))}
            <SettingsPanel />
            <ThemeToggle />
          </nav>
        )}

        {isMobile && (
          <div className="header-right">
            <ThemeToggle className="icon-btn lg" />
            <button
              className="menu-btn"
              aria-label="Menu"
              aria-expanded={navOpen}
              onClick={() => setNavOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        )}

        {isMobile && navOpen && (
          <nav className="mobile-nav">
            {navLinks.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link${isActive(pathname, n.to) ? ' active' : ''}`}
              >
                {n.label}
              </Link>
            ))}
            <div style={{ padding: '6px 4px 2px' }}>
              <SettingsPanel anchorClass="dock-anchored" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function DockNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <div className="dock-brand-row">
        <button className="brandmark" onClick={() => navigate('/')} aria-label="Revnox home">
          <span className="dot" />
          REVNOX
        </button>
      </div>
      <div className="dock-nav">
        {navLinks.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className={`nav-link${isActive(pathname, n.to) ? ' active' : ''}`}
          >
            {n.label}
          </Link>
        ))}
        <SettingsPanel anchorClass="dock-anchored" />
        <ThemeToggle />
      </div>
    </>
  );
}

export default function Nav() {
  const { navStyle } = useSiteSettings();
  return navStyle === 'dock' ? <DockNav /> : <TopPillsNav />;
}

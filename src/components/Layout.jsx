import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div>
      <Nav />
      <Outlet />
      <footer>
        <div className="bar" />
        <div>REVNOX © 2026 · KNOW YOUR BIKE · BUILT IN THE GARAGE</div>
      </footer>
    </div>
  );
}

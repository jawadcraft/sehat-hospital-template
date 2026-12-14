import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { RouteAnnouncer, ScrollToTop } from '../common/RouteUtils';

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className={isHome ? 'site-main site-main--home' : 'site-main site-main--offset'}
      >
        <div key={location.pathname} className="route-view">
          <Suspense fallback={<LoadingSkeleton />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
      <RouteAnnouncer />
    </div>
  );
}

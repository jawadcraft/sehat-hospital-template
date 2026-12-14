import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, CircleUser, Menu, Search, Siren } from 'lucide-react';
import { navLinks } from '../../data/site';
import { useScrolled } from '../../hooks/useMediaQuery';
import { useAuthStore } from '../../store/authStore';
import { Logo } from './Logo';
import { MegaMenu } from './MegaMenu';
import { SearchDialog } from './SearchDialog';
import { MobileNavigation } from './MobileNavigation';
import { TopBar } from './TopBar';

export function Header() {
  const location = useLocation();
  const scrolled = useScrolled(18);
  const hasSession = useAuthStore((state) => Boolean(state.session));
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isHome = location.pathname === '/';
  const overlay = isHome && !scrolled;

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMega = (key: string) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && openMenu) {
        const trigger = triggerRefs.current[openMenu];
        setOpenMenu(null);
        trigger?.focus();
      }
    };
    const handlePointer = (event: PointerEvent) => {
      if (!headerRef.current) return;
      if (!headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handlePointer);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointer);
      clearCloseTimer();
    };
  }, [openMenu]);

  return (
    <>
      <div
        ref={headerRef}
        className={`masthead${overlay ? ' masthead--overlay' : ''}${scrolled ? ' is-scrolled' : ''}`}
      >
        <TopBar hidden={scrolled} />
        <header className="site-header">
          <div className="container site-header__inner">
            <Logo tone={overlay ? 'light' : 'dark'} />
            <nav className="primary-nav" aria-label="Primary">
              <ul className="primary-nav__list">
                {navLinks.map((link) => {
                  const hasMega = Boolean(link.mega);
                  const active =
                    link.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(link.to.split('?')[0]);
                  return (
                    <li
                      key={link.to}
                      className={`primary-nav__item${hasMega ? ' has-mega' : ''}`}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse' && hasMega && link.mega) {
                          openMega(link.mega);
                        }
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === 'mouse' && hasMega) scheduleClose();
                      }}
                    >
                      <div className="primary-nav__link-row">
                        <NavLink
                          to={link.to}
                          className={`primary-nav__link${active ? ' is-active' : ''}`}
                          aria-current={active ? 'page' : undefined}
                        >
                          {link.label}
                        </NavLink>
                        {hasMega ? (
                          <button
                            type="button"
                            className={`primary-nav__chevron${openMenu === link.mega ? ' is-open' : ''}`}
                            aria-label={`${openMenu === link.mega ? 'Close' : 'Open'} ${link.label} menu`}
                            aria-expanded={openMenu === link.mega}
                            aria-controls={`mega-${link.mega}`}
                            ref={(node) => {
                              if (link.mega) triggerRefs.current[link.mega] = node;
                            }}
                            onClick={() => {
                              if (!link.mega) return;
                              if (openMenu === link.mega) setOpenMenu(null);
                              else openMega(link.mega);
                            }}
                          >
                            <ChevronDown size={12} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                      {hasMega ? (
                        openMenu === link.mega ? (
                          <div
                            id={`mega-${link.mega}`}
                            className="mega-menu-wrap"
                            onPointerEnter={() => clearCloseTimer()}
                            onPointerLeave={() => scheduleClose()}
                          >
                            <div className="container">
                              <MegaMenu menu={link.mega ?? ''} onNavigate={() => setOpenMenu(null)} />
                            </div>
                          </div>
                        ) : null
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="header-actions">
              <button
                type="button"
                className="header-action header-action--icon"
                onClick={() => setSearchOpen(true)}
                aria-label="Search the website"
              >
                <Search size={18} aria-hidden="true" />
              </button>
              <Link
                to="/emergency"
                className="header-action header-action--emergency"
                aria-label="Emergency information"
              >
                <Siren size={18} aria-hidden="true" />
              </Link>
              <Link
                to={hasSession ? '/my-account' : '/login'}
                className="header-action header-action--account"
                aria-label={hasSession ? 'My account' : 'Patient portal'}
              >
                <CircleUser size={17} aria-hidden="true" />
                <span>{hasSession ? 'My account' : 'Patient portal'}</span>
              </Link>
              <Link to="/appointment" className="btn btn--lime header-book">
                Book appointment
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="header-menu-button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                <Menu size={21} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>
        {openMenu ? <div className="masthead__scrim" aria-hidden="true" /> : null}
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

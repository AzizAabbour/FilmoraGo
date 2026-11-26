import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import {
  HamburgerMenuIcon,
  Cross2Icon,
  HeartIcon,
  BackpackIcon,
  VideoIcon,
} from '@radix-ui/react-icons';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/catalog', label: 'Catalog' },
  { to: '/videos', label: 'Video Library' },
  { to: '/about', label: 'About Us' },
];

export function Navbar() {
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="rf-navbar">
      <div className="container rf-navbar-inner">
        <Link to="/" className="rf-logo">
          <span className="rf-logo-icon">
            <VideoIcon width={22} height={22} />
          </span>
          <div className="rf-logo-text">
            <span className="rf-logo-title">RETROFLIX</span>
            <span className="rf-logo-sub">Est. 1927 • Classic Archive</span>
          </div>
        </Link>

        <nav className="rf-nav-desktop" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `rf-nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="rf-nav-actions">
          <Link to="/favorites" className="rf-icon-link" aria-label="Favorites">
            <HeartIcon width={20} height={20} />
            {favoritesCount > 0 && <span className="rf-badge">{favoritesCount}</span>}
          </Link>

          <Link to="/cart" className="rf-icon-link" aria-label="Shopping Cart">
            <BackpackIcon width={20} height={20} />
            {cartCount > 0 && <span className="rf-badge">{cartCount}</span>}
          </Link>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button className="rf-mobile-trigger" aria-label="Open menu">
                <HamburgerMenuIcon width={22} height={22} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="rf-mobile-overlay" />
              <Dialog.Content className="rf-mobile-drawer">
                <div className="rf-mobile-header">
                  <span className="rf-logo-title">RETROFLIX</span>
                  <Dialog.Close asChild>
                    <button className="rf-mobile-close" aria-label="Close menu">
                      <Cross2Icon width={20} height={20} />
                    </button>
                  </Dialog.Close>
                </div>
                <nav className="rf-mobile-links">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) => `rf-mobile-link ${isActive ? 'active' : ''}`}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/favorites"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => `rf-mobile-link ${isActive ? 'active' : ''}`}
                  >
                    Favorites ({favoritesCount})
                  </NavLink>
                  <NavLink
                    to="/cart"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => `rf-mobile-link ${isActive ? 'active' : ''}`}
                  >
                    Shopping Cart ({cartCount})
                  </NavLink>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

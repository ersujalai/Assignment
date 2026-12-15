import { useEffect, useState } from 'react';
import { Coffee, History, Menu, X } from 'lucide-react';
import CartButton from './CartButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Shop', href: '#product-showcase' },
  { label: 'Our Coffee', href: '#our-coffee' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({
  cartCount,
  orderCount = 0,
  onOpenCart,
  onOpenHistory,
  onSelectHome,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onScroll = () => {
      setIsSticky(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (href === '#home' && typeof onSelectHome === 'function') {
      onSelectHome();
    }
  };

  return (
    <header className={`site-header ${isSticky ? 'is-sticky' : ''}`}>
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-logo"
          aria-label="Daily Brew Home"
          onClick={() => handleNavClick('#home')}
        >
          <span className="brand-mark" aria-hidden="true">
            <Coffee size={20} strokeWidth={2.2} />
          </span>
          <span className="brand-text">
            <span className="brand-name">Daily Brew</span>
            <span className="brand-sub">Small-Batch Cold Brew</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="history-nav-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenHistory?.();
            }}
            aria-label={`Order History (${orderCount} ${orderCount === 1 ? 'order' : 'orders'})`}
          >
            <History size={18} strokeWidth={2} aria-hidden="true" />
            <span className="history-btn-label">History</span>
            {orderCount > 0 && (
              <span className="history-badge" aria-hidden="true">
                {orderCount > 99 ? '99+' : orderCount}
              </span>
            )}
          </button>

          <CartButton itemCount={cartCount} onClick={onOpenCart} />

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="mobile-nav-link mobile-history-link"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenHistory?.();
              }}
            >
              Order History &amp; Delivery ({orderCount})
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

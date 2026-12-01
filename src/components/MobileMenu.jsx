import AppLink from './AppLink';

export default function MobileMenu({ open, onClose, isHome }) {
  return (
    <div className="mobile-menu-overlay" id="mobile-menu-overlay" onClick={(e) => {
      if (e.target.id === 'mobile-menu-overlay') onClose();
    }}>
      <div className="mobile-menu">
        <button
          className="mobile-menu-close"
          id="mobile-menu-close"
          aria-label="Close menu"
          type="button"
          onClick={onClose}
        >
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3 1.42 1.42z"
            />
          </svg>
        </button>
        <AppLink href={isHome ? '#top' : '/'} className="mobile-nav-link" onClick={onClose}>
          Home
        </AppLink>
        <AppLink href={isHome ? '#services' : '/#services'} className="mobile-nav-link" onClick={onClose}>
          Services
        </AppLink>
        <AppLink href={isHome ? '#products' : '/#products'} className="mobile-nav-link" onClick={onClose}>
          Products
        </AppLink>
        <AppLink href={isHome ? '#industries' : '/#industries'} className="mobile-nav-link" onClick={onClose}>
          Industries
        </AppLink>
        <AppLink href="/case-studies" className="mobile-nav-link" onClick={onClose}>
          Case Studies
        </AppLink>
        <AppLink href={isHome ? '#contact' : '/#contact'} className="mobile-nav-link" onClick={onClose}>
          Contact Us
        </AppLink>
        <AppLink href={isHome ? '#contact' : '/#contact'} className="btn btn-primary btn-block" onClick={onClose}>
          Book a Consultation
        </AppLink>
      </div>
    </div>
  );
}

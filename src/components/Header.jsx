import { useLocation } from 'react-router-dom';
import AppLink from './AppLink';

export default function Header({ solid = false, menuOpen, onOpenMenu }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header id="header" className={`header${solid || !isHome ? ' header--solid' : ''}`}>
      <nav className="nav">
        <AppLink href="/" className="nav-brand-link" aria-label="Go to homepage">
          <img src="/attached_assets/logiclayer-logo.png" alt="LogicLayer" className="brand-logo" />
        </AppLink>

        <div className="nav-menu" id="nav-menu">
          <AppLink href={isHome ? '#top' : '/'} className={`nav-link${isHome ? ' is-active' : ''}`}>
            Home
          </AppLink>
          <div className="nav-item">
            <AppLink href={isHome ? '#services' : '/#services'} className="nav-link">
              Services <span className="nav-caret" aria-hidden="true" />
            </AppLink>
            <div className="nav-dropdown">
              <AppLink href="/odoo-modules#modules">ERP Software Solutions</AppLink>
              <AppLink href="/odoo-modules#modules">Odoo Implementation</AppLink>
              <AppLink href="/services/ai">AI-Integrated Software</AppLink>
              <AppLink href="/services/custom">Custom Software Development</AppLink>
              <AppLink href="/services/design">System Analysis &amp; UI/UX</AppLink>
              <AppLink href="/services/mvp">MVP &amp; Application Development</AppLink>
            </div>
          </div>
          <div className="nav-item">
            <AppLink href={isHome ? '#products' : '/#products'} className="nav-link">
              Products <span className="nav-caret" aria-hidden="true" />
            </AppLink>
            <div className="nav-dropdown">
              <AppLink href="/odoo-modules#modules">Odoo &amp; Dashboard Suite</AppLink>
              <AppLink href="/odoo-modules/uae-distribution">UAE Distribution</AppLink>
              <AppLink href="/products/school-360">School 360</AppLink>
              <AppLink href="/products/fleetpulse">FleetPulse</AppLink>
              <AppLink href="/case-studies#training-suite">Corporate Training Suite</AppLink>
              <AppLink href="/case-studies#workflow-manager">Team Workflow Manager</AppLink>
              <AppLink href="/case-studies#full-stack-commerce">Full-Stack Commerce</AppLink>
              <AppLink href="/case-studies#patient-management">Patient Management</AppLink>
              <AppLink href="/case-studies#auto-deploy">Auto-Deploy Platform</AppLink>
              {isHome ? <AppLink href="/services/odoo">Attendance &amp; Time</AppLink> : null}
            </div>
          </div>
          <AppLink href={isHome ? '#about' : '/#about'} className="nav-link">
            About
          </AppLink>
          <AppLink
            href="/case-studies"
            className={`nav-link${pathname.startsWith('/case-studies') ? ' is-active' : ''}`}
          >
            Case Studies
          </AppLink>
          <AppLink href={isHome ? '#contact' : '/#contact'} className="nav-link">
            Contact Us
          </AppLink>
        </div>

        <div className="nav-actions">
          <AppLink href={isHome ? '#contact' : '/#contact'} className="btn btn-nav">
            Our Solution
          </AppLink>
          <button
            className="mobile-menu-toggle"
            id="mobile-menu-toggle"
            aria-label="Open menu"
            type="button"
            onClick={() => onOpenMenu(true)}
            aria-expanded={menuOpen}
          >
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}

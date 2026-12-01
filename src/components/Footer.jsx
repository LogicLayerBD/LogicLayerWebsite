import AppLink from './AppLink';

export default function Footer({ isHome }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <img
                src="/attached_assets/logiclayer-logo.png"
                alt="LogicLayer"
                className="brand-logo brand-logo--footer"
              />
            </div>
            <p className="footer-description">
              ERP, Odoo, AI, and custom software — delivered end to end by a dedicated engineering team.
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li>
                <AppLink href="/odoo-modules#modules">ERP Software Solutions</AppLink>
              </li>
              <li>
                <AppLink href="/odoo-modules#modules">Odoo Implementation</AppLink>
              </li>
              <li>
                <AppLink href="/services/ai">AI-Integrated Software</AppLink>
              </li>
              <li>
                <AppLink href="/services/custom">Custom Software Development</AppLink>
              </li>
              <li>
                <AppLink href="/services/design">System Analysis &amp; UI/UX</AppLink>
              </li>
              <li>
                <AppLink href="/services/mvp">MVP &amp; Application Development</AppLink>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li>
                <AppLink href={isHome ? '#about' : '/#about'}>About Us</AppLink>
              </li>
              <li>
                <AppLink href={isHome ? '#team' : '/#team'}>Our Team</AppLink>
              </li>
              <li>
                <AppLink href={isHome ? '#how-we-work' : '/#how-we-work'}>How We Work</AppLink>
              </li>
              <li>
                <AppLink href={isHome ? '#faq' : '/#faq'}>FAQ</AppLink>
              </li>
              <li>
                <AppLink href={isHome ? '#contact' : '/#contact'}>Contact</AppLink>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Resources</h4>
            <ul className="footer-links">
              <li>
                <AppLink href="/case-studies">Case Studies</AppLink>
              </li>
              <li>
                <AppLink href="/odoo-modules#modules">Odoo Modules</AppLink>
              </li>
              <li>
                <AppLink href="/documentation">Documentation</AppLink>
              </li>
              <li>
                <AppLink href="/privacy-policy">Privacy Policy</AppLink>
              </li>
              <li>
                <AppLink href="/terms-of-service">Terms of Service</AppLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">&copy; 2026 LogicLayer. All rights reserved.</p>
          <div className="footer-legal">
            <AppLink href="/privacy-policy">Privacy</AppLink>
            <AppLink href="/terms-of-service">Terms</AppLink>
            <AppLink href="/privacy-policy#cookies">Cookies</AppLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

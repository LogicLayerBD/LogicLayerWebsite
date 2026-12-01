import { Link } from 'react-router-dom';

export default function OdooModulesPage() {
  return (
    <>
  <main className="page-main">
      <section className="case-studies-hero odoo-modules-hero reveal">
          <div className="container">
              <nav className="module-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/#services">Services</Link>
                  <span aria-hidden="true">/</span>
                  <span>Odoo Modules</span>
              </nav>
              <div className="section-header">
                  <span className="section-label">ERP CUSTOMIZATION</span>
                  <h1 className="section-title case-studies-title">
                      Odoo <span className="title-accent">Modules</span>
                  </h1>
                  <p className="section-description case-studies-subtitle">
                      Custom Odoo extensions built by LogicLayer. Select a module to view its user guide.
                  </p>
                  <div className="case-studies-cta">
                      <Link to="/#contact" className="btn btn-primary btn-lg">Request a Custom Module</Link>
                  </div>
              </div>
          </div>
      </section>

      <section id="modules" className="case-studies odoo-modules">
          <div className="container">
              <div className="case-studies-grid">
                  <Link className="case-study-card module-card" to="/odoo-modules/logic-dashboard-suite">
                      <img className="module-card-shot" src="/attached_assets/photos/mosaic-dashboard.jpg" alt="Analytics dashboard on a laptop" loading="lazy" decoding="async" />
                      <div className="case-study-card-meta">
                          <span className="case-study-tag">DASHBOARD</span>
                          <h2 className="case-study-card-title">Logic Dashboard Suite</h2>
                          <p className="case-study-card-desc">Role-based Odoo 19 dashboards with Role Flag Watch, 29 industry templates, and 500+ KPI tiles &mdash; ready in seconds via Launch Wizard.</p>
                      </div>
                      <span className="case-study-card-link">View user guide <i className="fas fa-arrow-right"></i></span>
                  </Link>
                  <Link className="case-study-card module-card" to="/odoo-modules/uae-distribution">
                      <img className="module-card-shot" src="/attached_assets/photos/mosaic-uae-distribution.jpg" alt="Warehouse aisle for UAE wholesale distribution" loading="lazy" decoding="async" />
                      <div className="case-study-card-meta">
                          <span className="case-study-tag">ODOO &middot; DMS</span>
                          <h2 className="case-study-card-title">UAE Distribution</h2>
                          <p className="case-study-card-desc">UAE wholesale in Odoo &mdash; company to distributor, distributor to shop. Salespeople invoice shops; managers keep accounting, credit, and payments.</p>
                      </div>
                      <span className="case-study-card-link">View module guide <i className="fas fa-arrow-right"></i></span>
                  </Link>
              </div>

              <div className="modules-coming-soon">
                  <div className="modules-coming-soon-icon"><i className="fas fa-puzzle-piece"></i></div>
                  <div>
                      <h3>More modules on the way</h3>
                      <p>We are building additional Odoo modules for reporting, automation, and industry-specific workflows. Check back soon or <Link to="/#contact">contact us</Link> to discuss your needs.</p>
                  </div>
              </div>
          </div>
      </section>
  </main>
    </>
  );
}

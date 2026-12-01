import { Link } from 'react-router-dom';

export default function UaeDistributionPage() {
  return (
    <>
  <main className="page-main">
      <section className="module-guide-hero">
          <div className="container">
              <nav className="module-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/#services">Services</Link>
                  <span aria-hidden="true">/</span>
                  <Link to="/odoo-modules#modules">Odoo Modules</Link>
                  <span aria-hidden="true">/</span>
                  <span>UAE Distribution</span>
              </nav>
  
              <header className="module-guide-header">
                  <span className="case-study-tag">ODOO &middot; UAE DMS</span>
                  <h1 className="section-title module-guide-title">UAE Distribution</h1>
                  <p className="module-guide-lead">
                      UAE wholesale distribution in Odoo. The company sells bulk stock to a distributor (primary). The salesperson then sells from that distributor’s stock to a shop (secondary). The shop sale is the salesperson’s invoice. Accounting invoices and payments stay manager-only.
                  </p>
                  <div className="module-guide-meta">
                      <span><i className="fas fa-cube"></i> Odoo module</span>
                      <span><i className="fas fa-store"></i> Distributor &amp; shop</span>
                      <span><i className="fas fa-id-card"></i> TRN, emirate, trade licence</span>
                  </div>
              </header>
          </div>
      </section>
  
      <section className="module-guide-content">
          <div className="container">
              <div className="module-guide-layout">
                  <aside className="module-guide-nav">
                      <h2>On this page</h2>
                      <ul>
                          <li><a href="#introduction">Introduction</a></li>
                          <li><a href="#roles">Who uses it</a></li>
                          <li><a href="#modules">What it covers</a></li>
                          <li><a href="#screenshot">Product view</a></li>
                          <li><a href="#daily">Typical daily paths</a></li>
                          <li><a href="#release">First release</a></li>
                          <li><a href="#trial">Request a walkthrough</a></li>
                      </ul>
                  </aside>
  
                  <article className="content-body module-guide-body">
                      <section id="introduction">
                          <h2>Introduction</h2>
                          <p className="guide-lead">
                              <strong>UAE Distribution (DMS)</strong> is LogicLayer’s Odoo module for two-step wholesale: company &rarr; distributor, then distributor &rarr; shop. Partners carry UAE fields &mdash; TRN, emirate, and trade licence.
                          </p>
                          <p>
                              Salespeople work the shop day on a field invoice. Managers approve stock out, run Odoo Accounting, and hold credit. The shop cannot take stock from the wrong warehouse: every shop has a parent distributor.
                          </p>
                          <div className="guide-stats">
                              <div className="guide-stat"><strong>Primary</strong><span>Company &rarr; distributor</span></div>
                              <div className="guide-stat"><strong>Secondary</strong><span>Distributor &rarr; shop</span></div>
                              <div className="guide-stat"><strong>Field invoice</strong><span>Salesperson PDF</span></div>
                              <div className="guide-stat"><strong>Accounting</strong><span>Manager only</span></div>
                          </div>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Who is this for?</h4>
                                  <p>UAE wholesalers who sell through distributors into retail shops and need stock, credit, and invoices split between the field team and the office.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>What you can do</h4>
                                  <p>Set up distributor and shop hierarchy, approve bulk transfers, sell from distributor stock, print the field invoice, and keep accounting and credit with the manager.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="roles">
                          <h2>Who uses it</h2>
                          <table className="guide-table">
                              <tr><th>Role</th><th>What they open</th></tr>
                              <tr><td><strong>Manager</strong></td><td>Approve primary sales (posts stock in), credit on the partner’s DMS / UAE tab, Odoo Accounting invoices and payments, reports</td></tr>
                              <tr><td><strong>Salesperson</strong></td><td>Daily secondary sales, confirm to post stock out of the distributor, print the Secondary Sale PDF as the field invoice</td></tr>
                              <tr><td><strong>Either role</strong></td><td>Draft a company &rarr; distributor order; only the manager can Approve</td></tr>
                          </table>
                      </section>
  
                      <section id="modules">
                          <h2>What it covers</h2>
                          <p>Built from the UAE Distribution product map &mdash; the flow a wholesale team uses every day.</p>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Distributor &amp; shop hierarchy</h4>
                                  <p>Distributors and retail outlets. Every shop must have a parent distributor so stock is taken from the right warehouse. Partners store TRN, emirate, and trade licence.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Two-step sales</h4>
                                  <p>Primary: bulk company &rarr; distributor; approval posts stock in. Secondary: salesperson sells distributor stock to a shop; confirm posts stock out. Print the Secondary Sale PDF as the field invoice.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Field invoice vs accounting</h4>
                                  <p>The salesperson’s invoice is the secondary-sale PDF. Managers invoice the distributor from the approved primary order and register payments in Odoo Invoicing. Salespeople do not use Odoo Accounting.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Stock cards &amp; history</h4>
                                  <p>Quantity in, quantity out, and on-hand by distributor and product &mdash; the number that blocks a shop sale if it is zero. Movement history covers primary in, secondary out, opening balance, and manager adjustment.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Opening stock &amp; credit</h4>
                                  <p>Manager posts opening balances for stock that existed before Odoo, and can correct quantities. Credit limit, outstanding, and availability sit on the partner’s DMS / UAE tab &mdash; salespeople do not see this block.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Reports &amp; training load</h4>
                                  <p>Company vs shop sales (primary vs secondary) and days of stock cover. A demo loader can seed a training database with manager and salesperson roles.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="screenshot">
                          <h2>Product view</h2>
                          <p className="guide-caption">UAE Distribution (DMS) &mdash; Odoo wholesale from distributor hierarchy through manager accounting.</p>
                          <img className="guide-shot" src="/attached_assets/photos/uae-distribution.jpg" alt="UAE Distribution Odoo DMS modules overview" />
                      </section>
  
                      <section id="daily">
                          <h2>Typical daily paths</h2>
                          <ul>
                              <li><strong>Office:</strong> draft or approve a company &rarr; distributor order so stock lands at the distributor.</li>
                              <li><strong>Salesperson:</strong> secondary sale to a shop &rarr; confirm &rarr; print the field invoice PDF.</li>
                              <li><strong>If stock is zero:</strong> the shop sale is blocked until the distributor has on-hand on that product.</li>
                              <li><strong>Manager:</strong> create the customer invoice from the approved primary order and register payment in Invoicing.</li>
                              <li><strong>Credit:</strong> check limit and outstanding on the partner’s DMS / UAE tab before releasing more stock.</li>
                          </ul>
                      </section>
  
                      <details className="guide-collapse" id="release">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">What is in this first release</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                              <p>Accounting invoices and payments stay with the manager. The salesperson’s customer-facing document is the secondary-sale PDF, not an Odoo Accounting invoice.</p>
                              <p>SFA features (visits, routes/beats, targets, schemes, collections, returns, van stock, claims, and transfers) exist in the module code but menus are hidden for now.</p>
                          </div>
                      </details>
  
                      <section id="trial">
                          <div className="guide-support-banner">
                              <h2>Request a walkthrough</h2>
                              <p>UAE Distribution runs as an Odoo module. Share whether you already use Odoo Sales and Accounting, and how many distributors and shops you run &mdash; we will recommend a walkthrough.</p>
                              <p style={{ margin: '16px 0 0' }}>
                                  <strong>Publisher:</strong> LogicLayer<br />
                                  <strong>Website:</strong> <a href="https://logiclayerhq.com">https://logiclayerhq.com</a><br />
                                  <strong>Email:</strong> <a href="mailto:contact@logiclayerhq.com">contact@logiclayerhq.com</a>
                              </p>
                          </div>
                          <div className="module-guide-actions">
                              <Link to="/odoo-modules#modules" className="btn btn-outline">Back to modules</Link>
                              <Link to="/#contact" className="btn btn-primary">Request a walkthrough</Link>
                          </div>
                          <p style={{ marginTop: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              UAE Distribution (DMS) &middot; Odoo module &middot; Wholesale
                          </p>
                      </section>
                  </article>
              </div>
          </div>
      </section>
  </main>
    </>
  );
}

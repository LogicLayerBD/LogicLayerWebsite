import { Link } from 'react-router-dom';

export default function FleetPulsePage() {
  return (
    <>
  <main className="page-main">
      <section className="module-guide-hero">
          <div className="container">
              <nav className="module-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/#products">Products</Link>
                  <span aria-hidden="true">/</span>
                  <span>FleetPulse</span>
              </nav>
  
              <header className="module-guide-header">
                  <span className="case-study-tag">STANDALONE &middot; FLEET MVP</span>
                  <h1 className="section-title module-guide-title">FleetPulse</h1>
                  <p className="module-guide-lead">
                      A standalone multi-company vehicle management platform. Managers run operations on the web; drivers use a portal and a mobile app. GPS and sensor data come from third-party telematics &mdash; the product does not own physical hardware.
                  </p>
                  <div className="module-guide-meta">
                      <span><i className="fas fa-cube"></i> Standalone app</span>
                      <span><i className="fas fa-truck"></i> Multi-company fleet</span>
                      <span><i className="fas fa-globe"></i> Hosted trial coming soon</span>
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
                          <li><a href="#driver">Driver portal &amp; app</a></li>
                          <li><a href="#release">First release</a></li>
                          <li><a href="#trial">Request a trial</a></li>
                      </ul>
                  </aside>
  
                  <article className="content-body module-guide-body">
                      <section id="introduction">
                          <h2>Introduction</h2>
                          <p className="guide-lead">
                              <strong>FleetPulse</strong> is LogicLayer’s own fleet platform &mdash; not an Odoo module. Each company owns its vehicles, drivers, and bookings. One place for the live map, trips, maintenance, alerts, and driver jobs.
                          </p>
                          <p>
                              Telematics connect through Traccar, Geotab, Samsara, or a generic webhook. The current build is an <strong>MVP</strong>. A hosted trial on VPS is planned next.
                          </p>
                          <div className="guide-stats">
                              <div className="guide-stat"><strong>Multi-company</strong><span>Isolated fleets</span></div>
                              <div className="guide-stat"><strong>Live map</strong><span>Latest GPS per vehicle</span></div>
                              <div className="guide-stat"><strong>Telematics</strong><span>Vendor-neutral ingest</span></div>
                              <div className="guide-stat"><strong>MVP</strong><span>Web + driver app</span></div>
                          </div>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Who is this for?</h4>
                                  <p>Operators who run vehicles across one or more companies and need bookings, maintenance, and driver jobs in one system &mdash; without owning GPS hardware.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>What you can do</h4>
                                  <p>Register the fleet, see where vehicles are, assign trips, approve staff requests, schedule service, and push jobs to the driver portal and mobile app.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="roles">
                          <h2>Who uses it</h2>
                          <table className="guide-table">
                              <tr><th>Role</th><th>What they open</th></tr>
                              <tr><td><strong>Fleet manager</strong></td><td>Web app: companies, vehicles, live map, bookings, maintenance, alerts, analytics</td></tr>
                              <tr><td><strong>Admin</strong></td><td>Employee vehicle requests, leave queue, telematics connections, email/SMS settings</td></tr>
                              <tr><td><strong>Staff</strong></td><td>Request a vehicle; an admin reviews and approves instead of chat or paper</td></tr>
                              <tr><td><strong>Driver</strong></td><td>Portal and Expo mobile app: today’s jobs, start/complete trip, fuel, maintenance, leave, alerts</td></tr>
                          </table>
                      </section>
  
                      <section id="modules">
                          <h2>What it covers</h2>
                          <p>Built from the FleetPulse product map &mdash; the modules a fleet team uses every day.</p>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Company &amp; fleet setup</h4>
                                  <p>Register a company, add vehicles, keep a fleet list. Tyre pressure can be entered by hand when a sensor is not fitted.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Live fleet map</h4>
                                  <p>Shows the latest GPS point for each vehicle so the manager can see where the fleet is now.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Drivers &amp; bookings</h4>
                                  <p>Driver profiles with optional login. Create bookings, assign vehicle and driver, mark a delay, or reassign if the trip cannot run.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Requests &amp; leave</h4>
                                  <p>Staff request a vehicle for admin approval. Drivers submit leave so bookings are not assigned to someone who is off.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Maintenance &amp; telematics</h4>
                                  <p>Upcoming service plus history per vehicle. Connect Traccar, Geotab, or Samsara, or ingest any vendor through a webhook.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Alerts &amp; analytics</h4>
                                  <p>Inbox for tyre, fuel, maintenance, and stale-tracking warnings. Heatmap, route replay, and driver performance rankings. Email the team and SMS drivers when notifications are on.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="screenshot">
                          <h2>Product view</h2>
                          <p className="guide-caption">FleetPulse MVP &mdash; standalone vehicle management, from fleet setup through the driver app.</p>
                          <img className="guide-shot" src="/attached_assets/photos/fleetpulse.jpg" alt="FleetPulse vehicle management modules overview" />
                      </section>
  
                      <section id="daily">
                          <h2>Typical daily paths</h2>
                          <ul>
                              <li><strong>Dispatcher:</strong> Live map &rarr; Bookings &rarr; assign vehicle and driver.</li>
                              <li><strong>If a trip slips:</strong> mark a delay or reassign so the schedule stays honest.</li>
                              <li><strong>Workshop:</strong> Maintenance &rarr; upcoming service and history on each vehicle.</li>
                              <li><strong>Office:</strong> approve employee vehicle requests; check the leave queue before assigning jobs.</li>
                              <li><strong>Driver:</strong> open today’s jobs on the portal or mobile app, start and complete the trip.</li>
                          </ul>
                      </section>
  
                      <section id="driver">
                          <h2>Driver portal &amp; mobile app</h2>
                          <p>
                              Drivers do not need the full manager dashboard. They get today’s jobs, start and complete trip, fuel, maintenance, leave, and alerts &mdash; on the web and on the Expo mobile app. Optional login on the driver profile means the same person can use both.
                          </p>
                      </section>
  
                      <details className="guide-collapse" id="release">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">What is in this first release</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                              <p>FleetPulse is a software layer on top of existing GPS and sensor vendors. It does not sell or install trackers. If a tyre sensor is not fitted, pressure can still be entered by hand.</p>
                              <p>Email and SMS (Twilio) send high-severity alerts when those notifications are switched on. Telematics can be a named vendor or a generic webhook with device mapping.</p>
                          </div>
                      </details>
  
                      <section id="trial">
                          <div className="guide-support-banner">
                              <h2>Hosted trial coming soon</h2>
                              <p>FleetPulse will be available as a trial on our VPS. Share fleet size and whether you already use Traccar, Geotab, or Samsara &mdash; we will recommend a walkthrough.</p>
                              <p style={{ margin: '16px 0 0' }}>
                                  <strong>Publisher:</strong> LogicLayer<br />
                                  <strong>Website:</strong> <a href="https://logiclayerhq.com">https://logiclayerhq.com</a><br />
                                  <strong>Email:</strong> <a href="mailto:contact@logiclayerhq.com">contact@logiclayerhq.com</a>
                              </p>
                          </div>
                          <div className="module-guide-actions">
                              <Link to="/#products" className="btn btn-outline">Back to products</Link>
                              <Link to="/#contact" className="btn btn-primary">Request a trial</Link>
                          </div>
                          <p style={{ marginTop: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              FleetPulse &middot; Standalone vehicle management &middot; MVP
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

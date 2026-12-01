import { Link } from 'react-router-dom';

export default function School360Page() {
  return (
    <>
  <main className="page-main">
      <section className="module-guide-hero">
          <div className="container">
              <nav className="module-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/#products">Products</Link>
                  <span aria-hidden="true">/</span>
                  <span>School 360</span>
              </nav>
  
              <header className="module-guide-header">
                  <span className="case-study-tag">STANDALONE &middot; K&ndash;12 MVP</span>
                  <h1 className="section-title module-guide-title">School 360</h1>
                  <p className="module-guide-lead">
                      A standalone school-management platform for international K&ndash;12 campuses. Staff run the school day to day; parents and students log in to see attendance, fees, and published results.
                  </p>
                  <div className="module-guide-meta">
                      <span><i className="fas fa-cube"></i> Standalone app</span>
                      <span><i className="fas fa-graduation-cap"></i> K&ndash;12 operations</span>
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
                          <li><a href="#portal">Parent &amp; student portal</a></li>
                          <li><a href="#release">First release</a></li>
                          <li><a href="#trial">Request a trial</a></li>
                      </ul>
                  </aside>
  
                  <article className="content-body module-guide-body">
                      <section id="introduction">
                          <h2>Introduction</h2>
                          <p className="guide-lead">
                              <strong>School 360</strong> is LogicLayer’s own school platform &mdash; not an Odoo module. It is a complete web app for admissions, classes, attendance, exams, fees, notices, and reporting, with separate menus for each role.
                          </p>
                          <p>
                              The current build is an <strong>MVP</strong> aimed at English-first international campuses, with UAE-ready fields (currency, VAT, Emirates ID, regulator-ready school profile). A hosted trial on VPS is planned next.
                          </p>
                          <div className="guide-stats">
                              <div className="guide-stat"><strong>5</strong><span>User roles</span></div>
                              <div className="guide-stat"><strong>Standalone</strong><span>Own login and database</span></div>
                              <div className="guide-stat"><strong>MVP</strong><span>Ready for a hosted trial</span></div>
                              <div className="guide-stat"><strong>K&ndash;12</strong><span>Campus operations</span></div>
                          </div>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Who is this for?</h4>
                                  <p>K&ndash;12 schools that want one system for staff work and parent communication &mdash; without installing it inside Odoo.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>What you can do</h4>
                                  <p>Enrol students, take a daily register, publish exam grades, collect fees with VAT, send notices, and let families see the same records on My portal.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="roles">
                          <h2>Who uses it</h2>
                          <p>Each role sees a different menu. Parents and students land on <strong>My portal</strong>; staff land on the dashboard.</p>
                          <table className="guide-table">
                              <tr><th>Role</th><th>What they open</th></tr>
                              <tr><td><strong>Admin / Principal</strong></td><td>Full school: users, profile, students, admissions, classes, fees, reports, notices</td></tr>
                              <tr><td><strong>Teacher</strong></td><td>Classes, attendance, exams, and their assigned groups</td></tr>
                              <tr><td><strong>Accountant</strong></td><td>Fee invoices, collections, and Excel reports</td></tr>
                              <tr><td><strong>Parent</strong></td><td>Each child’s attendance, fees, published results, and timetable</td></tr>
                              <tr><td><strong>Student</strong></td><td>Own timetable, attendance, fees, and published grades</td></tr>
                          </table>
                      </section>
  
                      <section id="modules">
                          <h2>What it covers</h2>
                          <p>Built from the School 360 user guide &mdash; the modules schools use every day.</p>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Dashboard</h4>
                                  <p>Enrolment, collected vs outstanding fees, pending admissions, and cards into daily work.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>School profile</h4>
                                  <p>Campus name, emirate, currency, VAT %, academic year, terms, year groups, and sections.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Students &amp; admissions</h4>
                                  <p>Student roll with IDs, walk-in enrolment, guardian logins, and a public apply form with accept / reject.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Classes &amp; attendance</h4>
                                  <p>Timetable, roster, teacher–subject assignments, and a daily register (present, absent, late, excused).</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Exams &amp; fees</h4>
                                  <p>Marks out of 100 with British-style grades, publish to families, invoices with VAT, and Excel exports.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>Notices &amp; reports</h4>
                                  <p>Announcements by audience, attendance / fee / results Excel files, and individual report-card PDFs.</p>
                              </div>
                          </div>
                      </section>
  
                      <section id="screenshot">
                          <h2>Product view</h2>
                          <p className="guide-caption">School 360 MVP &mdash; standalone school operations, from role-based access through reports.</p>
                          <img className="guide-shot" src="/attached_assets/photos/school-360.jpg" alt="School 360 MVP modules overview" />
                      </section>
  
                      <section id="daily">
                          <h2>Typical daily paths</h2>
                          <ul>
                              <li><strong>Morning (teacher):</strong> Classes &rarr; Attendance &rarr; save the register.</li>
                              <li><strong>Exam week:</strong> Exam control &rarr; enter marks &rarr; admin publishes results.</li>
                              <li><strong>Fees office:</strong> Accounts &rarr; unpaid invoices &rarr; collect &rarr; export Excel.</li>
                              <li><strong>Parent:</strong> My portal &rarr; check absence, remaining fees, and report cards.</li>
                              <li><strong>Admissions:</strong> Share the public apply form &rarr; review &rarr; accept into a section.</li>
                          </ul>
                      </section>
  
                      <section id="portal">
                          <h2>Parent &amp; student portal</h2>
                          <p>
                              Families do not see the staff dashboard. After sign-in they open <strong>My portal</strong>: attendance summary, fee invoices (with VAT), published exam grades plus PDF, and timetable when it is set. Students see the same for themselves. Teachers see My classes.
                          </p>
                      </section>
  
                      <details className="guide-collapse" id="release">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">What is in this first release</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                              <p>This MVP is English-first. Optional Arabic names are already stored so a language pack can be switched on later without re-enrolment.</p>
                              <p><strong>Not in this first release:</strong> library, school transport, hostel, HR/payroll, live card gateways, WhatsApp/SMS, Arabic UI toggle, or a native mobile app. Demo fee collection is on-screen only (no live payment gateway yet).</p>
                              <p>Reports are inspection-friendly files. They are not a certified KHDA / ADEK e-submission.</p>
                          </div>
                      </details>
  
                      <section id="trial">
                          <div className="guide-support-banner">
                              <h2>Hosted trial coming soon</h2>
                              <p>School 360 will be available as a trial on our VPS. Share your campus size and the modules you need &mdash; we will recommend a walkthrough.</p>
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
                              School 360 &middot; Standalone K&ndash;12 platform &middot; MVP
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

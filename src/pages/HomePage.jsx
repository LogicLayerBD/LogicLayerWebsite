import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
  <section className="hero" id="top">
      <div className="hero-background" aria-hidden="true"></div>
      <div className="container hero-inner">
          <div className="hero-copy reveal">
              <h1 className="hero-title">
                  ERP, Odoo &amp; <span className="text-gold">AI Software</span> &mdash; Built End to End
              </h1>
              <p className="hero-subtitle">
                  LogicLayer implements ERP and Odoo, integrates AI where it counts, and ships custom web and mobile products &mdash; one dedicated team from discovery through launch.
              </p>
              <div className="hero-actions">
                  <a href="#contact" className="btn btn-ghost btn-lg">Book a Consultation</a>
                  <a href="#services" className="btn btn-light btn-lg">Explore Our Solutions <span aria-hidden="true">&rarr;</span></a>
              </div>
          </div>
      </div>
      <div className="hero-chips" aria-label="Core services">
          <a href="#services" className="hero-chip is-active" data-service="web"><span>01</span> Web Development</a>
          <a href="#services" className="hero-chip" data-service="app"><span>02</span> App Development</a>
          <a href="#services" className="hero-chip" data-service="design"><span>03</span> UI/UX Design</a>
          <a href="#services" className="hero-chip" data-service="ai"><span>04</span> AI Integration</a>
          <a href="#services" className="hero-chip" data-service="cloud"><span>05</span> Cloud &amp; DevOps</a>
      </div>
  </section>

  <section className="trust-strip" aria-label="LogicLayer capabilities">
      <div className="container trust-strip-inner reveal">
          <p className="trust-strip-label">Enterprise-grade delivery</p>
          <div className="trust-badges">
              <span className="trust-badge">Odoo ERP</span>
              <span className="trust-badge">Python</span>
              <span className="trust-badge">React</span>
              <span className="trust-badge">Node.js</span>
              <span className="trust-badge">AWS / Azure</span>
              <span className="trust-badge">AI Integration</span>
          </div>
          <div className="trust-metrics">
              <span><strong>50+</strong>Projects delivered</span>
              <span><strong>Global</strong>Worldwide delivery</span>
              <span><strong>GMT+6</strong>Bangladesh HQ</span>
          </div>
      </div>
  </section>

  <section className="industries reveal" id="industries">
      <div className="container">
          <div className="section-intro reveal">
              <span className="eyebrow-pill">Who We Empower</span>
              <h2 className="section-title section-title--light">Solutions Engineered for Global Sectors</h2>
          </div>
          <div className="industry-grid">
              <article className="industry-card is-open reveal reveal-delay-1">
                  <img src="/attached_assets/photos/industry-retail.jpg" alt="Professional on a call in a retail and enterprise setting" decoding="async" />
                  <div className="industry-panel">
                      <h3>Enterprise &amp; Retail</h3>
                      <div className="industry-details">
                          <ul className="industry-tags">
                              <li><span>01</span> Retail</li>
                              <li><span>02</span> Trading</li>
                              <li><span>03</span> Distribution</li>
                              <li><span>04</span> E-commerce</li>
                          </ul>
                          <h4>Corporate Services:</h4>
                          <p>ERP, POS, CRM, AI-powered tools, and project systems designed to improve efficiency, reduce operational costs, and unify processes across global enterprises.</p>
                          <a href="#contact" className="industry-cta">
                              <span className="industry-cta-icon" aria-hidden="true">&#8594;</span>
                              Request Consultation
                          </a>
                      </div>
                  </div>
              </article>
              <article className="industry-card reveal reveal-delay-2" id="industry-education" style={{ backgroundImage: 'url(\'/attached_assets/photos/industry-education.jpg\')', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <img src="/attached_assets/photos/industry-education.jpg" alt="" width="800" height="560" decoding="async" />
                  <div className="industry-panel">
                      <h3>Education Sector</h3>
                      <div className="industry-details">
                          <ul className="industry-tags">
                              <li><span>01</span> Schools</li>
                              <li><span>02</span> Academies</li>
                              <li><span>03</span> Training</li>
                              <li><span>04</span> L&amp;D</li>
                          </ul>
                          <h4>Education Platforms:</h4>
                          <p>Digital learning, student management, and administration systems that streamline academic operations and support corporate training at scale.</p>
                          <a href="#contact" className="industry-cta">
                              <span className="industry-cta-icon" aria-hidden="true">&#8594;</span>
                              Request Consultation
                          </a>
                      </div>
                  </div>
              </article>
              <article className="industry-card reveal reveal-delay-3">
                  <img src="/attached_assets/photos/industry-healthcare.jpg" alt="Healthcare professionals in a clinic" loading="lazy" decoding="async" />
                  <div className="industry-panel">
                      <h3>Clinics &amp; Healthcare</h3>
                      <div className="industry-details">
                          <ul className="industry-tags">
                              <li><span>01</span> Clinics</li>
                              <li><span>02</span> Labs</li>
                              <li><span>03</span> Telemedicine</li>
                              <li><span>04</span> Pharmacies</li>
                          </ul>
                          <h4>Healthcare Systems:</h4>
                          <p>Secure patient workflows, scheduling, and telemedicine-ready platforms built for clinics, labs, and remote care providers.</p>
                          <a href="#contact" className="industry-cta">
                              <span className="industry-cta-icon" aria-hidden="true">&#8594;</span>
                              Request Consultation
                          </a>
                      </div>
                  </div>
              </article>
          </div>
      </div>
  </section>

  <section className="showcase reveal" id="services">
      <div className="container">
          <div className="showcase-shell">
              <article className="excel-card">
                  <img src="/attached_assets/photos/services-team.jpg" alt="Team collaborating on software delivery" loading="lazy" decoding="async" />
                  <div className="excel-copy">
                      <h2>What we Excel at</h2>
                      <p>LogicLayer delivers ERP, Odoo, AI, and custom software &mdash; from strategy and UX through to production systems that help teams scale with confidence.</p>
                  </div>
              </article>

              <div className="showcase-col">
                  <h3 className="showcase-kicker">Special Services</h3>
                  <ul className="icon-list">
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a9 9 0 1 0 0 18 1.5 1.5 0 0 0 0-3h-1.2a1.8 1.8 0 0 1 0-3.6H14a4.5 4.5 0 1 0-3.2-7.7A9 9 0 0 0 12 3z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/design">UI/UX Design</Link>
                              <p>SaaS dashboards, ERP screens, and mobile flows built for adoption.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 5h16v12H8l-4 3V5zm2 2v8h12V7H6z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/custom">Web Development</Link>
                              <p>Production web apps with React, Vue, and Node &mdash; built to scale.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 4v12h10V6H7z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/mvp">App Development</Link>
                              <p>Native and cross-platform apps for iOS and Android.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6zm5 2h6v2H9V8zm0 4h6v2H9v-2z"/></svg>
                          </span>
                          <div>
                              <Link to="/odoo-modules#modules">ERP &amp; Odoo</Link>
                              <p>Odoo rollouts with finance, inventory, and HR configured to your ops.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 6h16v4H4V6zm0 6h16v6H4v-6zm2 2v2h2v-2H6z"/></svg>
                          </span>
                          <div>
                              <Link to="/case-studies#auto-deploy">Cloud &amp; DevOps</Link>
                              <p>AWS/Azure pipelines, monitoring, and zero-downtime deployments.</p>
                          </div>
                      </li>
                  </ul>
                  <p className="showcase-help">Need assist for choosing service?<br /><span>We will help you find the right path.</span></p>
              </div>

              <div className="showcase-col">
                  <h3 className="showcase-kicker showcase-kicker--ai">AI Services</h3>
                  <ul className="icon-list">
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a3 3 0 0 1 3 3v1h2a3 3 0 0 1 3 3v2h1a3 3 0 1 1 0 6h-1v2a3 3 0 0 1-3 3h-2v1a3 3 0 1 1-6 0v-1H8a3 3 0 0 1-3-3v-2H4a3 3 0 1 1 0-6h1V9a3 3 0 0 1 3-3h2V5a3 3 0 0 1 3-3z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/ai">LogicLayer AI Bot</Link>
                              <p>Custom chatbots wired into CRM, ERP, and support workflows.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
                          </span>
                          <div>
                              <Link to="/case-studies#patient-management">AI Medical Consultation</Link>
                              <p>Triage and consultation flows for clinics and telemedicine.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5"/></svg>
                          </span>
                          <div>
                              <Link to="/services/ai">AI Document Management</Link>
                              <p>Search, classify, and extract data from business documents.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-8 4a8 8 0 1 0 16 0A8 8 0 0 0 4 12z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/odoo">AI Attendance Management</Link>
                              <p>Smart attendance tied to HR, payroll, and shift scheduling.</p>
                          </div>
                      </li>
                      <li>
                          <span className="icon-bubble" aria-hidden="true">
                              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 2 5 13h5v9l8-13h-5V2z"/></svg>
                          </span>
                          <div>
                              <Link to="/services/ai">AI on Demand</Link>
                              <p>Scoped AI features &mdash; forecasting, routing, and decision support.</p>
                          </div>
                      </li>
                  </ul>
                  <div className="showcase-actions">
                      <Link to="/services/custom" className="ghost-btn">View All services <span aria-hidden="true">&rarr;</span></Link>
                      <a href="#contact" className="ghost-btn">Contact Us <span aria-hidden="true">&rarr;</span></a>
                  </div>
              </div>
          </div>
      </div>
  </section>

  <section className="stats reveal" aria-label="Delivery highlights">
      <div className="stats-grid-bg" aria-hidden="true"></div>
      <div className="container stats-head">
          <h2 className="stats-heading">Our Impact in Numbers</h2>
      </div>
      <div className="stat-bars">
          <div className="stat-bar stat-bar--1">
              <strong>50+</strong>
              <span>Projects Delivered</span>
          </div>
          <div className="stat-bar stat-bar--2">
              <strong>6</strong>
              <span>Core Service Areas</span>
          </div>
          <div className="stat-bar stat-bar--3">
              <strong>24/7</strong>
              <span>Support Mindset</span>
          </div>
          <div className="stat-bar stat-bar--4">
              <strong>100%</strong>
              <span>Client-Focused</span>
          </div>
          <div className="stat-bar stat-bar--5">
              <strong>Global</strong>
              <span>Delivery Worldwide</span>
          </div>
      </div>
  </section>

  <section className="products reveal" id="products">
      <div className="container products-mosaic">
          <div className="products-intro reveal">
              <span className="eyebrow-pill">Our Products</span>
              <h2>Our Solutions at a Glance</h2>
              <p>Intelligent software designed for scale &mdash; ERP, dashboards, school, fleet, training, and commerce delivered as one ecosystem.</p>
              <Link to="/odoo-modules#modules" className="products-intro-cta">
                  <span className="industry-cta-icon" aria-hidden="true">&#8594;</span>
                  Our Products
              </Link>
          </div>

          <Link className="product-tile is-open reveal reveal-delay-1" to="/odoo-modules#modules">
              <img src="/attached_assets/photos/mosaic-odoo.jpg" alt="Odoo ERP on a laptop" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>Odoo ERP</h3>
                  <div className="product-tile-more">
                      <p>Finance, inventory, sales, and operations in one Odoo system &mdash; implemented and configured end to end.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-2" to="/odoo-modules/logic-dashboard-suite">
              <img src="/attached_assets/photos/mosaic-dashboard.jpg" alt="Dashboard suite on a laptop" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>Dashboard Suite</h3>
                  <div className="product-tile-more">
                      <p>Role-based boards and 500+ KPI tiles for Odoo 19, so each role sees the numbers that matter.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-3" to="/odoo-modules/uae-distribution">
              <img src="/attached_assets/photos/mosaic-uae-distribution.jpg" alt="Warehouse aisle for UAE wholesale distribution" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>UAE Distribution</h3>
                  <div className="product-tile-more">
                      <p>Odoo wholesale for the UAE &mdash; company to distributor, then distributor to shop. Salespeople invoice shops; managers keep accounting and credit.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-3" to="/products/school-360">
              <img src="/attached_assets/photos/mosaic-school-360.jpg" alt="School corridor for School 360 campus operations" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>School 360</h3>
                  <div className="product-tile-more">
                      <p>A standalone school platform for K&ndash;12 campuses &mdash; staff, parents, and students each get their own portal for attendance, fees, exams, and day-to-day operations.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-1" to="/products/fleetpulse">
              <img src="/attached_assets/photos/mosaic-fleetpulse.jpg" alt="Delivery van fleet for FleetPulse vehicle management" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>FleetPulse</h3>
                  <div className="product-tile-more">
                      <p>A standalone vehicle management platform &mdash; live map, bookings, maintenance, telematics, and a driver portal plus mobile app. GPS comes from vendors you already use.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-1" to="/case-studies#workflow-manager">
              <img src="/attached_assets/photos/mosaic-crm.jpg" alt="CRM platform on a laptop" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>CRM Platform</h3>
                  <div className="product-tile-more">
                      <p>Pipeline, follow-ups, and team workflows in a single place for sales and delivery teams.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-1" to="/case-studies#training-suite">
              <img src="/attached_assets/photos/mosaic-lms.jpg" alt="LMS platform on a laptop" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>LMS Platform</h3>
                  <div className="product-tile-more">
                      <p>Courses, learner tracking, and administration for corporate training and L&amp;D teams.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-2" to="/case-studies#full-stack-commerce">
              <img src="/attached_assets/photos/mosaic-pos.jpg" alt="POS system on a laptop" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>POS System</h3>
                  <div className="product-tile-more">
                      <p>In-store checkout connected to inventory and commerce so stock and sales stay in sync.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile reveal reveal-delay-3" to="/services/odoo">
              <img src="/attached_assets/photos/industry-healthcare.jpg" alt="Attendance and time tracking dashboard" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <h3>Attendance &amp; Time</h3>
                  <div className="product-tile-more">
                      <p>Smart attendance tied to HR, payroll, and shift scheduling inside Odoo.</p>
                      <span className="product-tile-link">Explore &rarr;</span>
                  </div>
              </div>
          </Link>
      </div>
  </section>

  <section className="case-studies-mosaic reveal" id="home-case-studies">
      <div className="container products-mosaic">
          <div className="products-intro reveal">
              <span className="eyebrow-pill">Case Studies</span>
              <h2>Proof of Delivery</h2>
              <p>Real projects across ERP, SaaS, commerce, healthcare, and cloud &mdash; built with clear scope and measurable outcomes.</p>
              <Link to="/case-studies" className="products-intro-cta">
                  <span className="industry-cta-icon" aria-hidden="true">&#8594;</span>
                  All Case Studies
              </Link>
          </div>

          <Link className="product-tile case-study-tile is-open reveal reveal-delay-1" to="/case-studies#training-suite">
              <img src="/attached_assets/photos/mosaic-lms.jpg" alt="Corporate training platform" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <span className="case-study-tag">SaaS Platform</span>
                  <h3>Corporate Training Suite</h3>
                  <div className="product-tile-more">
                      <p>Hosted LMS with assessments, progress tracking, and analytics for enterprise L&amp;D teams.</p>
                      <span className="product-tile-link">Read case study &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile case-study-tile reveal reveal-delay-2" to="/case-studies#workflow-manager">
              <img src="/attached_assets/photos/mosaic-crm.jpg" alt="Team workflow manager" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <span className="case-study-tag">Productivity</span>
                  <h3>Team Workflow Manager</h3>
                  <div className="product-tile-more">
                      <p>Tasks, approvals, and visibility for distributed teams &mdash; fewer status meetings, clearer ownership.</p>
                      <span className="product-tile-link">Read case study &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile case-study-tile reveal reveal-delay-3" to="/case-studies#full-stack-commerce">
              <img src="/attached_assets/photos/mosaic-pos.jpg" alt="Full-stack commerce platform" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <span className="case-study-tag">E-commerce</span>
                  <h3>Full-Stack Commerce</h3>
                  <div className="product-tile-more">
                      <p>Catalog, payments, orders, and inventory sync for a regional retailer going digital.</p>
                      <span className="product-tile-link">Read case study &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile case-study-tile reveal reveal-delay-1" to="/case-studies#patient-management">
              <img src="/attached_assets/photos/industry-healthcare.jpg" alt="Patient management system" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <span className="case-study-tag">Healthcare</span>
                  <h3>Patient Management</h3>
                  <div className="product-tile-more">
                      <p>Scheduling, records, and secure workflows for multi-clinic healthcare providers.</p>
                      <span className="product-tile-link">Read case study &rarr;</span>
                  </div>
              </div>
          </Link>
          <Link className="product-tile case-study-tile reveal reveal-delay-2" to="/case-studies#auto-deploy">
              <img src="/attached_assets/photos/dashboard-data.jpg" alt="Auto-deploy platform" loading="lazy" decoding="async" />
              <div className="product-tile-body">
                  <span className="case-study-tag">Cloud &amp; DevOps</span>
                  <h3>Auto-Deploy Platform</h3>
                  <div className="product-tile-more">
                      <p>CI/CD with environment promotion, observability hooks, and safe rollback workflows.</p>
                      <span className="product-tile-link">Read case study &rarr;</span>
                  </div>
              </div>
          </Link>
      </div>
  </section>

  <section className="about reveal" id="about">
      <div className="container">
          <div className="section-intro reveal">
              <span className="eyebrow-pill">Why You Choose Us</span>
              <h2 className="section-title">Your Global Technology Partner</h2>
          </div>
          <div className="why-grid">
              <div className="why-copy">
                  <h3>Why LogicLayer</h3>
                  <p>We are a full-cycle software company focused on ERP, Odoo, AI, and custom products that help teams work smarter and scale with confidence.</p>
                  <div className="why-art">
                      <img src="/attached_assets/graphics/coding.svg" alt="Developer working on a software project" />
                  </div>
              </div>
              <ul className="why-list">
                  <li>
                      <strong>Borderless delivery</strong>
                      Based in Bangladesh (GMT+6) with regular overlap for EU and US hours. Worldwide delivery, not isolated tools.
                  </li>
                  <li>
                      <strong>Seamless integration</strong>
                      ERP, CRM, Odoo, AI, and bespoke apps implemented as one cohesive ecosystem.
                  </li>
                  <li>
                      <strong>Proven track record</strong>
                      50+ projects delivered across ERP, healthcare, and e-commerce.
                  </li>
                  <li>
                      <strong>Dedicated teams</strong>
                      Clear communication, agile delivery, and a partner mindset &mdash; not just code, but outcomes.
                  </li>
                  <li>
                      <strong>Ongoing support</strong>
                      Structured implementation, training, and a 24/7 support mindset under clear engagement models.
                  </li>
              </ul>
          </div>
      </div>
  </section>

  <section className="team reveal" id="team">
      <div className="container">
          <div className="section-intro team-intro reveal">
              <div>
                  <span className="eyebrow-pill">Our Team</span>
                  <h2 className="section-title">Meet the People Behind LogicLayer</h2>
              </div>
              <img className="team-art" src="/attached_assets/graphics/team.svg" alt="Illustrated LogicLayer team" />
          </div>
          <div className="team-grid">
              <article className="team-card reveal reveal-delay-1">
                  <div className="team-photo">
                      <img src="/attached_assets/photos/team/mahmud.jpg" alt="Mahmud Hossain Belali" loading="lazy" decoding="async" />
                      <span className="team-initials">MB</span>
                  </div>
                  <h3>Mahmud Hossain Belali</h3>
                  <p className="team-role">CEO</p>
              </article>
              <article className="team-card reveal reveal-delay-2">
                  <div className="team-photo">
                      <img src="/attached_assets/photos/team/hamid.jpg" alt="Hamid Badsha" loading="lazy" decoding="async" />
                      <span className="team-initials">HB</span>
                  </div>
                  <h3>Hamid Badsha</h3>
                  <p className="team-role">CTO</p>
              </article>
              <article className="team-card reveal reveal-delay-3">
                  <div className="team-photo">
                      <img src="/attached_assets/photos/team/teertha.jpg" alt="Teertha Sarker" loading="lazy" decoding="async" />
                      <span className="team-initials">TS</span>
                  </div>
                  <h3>Teertha Sarker</h3>
                  <p className="team-role">Engineering Lead</p>
              </article>
              <article className="team-card reveal reveal-delay-4">
                  <div className="team-photo">
                      <img src="/attached_assets/photos/team/ruddra.jpg" alt="Ruddra Ahamed" loading="lazy" decoding="async" />
                      <span className="team-initials">RA</span>
                  </div>
                  <h3>Ruddra Ahamed</h3>
                  <p className="team-role">Product Engineer</p>
              </article>
          </div>
      </div>
  </section>

  <section className="talk reveal" id="how-we-work">
      <div className="container talk-grid">
          <div>
              <h2 className="section-title section-title--light">Talk to Our Team</h2>
              <p className="section-lead">Share goals on the first call. You leave with a recommended engagement model &mdash; no hard sell.</p>
              <div className="process-steps reveal">
                  <article className="process-step">
                      <span className="process-step-num">01</span>
                      <div>
                          <h3>Discovery</h3>
                          <p>Goals, constraints, and timeline clarified on the first call.</p>
                      </div>
                  </article>
                  <article className="process-step">
                      <span className="process-step-num">02</span>
                      <div>
                          <h3>Scope</h3>
                          <p>Fixed project or dedicated team &mdash; with milestones and a delivery plan.</p>
                      </div>
                  </article>
                  <article className="process-step">
                      <span className="process-step-num">03</span>
                      <div>
                          <h3>Build &amp; launch</h3>
                          <p>Iterative delivery, demos, and handover with documentation and support.</p>
                      </div>
                  </article>
              </div>
              <div className="talk-contacts">
                  <div>
                      <h3>Email</h3>
                      <a href="mailto:contact@logiclayerhq.com">contact@logiclayerhq.com</a>
                  </div>
                  <div>
                      <h3>Call / WhatsApp</h3>
                      <a href="https://wa.me/8801745640055">+880 1745640055</a>
                  </div>
              </div>
              <div className="talk-visual">
                  <img src="/attached_assets/photos/talk-collab.jpg" alt="Team collaborating on a product discussion" loading="lazy" decoding="async" />
              </div>
          </div>
          <div className="talk-points">
              <article>
                  <h3>Fixed-scope projects</h3>
                  <p>Defined requirements, milestones, and a fixed budget when you know the outcome.</p>
              </article>
              <article>
                  <h3>Dedicated team</h3>
                  <p>Embedded engineers as an extension of your team for ongoing product work.</p>
              </article>
              <article>
                  <h3>Typical timelines</h3>
                  <p>MVPs in 4&ndash;8 weeks. Mid-size ERP/Odoo rollouts in 2&ndash;4 months. Larger platforms in phases.</p>
              </article>
          </div>
      </div>
  </section>

  <section className="faq-section reveal" id="faq">
      <div className="container">
          <div className="section-intro reveal">
              <span className="eyebrow-pill">FAQ</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-list reveal">
              <details className="faq-item" open>
                  <summary>What does LogicLayer do?</summary>
                  <p>LogicLayer provides digital transformation software &mdash; ERP systems, Odoo implementation, AI integration, custom web and mobile applications, UI/UX, and cloud/DevOps.</p>
              </details>
              <details className="faq-item">
                  <summary>Which organizations do you serve?</summary>
                  <p>We work with enterprises, retailers, healthcare providers, education and L&amp;D teams, and operators who need connected digital systems.</p>
              </details>
              <details className="faq-item">
                  <summary>What timezone do you work in, and how do we communicate?</summary>
                  <p>We are based in Bangladesh (GMT+6) and regularly overlap with EU and US morning hours. Day-to-day communication is via WhatsApp, email, and scheduled video calls &mdash; with shared project boards for status.</p>
              </details>
              <details className="faq-item">
                  <summary>Do you offer ready-made products or custom development?</summary>
                  <p>Both. Teams can start from platforms such as Odoo, our Dashboard Suite, LMS, commerce, or patient management systems &mdash; or request a custom product designed around their processes.</p>
              </details>
              <details className="faq-item">
                  <summary>Who owns the code and intellectual property?</summary>
                  <p>You own the IP for work we deliver under your project agreement. Source code, designs, and documentation are handed over according to the contract &mdash; typically at milestone completion or project close.</p>
              </details>
              <details className="faq-item">
                  <summary>What tech stacks do you use?</summary>
                  <p>Modern web stacks (React, Vue, Node.js, Python, .NET), Odoo/ERP platforms, cloud (AWS/Azure), and AI/ML pipelines where they add clear business value. Stack choices follow your requirements and maintenance reality.</p>
              </details>
              <details className="faq-item">
                  <summary>How does billing work?</summary>
                  <p>Fixed-scope projects are billed by milestone. Dedicated teams are billed monthly. We outline payment terms in the proposal before kickoff so there are no surprises.</p>
              </details>
              <details className="faq-item">
                  <summary>How can I request a consultation or demo?</summary>
                  <p>Use the form below, email contact@logiclayerhq.com, or message us on WhatsApp at +880 1745640055. Mention the solution you need and the main business challenge.</p>
              </details>
          </div>
      </div>
  </section>



  <section className="contact reveal" id="contact">
      <div className="container">
          <div className="section-intro reveal">
              <span className="eyebrow-pill">Get Consultation</span>
              <h2 className="section-title">Got a Project?</h2>
              <p className="section-lead section-lead--dark">Give us a few details and we will be in touch.</p>
          </div>
          <div className="contact-content reveal">
              <div className="contact-form-wrapper">
                  <h3>Start Your Project</h3>
                  <form id="contact-form" className="contact-form">
                      <input type="hidden" name="subject" value="New Contact Form Submission from LogicLayer" />
                      <input type="checkbox" name="botcheck" id="botcheck" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

                      <div className="form-row">
                          <input type="text" name="firstName" placeholder="First Name" required />
                          <input type="text" name="lastName" placeholder="Last Name" required />
                      </div>
                      <input type="email" name="email" placeholder="Email Address" required />
                      <input type="tel" name="phone" placeholder="Phone Number" />
                      <select name="service">
                          <option value="">Select Service</option>
                          <option value="erp">ERP Software Solutions</option>
                          <option value="odoo">Odoo Implementation &amp; Customization</option>
                          <option value="uae-distribution">UAE Distribution (Odoo DMS)</option>
                          <option value="ai">AI-Integrated Software</option>
                          <option value="custom">Custom Software Development</option>
                          <option value="design">System Analysis &amp; UI/UX Design</option>
                          <option value="mvp">MVP &amp; Application Development</option>
                          <option value="school-360">School 360 (standalone school platform)</option>
                          <option value="fleetpulse">FleetPulse (standalone vehicle management)</option>
                          <option value="cloud">Cloud Infrastructure &amp; DevOps</option>
                      </select>
                      <textarea name="message" rows="4" placeholder="Project Description" required></textarea>
                      <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                  </form>
              </div>
              <div className="contact-info">
                  <div className="contact-photo">
                      <img src="/attached_assets/photos/contact-office.jpg" alt="Modern office workspace" loading="lazy" decoding="async" />
                  </div>
                  <h3>Contact Information</h3>
                  <div className="contact-details">
                      <div className="contact-item">
                          <h4>Phone / WhatsApp</h4>
                          <p><a href="https://wa.me/8801745640055">+880 1745640055</a></p>
                      </div>
                      <div className="contact-item">
                          <h4>Email</h4>
                          <p><a href="mailto:contact@logiclayerhq.com">contact@logiclayerhq.com</a></p>
                      </div>
                      <div className="contact-item">
                          <h4>Location</h4>
                          <p>Bangladesh (GMT+6) &mdash; serving clients worldwide</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>
    </>
  );
}

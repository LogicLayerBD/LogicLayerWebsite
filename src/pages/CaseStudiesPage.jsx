import { Link } from 'react-router-dom';

export default function CaseStudiesPage() {
  return (
    <>
  <main className="page-main">
      <section className="case-studies-hero reveal">
          <div className="container">
              <div className="section-header reveal">
                  <span className="section-label">PROOF OF DELIVERY</span>
                  <h1 className="section-title case-studies-title">
                      Case Studies That <span className="title-accent">Drive Outcomes</span>
                  </h1>
                  <p className="section-description case-studies-subtitle">
                      A few examples of how we turn complex requirements into reliable software&mdash;delivered with clear communication, modern stacks, and a focus on measurable impact.
                  </p>
                  <div className="case-studies-cta">
                      <Link to="/#contact" className="btn btn-primary btn-lg">Build Something Similar</Link>
                      <a href="#case-studies" className="btn btn-outline btn-lg">View Case Studies</a>
                  </div>
              </div>
          </div>
      </section>

      <section id="case-studies" className="case-studies-mosaic reveal">
          <div className="container products-mosaic">
              <div className="products-intro reveal">
                  <span className="eyebrow-pill">Case Studies</span>
                  <h2>Proof of Delivery</h2>
                  <p>Real projects across ERP, SaaS, commerce, healthcare, and cloud &mdash; built with clear scope and measurable outcomes.</p>
              </div>

              <a className="product-tile case-study-tile is-open reveal reveal-delay-1" href="#training-suite">
                  <img src="/attached_assets/photos/mosaic-lms.jpg" alt="Corporate training platform" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">SaaS Platform</span>
                      <h3>Corporate Training Suite</h3>
                      <div className="product-tile-more">
                          <p>Hosted LMS with assessments, progress tracking, and analytics for enterprise L&amp;D teams.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <a className="product-tile case-study-tile reveal reveal-delay-2" href="#workflow-manager">
                  <img src="/attached_assets/photos/mosaic-crm.jpg" alt="Team workflow manager" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">Productivity</span>
                      <h3>Team Workflow Manager</h3>
                      <div className="product-tile-more">
                          <p>Tasks, approvals, and visibility for distributed teams &mdash; fewer status meetings, clearer ownership.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <a className="product-tile case-study-tile reveal reveal-delay-3" href="#auto-deploy">
                  <img src="/attached_assets/photos/dashboard-data.jpg" alt="Auto-deploy platform" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">Cloud &amp; DevOps</span>
                      <h3>Auto-Deploy Platform</h3>
                      <div className="product-tile-more">
                          <p>CI/CD with environment promotion, observability hooks, and safe rollback workflows.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <a className="product-tile case-study-tile reveal reveal-delay-1" href="#full-stack-commerce">
                  <img src="/attached_assets/photos/mosaic-pos.jpg" alt="Full-stack commerce platform" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">E-commerce</span>
                      <h3>Full-Stack Commerce</h3>
                      <div className="product-tile-more">
                          <p>Catalog, payments, orders, and inventory sync for a regional retailer going digital.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <a className="product-tile case-study-tile reveal reveal-delay-2" href="#predictive-analytics">
                  <img src="/attached_assets/photos/mosaic-dashboard.jpg" alt="Predictive analytics engine" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">AI / ML</span>
                      <h3>Predictive Analytics Engine</h3>
                      <div className="product-tile-more">
                          <p>Forecasting and decision support with clean pipelines, dashboards, and monitoring.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <a className="product-tile case-study-tile reveal reveal-delay-3" href="#patient-management">
                  <img src="/attached_assets/photos/industry-healthcare.jpg" alt="Patient management system" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">Healthcare</span>
                      <h3>Patient Management</h3>
                      <div className="product-tile-more">
                          <p>Scheduling, records, and secure workflows for multi-clinic healthcare providers.</p>
                          <span className="product-tile-link">Read case study &rarr;</span>
                      </div>
                  </div>
              </a>
              <Link className="product-tile case-study-tile reveal reveal-delay-1" to="/products/school-360">
                  <img src="/attached_assets/photos/mosaic-school-360.jpg" alt="School corridor for School 360 campus operations" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">Standalone</span>
                      <h3>School 360</h3>
                      <div className="product-tile-more">
                          <p>A standalone K&ndash;12 school platform with staff, parent, and student portals for attendance, fees, exams, and daily operations.</p>
                          <span className="product-tile-link">View product &rarr;</span>
                      </div>
                  </div>
              </Link>
              <Link className="product-tile case-study-tile reveal reveal-delay-2" to="/products/fleetpulse">
                  <img src="/attached_assets/photos/mosaic-fleetpulse.jpg" alt="Delivery van fleet for FleetPulse vehicle management" loading="lazy" decoding="async" />
                  <div className="product-tile-body">
                      <span className="case-study-tag">Standalone</span>
                      <h3>FleetPulse</h3>
                      <div className="product-tile-more">
                          <p>A standalone fleet platform with live GPS map, bookings, maintenance, telematics, and a driver portal plus mobile app.</p>
                          <span className="product-tile-link">View product &rarr;</span>
                      </div>
                  </div>
              </Link>
          </div>
      </section>

      <section className="case-study-details">
          <div className="container">
              <article id="training-suite" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">SAAS PLATFORM</span>
                      <h2 className="case-study-detail-title">Corporate Training Suite</h2>
                      <p className="case-study-client">Client: Enterprise L&D team (anonymized) &middot; Industry: Corporate training</p>
                      <p className="case-study-detail-lead">A hosted training platform that helps organizations onboard faster and maintain compliance with clear learning analytics.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>40%</strong><span>Faster onboarding</span></div>
                          <div className="case-study-metric"><strong>3,200+</strong><span>Learners onboarded</span></div>
                          <div className="case-study-metric"><strong>12 wks</strong><span>Time to launch</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Training was spread across PDFs, slides, and email. Managers had no single view of completion rates, assessment scores, or compliance gaps across departments.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We built a modular SaaS platform with role-based access, course authoring, automated assessments, and manager dashboards&mdash;designed for scale across regions.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>Course builder and learner portal</li>
                              <li>Assessments, scoring, and certifications</li>
                              <li>Manager dashboards and exportable reports</li>
                              <li>SSO-ready architecture and audit logs</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>React, Node.js, PostgreSQL, AWS, REST APIs, role-based access control, analytics dashboards.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>40% reduction in average onboarding time</li>
                              <li>95% course completion rate within 30 days</li>
                              <li>Single source of truth for compliance reporting</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="workflow-manager" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">PRODUCTIVITY TOOL</span>
                      <h2 className="case-study-detail-title">Team Workflow Manager</h2>
                      <p className="case-study-client">Client: Remote-first agency (anonymized) &middot; Industry: Professional services</p>
                      <p className="case-study-detail-lead">A workflow tool to improve accountability, speed up approvals, and reduce missed handoffs for distributed teams.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>35%</strong><span>Faster approvals</span></div>
                          <div className="case-study-metric"><strong>60%</strong><span>Fewer missed tasks</span></div>
                          <div className="case-study-metric"><strong>8 wks</strong><span>MVP delivered</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Work lived in Slack threads, spreadsheets, and email. Approvals stalled, deadlines slipped, and leadership lacked real-time visibility into bottlenecks.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We delivered a single workspace for tasks, approvals, notifications, and status dashboards&mdash;built for async collaboration across time zones.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>Task boards, assignments, and due dates</li>
                              <li>Multi-step approval workflows and reminders</li>
                              <li>Team reporting and activity logs</li>
                              <li>Slack/email notification integrations</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>Vue.js, Laravel, MySQL, Redis, WebSockets, REST APIs, role-based permissions.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>35% faster average approval turnaround</li>
                              <li>60% reduction in missed handoffs</li>
                              <li>Real-time visibility for managers across 4 time zones</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="auto-deploy" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">CLOUD INFRASTRUCTURE</span>
                      <h2 className="case-study-detail-title">Auto‑Deploy Platform</h2>
                      <p className="case-study-client">Client: SaaS startup (anonymized) &middot; Industry: Cloud infrastructure</p>
                      <p className="case-study-detail-lead">A deployment automation platform to shorten release cycles and reduce risk with repeatable pipelines.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>70%</strong><span>Faster releases</span></div>
                          <div className="case-study-metric"><strong>0</strong><span>Manual deploys</span></div>
                          <div className="case-study-metric"><strong>10 wks</strong><span>Pipeline live</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Deployments were manual, error-prone, and took hours. Rollbacks were risky, and staging/production drift caused recurring incidents.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We implemented CI/CD with environment promotion, automated checks, observability hooks, and one-click rollback workflows.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>GitHub Actions / Jenkins pipelines</li>
                              <li>Staging &rarr; production promotion with gates</li>
                              <li>Monitoring alerts and rollback automation</li>
                              <li>Infrastructure-as-code templates</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>AWS, Docker, GitHub Actions, Terraform, Prometheus, Grafana, Node.js microservices.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>70% faster release cycles (weekly &rarr; daily)</li>
                              <li>Zero manual production deploys after go-live</li>
                              <li>Mean time to recovery reduced from hours to minutes</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="full-stack-commerce" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">E‑COMMERCE</span>
                      <h2 className="case-study-detail-title">Full‑Stack Commerce</h2>
                      <p className="case-study-client">Client: Regional retailer (anonymized) &middot; Industry: E‑commerce</p>
                      <p className="case-study-detail-lead">An end-to-end commerce solution that ties catalog, payments, and inventory into a smooth customer experience.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>28%</strong><span>Higher conversion</span></div>
                          <div className="case-study-metric"><strong>99.2%</strong><span>Order accuracy</span></div>
                          <div className="case-study-metric"><strong>14 wks</strong><span>Full launch</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Catalog, payments, and inventory were disconnected. Stock mismatches caused cancellations, and checkout friction hurt conversion rates.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We unified commerce flows with real-time inventory sync, secure payments, order tracking, and an admin panel for operations teams.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>Product catalog and optimized checkout</li>
                              <li>Stripe payment integration and order tracking</li>
                              <li>Inventory sync and admin management</li>
                              <li>Customer accounts and order history</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>Next.js, Node.js, PostgreSQL, Stripe, Redis, AWS, REST/GraphQL APIs.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>28% increase in checkout conversion</li>
                              <li>99.2% order accuracy after inventory sync</li>
                              <li>50% reduction in support tickets for order status</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="predictive-analytics" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">AI / ML</span>
                      <h2 className="case-study-detail-title">Predictive Analytics Engine</h2>
                      <p className="case-study-client">Client: Logistics operator (anonymized) &middot; Industry: Supply chain</p>
                      <p className="case-study-detail-lead">A forecasting platform designed for actionable insights&mdash;data pipelines, dashboards, and monitoring.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>22%</strong><span>Forecast accuracy</span></div>
                          <div className="case-study-metric"><strong>15%</strong><span>Cost savings</span></div>
                          <div className="case-study-metric"><strong>10 wks</strong><span>Model in prod</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Demand planning relied on spreadsheets and gut feel. Forecasts were inaccurate, leading to overstock, stockouts, and wasted logistics spend.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We built a predictive pipeline with automated data ingestion, model training, evaluation dashboards, and alerting for drift and anomalies.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>ETL pipeline with validation checks</li>
                              <li>Forecast dashboards and KPI alerts</li>
                              <li>Model monitoring and retraining workflow</li>
                              <li>Executive summary reports</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>Python, scikit-learn, PostgreSQL, Apache Airflow, React dashboards, AWS SageMaker, Grafana.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>22% improvement in forecast accuracy</li>
                              <li>15% reduction in logistics and inventory costs</li>
                              <li>Weekly automated reports replacing manual analysis</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="patient-management" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">HEALTHCARE</span>
                      <h2 className="case-study-detail-title">Patient Management System</h2>
                      <p className="case-study-client">Client: Multi-clinic provider (anonymized) &middot; Industry: Healthcare</p>
                      <p className="case-study-detail-lead">A clinic-focused platform for scheduling, patient workflows, and secure information handling.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>45%</strong><span>Faster scheduling</span></div>
                          <div className="case-study-metric"><strong>5 clinics</strong><span>On one platform</span></div>
                          <div className="case-study-metric"><strong>16 wks</strong><span>Rollout complete</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>Problem</h3>
                          <p>Scheduling was manual, patient records were fragmented, and staff spent hours on phone follow-ups and paper-based workflows.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Solution</h3>
                          <p>We designed a secure platform with appointment scheduling, patient records, role-based access, and audit trails for compliance.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What we delivered</h3>
                          <ul>
                              <li>Online scheduling, queues, and SMS reminders</li>
                              <li>Patient record workflows and visit history</li>
                              <li>Role-based access and audit logs</li>
                              <li>Multi-clinic admin dashboard</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Tech stack</h3>
                          <p>React, .NET Core, SQL Server, Azure, HIPAA-aware architecture, encrypted data at rest.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Results</h3>
                          <ul>
                              <li>45% faster appointment scheduling</li>
                              <li>5 clinics unified on a single platform</li>
                              <li>30% reduction in no-show rates via automated reminders</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Build something similar</Link>
                          <a href="#case-studies" className="btn btn-outline">Back to list</a>
                      </div>
                  </div>
              </article>

              <article id="school-360" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">STANDALONE PRODUCT</span>
                      <h2 className="case-study-detail-title">School 360</h2>
                      <p className="case-study-client">LogicLayer product &middot; K&ndash;12 school operations &middot; MVP</p>
                      <p className="case-study-detail-lead">A standalone school platform for K&ndash;12 campuses. Staff run the school day to day; parents and students log in to see attendance, fees, exams, and published results from their own portals.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>Standalone</strong><span>Not bundled with Odoo</span></div>
                          <div className="case-study-metric"><strong>5 roles</strong><span>Staff, parent, and student access</span></div>
                          <div className="case-study-metric"><strong>MVP</strong><span>Hosted trial coming soon</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>What it is</h3>
                          <p>School 360 is our own school-management app &mdash; a single system for admissions, classes, attendance, exams, fees, notices, and reporting. It is built as a standalone product, with UAE campus needs in mind (VAT, regulator-ready school profiles), and will be available as a hosted trial.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Who it is for</h3>
                          <p>K&ndash;12 schools that want one place for operations and parent communication. Admins and teachers work from a staff dashboard; parents and students use a simpler portal for the records that matter to them.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What it covers</h3>
                          <ul>
                              <li>Role-based access for admin, teacher, accountant, parent, and student</li>
                              <li>Admissions, classes, timetable, and daily attendance</li>
                              <li>Exams, grading, fee invoices (including VAT), and reports</li>
                              <li>Parent / student portal for attendance, fees, results, and notices</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/#contact" className="btn btn-primary">Request a trial</Link>
                          <Link to="/#products" className="btn btn-outline">Back to products</Link>
                      </div>
                  </div>
              </article>

              <article id="fleetpulse" className="case-study-detail">
                  <header className="case-study-detail-header">
                      <span className="case-study-tag">STANDALONE PRODUCT</span>
                      <h2 className="case-study-detail-title">FleetPulse</h2>
                      <p className="case-study-client">LogicLayer product &middot; Vehicle management &middot; MVP</p>
                      <p className="case-study-detail-lead">A standalone multi-company fleet platform. Managers run operations on the web; drivers use a portal and mobile app. GPS and sensor data come from third-party telematics &mdash; the product does not own physical hardware.</p>
                      <div className="case-study-metrics">
                          <div className="case-study-metric"><strong>Standalone</strong><span>Not bundled with Odoo</span></div>
                          <div className="case-study-metric"><strong>Live map</strong><span>Latest GPS per vehicle</span></div>
                          <div className="case-study-metric"><strong>MVP</strong><span>Hosted trial coming soon</span></div>
                      </div>
                  </header>
                  <div className="case-study-detail-grid">
                      <div className="case-study-detail-block">
                          <h3>What it is</h3>
                          <p>FleetPulse is our own vehicle-management app &mdash; companies, vehicles, drivers, bookings, maintenance, alerts, and analytics in one system. Telematics connect through Traccar, Geotab, Samsara, or a generic webhook.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>Who it is for</h3>
                          <p>Operators who run vehicles across one or more companies and need bookings, maintenance, and driver jobs in one place, without owning GPS hardware.</p>
                      </div>
                      <div className="case-study-detail-block">
                          <h3>What it covers</h3>
                          <ul>
                              <li>Company and fleet setup, live map, drivers, and trip bookings</li>
                              <li>Employee vehicle requests and driver leave so jobs are not assigned to someone who is off</li>
                              <li>Maintenance history, telematics hub, alerts, and analytics</li>
                              <li>Driver portal and Expo mobile app for today&rsquo;s jobs</li>
                          </ul>
                      </div>
                      <div className="case-study-detail-block case-study-detail-cta">
                          <Link to="/products/fleetpulse" className="btn btn-primary">View product</Link>
                          <Link to="/#contact" className="btn btn-outline">Request a trial</Link>
                      </div>
                  </div>
              </article>
          </div>
      </section>
  </main>

  {/* Footer */}
    </>
  );
}

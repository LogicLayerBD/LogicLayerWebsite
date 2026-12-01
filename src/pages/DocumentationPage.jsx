import { Link } from 'react-router-dom';

export default function DocumentationPage() {
  return (
    <>
  <main className="page-main">
      <section className="content-page">
          <div className="container">
              <div className="section-header">
                  <span className="section-label">RESOURCES</span>
                  <h1 className="section-title">Documentation</h1>
                  <p className="section-description">
                      Everything you need to start and run a project with LogicLayer&mdash;process, engagement, and support.
                  </p>
              </div>

              <div className="content-body">
                  <h2>Getting Started</h2>
                  <ul>
                      <li>Share your goals via the <Link to="/#contact">contact form</Link> or email us directly.</li>
                      <li>We schedule a discovery call to understand requirements, timeline, and constraints.</li>
                      <li>We propose a delivery plan with milestones, scope, and team structure.</li>
                  </ul>

                  <h2>How We Deliver</h2>
                  <p>
                      We build custom software in clear phases&mdash;discovery, design, development, testing, deployment, and ongoing
                      support&mdash;so you always know what&rsquo;s next and what&rsquo;s delivered.
                  </p>

                  <h2>Service Areas</h2>
                  <p>
                      LogicLayer focuses on ERP systems, AI-powered platforms, Odoo solutions, and custom products that help teams
                      work smarter and scale with confidence.
                  </p>

                  <h2>Support</h2>
                  <p>
                      For help or questions, email <a href="mailto:contact@logiclayerhq.com">contact@logiclayerhq.com</a> or call
                      <a href="tel:+8801745640055">+880 1745640055</a>.
                  </p>

                  <p>
                      Looking for examples? Visit our <Link to="/case-studies">Case Studies</Link>.
                  </p>
              </div>
          </div>
      </section>
  </main>
    </>
  );
}

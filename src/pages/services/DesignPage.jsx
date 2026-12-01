import { Link } from 'react-router-dom';

export default function DesignPage() {
  return (
    <>
  <section className="service-page-hero reveal">
      <div className="container">
          <span className="eyebrow">VISUALIZATION TO DEPLOYMENT</span>
          <h1>System Analysis & UI/UX Design</h1>
          <p>Comprehensive system analysis and intuitive UI/UX design that drives engagement &mdash; and hands off cleanly to engineering.</p>
          <div className="hero-actions">
              <Link to="/#contact" className="btn btn-primary btn-lg">Start Your Project</Link>
              <a href="https://wa.me/8801745640055" className="btn btn-outline btn-lg" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          </div>
      </div>
  </section>

  <section className="service-page-body">
      <div className="container service-page-grid">
          <div>
              <h2>What you get</h2>
              <ul>
                      <li>User research and journey mapping</li>
                      <li>Wireframes and interactive prototypes</li>
                      <li>Design systems for consistent products</li>
                      <li>Developer-ready handoff</li>
              </ul>
              <h2>How engagement usually starts</h2>
              <ul>
                  <li>Discovery call to clarify goals, constraints, and timeline</li>
                  <li>Proposed scope &mdash; fixed project or dedicated team</li>
                  <li>Kickoff with milestones, communication cadence, and delivery plan</li>
              </ul>
              <p><Link to="/#how-we-work">See how we work &rarr;</Link></p>
          </div>
          <aside className="service-page-aside">
              <h3>Talk to LogicLayer</h3>
              <p>Share your requirements and we will recommend the right engagement model.</p>
              <Link to="/#contact" className="btn btn-primary">Contact us</Link>
              <p style={{ marginTop: '16px' }}><Link to="/#contact">Related resources &rarr;</Link></p>
          </aside>
      </div>
  </section>
    </>
  );
}

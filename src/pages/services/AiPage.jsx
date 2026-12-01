import { Link } from 'react-router-dom';

export default function AiPage() {
  return (
    <>
  <section className="service-page-hero reveal">
      <div className="container">
          <span className="eyebrow">INTELLIGENT AUTOMATION</span>
          <h1>AI-Integrated Software Solutions</h1>
          <p>Add smart recommendations, predictive insights, chatbots, and automation into products your team already relies on.</p>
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
                      <li>Predictive insights and recommendation engines</li>
                      <li>AI chatbots and assistant workflows</li>
                      <li>Automation for repetitive operational tasks</li>
                      <li>Model monitoring and practical ML pipelines</li>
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
              <p style={{ marginTop: '16px' }}><Link to="/case-studies#predictive-analytics">Related resources &rarr;</Link></p>
          </aside>
      </div>
  </section>
    </>
  );
}

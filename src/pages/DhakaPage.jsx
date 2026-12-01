export default function DhakaPage() {
  return (
    <>
  <style>{`
          :root {
              --primary: #1a2a3a;
              --secondary: #2c3e50;
              --accent: #27ae60;
              --text: #333333;
              --bg: #f8f9fa;
          }
          body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
              line-height: 1.6;
              color: var(--text);
              background-color: var(--bg);
              margin: 0;
              padding: 0;
          }
          header {
              background-color: var(--primary);
              color: white;
              padding: 40px 20px;
              text-align: center;
          }
          header h1 {
              margin: 0;
              font-size: 2.5rem;
              font-weight: 700;
          }
          header p {
              margin: 10px 0 0 0;
              font-size: 1.2rem;
              opacity: 0.9;
          }
          .container {
              max-width: 1100px;
              margin: 40px auto;
              padding: 0 20px;
          }
          .hero-image {
              width: 100%;
              height: auto;
              border-radius: 8px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              margin-bottom: 40px;
          }
          .grid {
              display: grid;
              grid-template-columns: 2fr 1fr;
              gap: 40px;
          }
          @media (max-width: 768px) {
              .grid {
                  grid-template-columns: 1fr;
              }
          }
          .main-content h2 {
              color: var(--secondary);
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 10px;
          }
          .step-card {
              background: white;
              padding: 20px;
              border-radius: 6px;
              margin-bottom: 20px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.05);
              border-left: 4px solid var(--accent);
          }
          .step-card h3 {
              margin-top: 0;
              color: var(--secondary);
          }
          .sidebar {
              background: white;
              padding: 30px;
              border-radius: 6px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.05);
              height: fit-content;
          }
          .sidebar h3 {
              margin-top: 0;
              color: var(--secondary);
          }
          .btn {
              display: inline-block;
              background-color: var(--accent);
              color: white;
              text-decoration: none;
              padding: 12px 25px;
              border-radius: 4px;
              font-weight: bold;
              text-align: center;
              width: 100%;
              box-sizing: border-box;
              transition: background 0.2s;
          }
          .btn:hover {
              background-color: #219653;
          }
          footer {
              text-align: center;
              padding: 40px 20px;
              color: #666;
              font-size: 0.9rem;
              border-top: 1px solid #e2e8f0;
              margin-top: 60px;
          }
      `}</style>
  <header>
          <h1>PROJECT REFACTOR OLD DHAKA</h1>
          <p>A Modular, Zero-Acquisition Urban Blueprint for High-Performance Rejuvenation</p>
      </header>

      <div className="container">
          {/* Render Asset Box */}
          <img src="/dhaka/image_5.png" alt="LogicLayer Vertical Multiplier Visualization" className="hero-image" />

          <div className="grid">
              <div className="main-content">
                  <h2>Executive Summary</h2>
                  <p>Traditional horizontal redevelopment models fail in historic, hyper-dense zones due to prohibitive land acquisition costs and socio-economic displacement. This proposal presents an alternate system architecture: a self-sustaining <strong>Vertical Expansion Loop</strong> initiated entirely on existing government land footprints.</p>

                  <h2>The Four-Stage Core Loop</h2>
                  
                  <div className="step-card">
                      <h3>1. The Seed Block Initiative</h3>
                      <p>Redevelopment initiates on a single, government-owned 36-acre footprint within Old Dhaka, completely bypassing upfront land-acquisition expenditures and legal gridlocks.</p>
                  </div>

                  <div className="step-card">
                      <h3>2. Vertical Multiplier Construction</h3>
                      <p>A high-density, 50-to-100-story mixed-use mega-structure is engineered on the seed site, strictly leveraging modern high-performance vertical infrastructure and smart city safety frameworks.</p>
                  </div>

                  <div className="step-card">
                      <h3>3. Modular "Lego-Style" Absorption</h3>
                      <p>Instead of displacement, local residents and commercial entities from surrounding dilapidated 2-to-6-story private buildings are systematically migrated into the completed vertical core.</p>
                  </div>

                  <div className="step-card">
                      <h3>4. Self-Sustaining Chain Reaction</h3>
                      <p>The horizontal land footprint freed by this migration is cleared to host the next vertical phase. This continuous loop systematically reclaims and modernizes 1,400 to 1,800 acres of urban sprawl.</p>
                  </div>
              </div>

              <div className="sidebar">
                  <h3>Technical Review</h3>
                  <p>Request the complete engineering brief, structural logic papers, and spatial density allocation matrices.</p>
                  <p><strong>Proposed by:</strong><br />Abdul Hamid<br />Systems Architect & Founder</p>
                  <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />
                  <a href="mailto:info@pmo.gov.bd?subject=Inquiry: Project Refactor Old Dhaka" className="btn">Request Technical Brief</a>
              </div>
          </div>
      </div>
    </>
  );
}

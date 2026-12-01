import { Link } from 'react-router-dom';

export default function LogicDashboardSuitePage() {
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
                  <span>Logic Dashboard Suite</span>
              </nav>

              <header className="module-guide-header">
                  <span className="case-study-tag">ODOO 19 &middot; OFFICIAL USER GUIDE</span>
                  <h1 className="section-title module-guide-title">Logic Dashboard Suite</h1>
                  <p className="module-guide-lead">
                      Role-based and industry-aware dashboards for Odoo &mdash; with <strong>Role Flag Watch</strong> so managers see business warnings before they become fires.
                  </p>
                  <div className="module-guide-meta">
                      <span><i className="fas fa-cube"></i> Version 19.0.2.23.2</span>
                      <span><i className="fas fa-tag"></i> logic_dashboard_suite</span>
                      <span><i className="fas fa-globe"></i> logiclayerhq.com</span>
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
                          <li><a href="#quick-start">Quick Start</a></li>
                          <li><a href="#requirements">Requirements</a></li>
                          <li><a href="#installation">Installation</a></li>
                          <li><a href="#navigation">Navigation</a></li>
                          <li><a href="#screenshots">Screenshots</a></li>
                          <li><a href="#using-dashboards">Using Dashboards</a></li>
                          <li><a href="#role-flags">Role Flag Watch</a></li>
                          <li><a href="#configuration">Configuration</a></li>
                          <li><a href="#visualizations">Visualizations</a></li>
                          <li><a href="#troubleshooting">Troubleshooting</a></li>
                          <li><a href="#faq">FAQ</a></li>
                          <li><a href="#support">Support</a></li>
                      </ul>
                  </aside>

                  <article className="content-body module-guide-body">
                      <section id="introduction">
                          <h2>Introduction</h2>
                          <p className="guide-lead">
                              <strong>Logic Dashboard Suite</strong> gives each job role a board that matches how they work &mdash; CEO, CFO, Sales Manager, Warehouse, Manufacturing, Support, and more &mdash; paired with industry templates for Retail, Logistics, SaaS, Healthcare, and 25+ other business types.
                          </p>
                          <p>
                              Instead of building charts from scratch, you use the <strong>Launch Wizard</strong> or <strong>Template Gallery</strong> to create a ready board in seconds. Hundreds of KPI tiles, charts, and lists are prebuilt. <strong>Role Flag Watch</strong> adds a proactive warning layer: cash risk, stockouts, SLA drift, and similar scenarios surface on the board with a blink alert.
                          </p>
                          <div className="guide-stats">
                              <div className="guide-stat"><strong>25+</strong><span>Management roles</span></div>
                              <div className="guide-stat"><strong>29</strong><span>Industry templates</span></div>
                              <div className="guide-stat"><strong>500+</strong><span>Dashboard tiles</span></div>
                              <div className="guide-stat"><strong>350+</strong><span>Role flag scenarios</span></div>
                          </div>
                          <div className="guide-card-grid">
                              <div className="guide-card">
                                  <h4>Who is this for?</h4>
                                  <p>Operations managers, finance teams, sales leaders, warehouse staff, and executives who need actionable Odoo dashboards without custom development.</p>
                              </div>
                              <div className="guide-card">
                                  <h4>What you can do</h4>
                                  <p>Create role boards, filter by date and company, drag/resize tiles, drill into records, mute flags, restrict access, and track changes in the Activity Log.</p>
                              </div>
                          </div>
                      </section>
                      <section id="quick-start">
                          <h2>Quick Start &mdash; Create Your First Dashboard</h2>

                          <h3>Option A: Launch Wizard (recommended)</h3>
                          <ol className="module-guide-steps">
                              <li>Go to <strong>Dashboards &rarr; Launch Wizard</strong>.</li>
                              <li>Select your <strong>Industry</strong> (e.g. Retail &amp; E-commerce, Manufacturing, IT &amp; SaaS).</li>
                              <li>Select your <strong>Role</strong> (e.g. CEO / Owner, Sales Manager, Warehouse Manager).</li>
                              <li>Review the suggested <strong>Template</strong> and <strong>Dashboard Name</strong> (auto-filled from role + industry).</li>
                              <li>Optionally enable <strong>Restrict access now</strong> and pick Allowed Users or Groups.</li>
                              <li>Click <strong>Create &amp; Open</strong> &mdash; your board opens immediately with KPI tiles and charts.</li>
                          </ol>
                          <p className="guide-caption">Launch Wizard &mdash; pick industry, role, template, and optional access in one form.</p>
                          <img className="guide-shot" src="images/shot_wizard.png" alt="Launch Dashboard wizard" />

                          <h3>Option B: Template Gallery</h3>
                          <ol>
                              <li>Go to <strong>Dashboards &rarr; Template Gallery</strong>.</li>
                              <li>Filter by industry pill (Retail, Manufacturing, Logistics, etc.).</li>
                              <li>Click a template card to preview tiles included.</li>
                              <li>Click <strong>Use Template</strong> to create a new board from it.</li>
                          </ol>
                          <p className="guide-caption">Template Gallery &mdash; industry filters and one-click board creation.</p>
                          <img className="guide-shot" src="images/shot_templates.png" alt="Template Gallery" />

                          <h3>After creation</h3>
                          <ul>
                              <li>Set <strong>Flag Business Type</strong> on the board (Dashboard form &rarr; Display) so Role Flag Watch matches your industry.</li>
                              <li>Bookmark frequently used boards from the toolbar (<kbd>Bookmark</kbd> icon).</li>
                              <li>Assign additional users under <strong>Access Rights</strong> if the board should be private to a team.</li>
                          </ul>
                      </section>

                      <p className="guide-collapse-note">Most sections below are collapsed to keep this page short. Click a heading to expand details, or use <strong>On this page</strong>.</p>


  <details className="guide-collapse" id="requirements">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Requirements</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <table className="guide-table">
                              <tr><th>Item</th><th>Details</th></tr>
                              <tr><td>Odoo version</td><td>19.0 (Community or Enterprise)</td></tr>
                              <tr><td>Hosting</td><td>Odoo Online, Odoo.sh, or On Premise</td></tr>
                              <tr><td>Core dependencies</td><td><code>base</code>, <code>web</code>, <code>mail</code> (Discuss)</td></tr>
                              <tr><td>Optional Odoo apps</td><td>Sales, CRM, Accounting, Inventory, MRP, Project, Helpdesk &mdash; tiles adapt to what you have installed</td></tr>
                              <tr><td>Technical name</td><td><code>logic_dashboard_suite</code></td></tr>
                              <tr><td>License</td><td>OPL-1</td></tr>
                          </table>
                          <div className="guide-note">
                              <strong>Note:</strong> Some KPI tiles show zero or empty states until the related Odoo app is installed and has data. Use <em>Use sample / empty-safe layout</em> in the Launch Wizard when testing on a fresh database.
                          </div>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="installation">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Installation &amp; Access Setup</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <ol className="module-guide-steps">
                              <li>
                                  <strong>Install the module</strong>
                                  <p>Copy the <code>logic_dashboard_suite</code> folder into your Odoo addons path, update the Apps list, search for <strong>Logic Dashboard Suite</strong>, and click Install.</p>
                              </li>
                              <li>
                                  <strong>Assign security groups</strong>
                                  <p>Go to <strong>Settings &rarr; Users &rarr; [User] &rarr; Access Rights</strong>. Under <em>Logic Dashboard Suite</em> assign:</p>
                                  <ul>
                                      <li><strong>Manager</strong> &mdash; full configuration, all boards, Activity Log, Role Flag settings</li>
                                      <li><strong>User</strong> &mdash; open boards they are allowed to see; edit layout when permitted</li>
                                  </ul>
                                  <p>Admins are assigned Manager by default.</p>
                              </li>
                              <li>
                                  <strong>Open the app</strong>
                                  <p>After install, the <strong>Dashboards</strong> app appears in the main Odoo menu (teal icon). Dashboard Users and Managers both see Home, My Dashboards, Launch Wizard, and Template Gallery.</p>
                              </li>
                              <li>
                                  <strong>Create your first board</strong>
                                  <p>Use <strong>Dashboards &rarr; Launch Wizard</strong> (fastest) or browse <strong>Template Gallery</strong>. See <a href="#quick-start">Quick Start</a> below.</p>
                              </li>
                          </ol>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="navigation">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Navigation &amp; Menus</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <p>The main <strong>Dashboards</strong> menu is organized as follows:</p>
                          <table className="guide-table">
                              <tr><th>Menu</th><th>Who</th><th>Purpose</th></tr>
                              <tr><td><strong>Home</strong></td><td>All users</td><td>Gallery of recent and bookmarked boards, role packs, search</td></tr>
                              <tr><td><strong>My Dashboards</strong></td><td>All users</td><td>Kanban/list of boards you can access &mdash; open any board in one click</td></tr>
                              <tr><td><strong>Launch Wizard</strong></td><td>All users</td><td>Step-by-step: pick industry + role &rarr; create board</td></tr>
                              <tr><td><strong>Template Gallery</strong></td><td>All users</td><td>Browse industry pills and ready templates</td></tr>
                              <tr><td colSpan="3" style={{ background: 'rgba(var(--primary-color-rgb),0.06)', fontWeight: '600' }}>Configuration (Managers only)</td></tr>
                              <tr><td>Dashboard Manager</td><td>Manager</td><td>Full list/kanban of all boards; duplicate, export, access</td></tr>
                              <tr><td>Folders</td><td>Manager</td><td>Group boards on the Home screen</td></tr>
                              <tr><td>Dashboard Items</td><td>Manager</td><td>Master list of all tiles across boards</td></tr>
                              <tr><td>Datasets</td><td>Manager</td><td>Reusable data definitions for advanced tiles</td></tr>
                              <tr><td>Templates</td><td>Manager</td><td>Manage role and industry templates</td></tr>
                              <tr><td>Role Flag Watch</td><td>Manager</td><td>Global flag settings and default business type</td></tr>
                              <tr><td>Role Flags</td><td>Manager</td><td>Open/active business warnings</td></tr>
                              <tr><td>Muted Flag Scenarios</td><td>Manager</td><td>Scenarios you chose to silence</td></tr>
                              <tr><td>Flag Scenario Catalog</td><td>Manager</td><td>Browse all 350+ warning scenarios</td></tr>
                              <tr><td>Activity Log</td><td>Manager</td><td>Audit trail &mdash; who changed what</td></tr>
                              <tr><td>Support / SLA</td><td>Manager</td><td>Support contact and SLA settings</td></tr>
                              <tr><td>AI Settings</td><td>Manager</td><td>Configure AI provider for Generate Items / Ask Dashboard</td></tr>
                          </table>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="screenshots">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Screenshots Walkthrough</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <p>Real UI from Logic Dashboard Suite on Odoo 19.</p>

                          <h3>Dashboard Home</h3>
                          <p className="guide-caption">Recent boards, role packs, folders, and search &mdash; your starting point every morning.</p>
                          <img className="guide-shot" src="images/shot_home.png" alt="Dashboard Home" />

                          <h3>CEO / Owner Role KPIs</h3>
                          <p className="guide-caption">Colour KPI tiles, date filters, health score, and Role Flag Watch blink count in the toolbar.</p>
                          <img className="guide-shot" src="images/shot_ceo_board.png" alt="CEO Owner dashboard" />

                          <h3>Sales Dashboard with Charts</h3>
                          <p className="guide-caption">Revenue KPIs plus bar charts &mdash; filters, flags, and edit controls in the toolbar.</p>
                          <img className="guide-shot" src="images/shot_dashboard.png" alt="Sales dashboard with charts" />

                          <h3>Dashboard Manager</h3>
                          <p className="guide-caption">Kanban grouped by role pack &mdash; open, duplicate, or configure any board.</p>
                          <img className="guide-shot" src="images/shot_manager.png" alt="Dashboard Manager kanban" />

                          <h3>Role Flags (active warnings)</h3>
                          <p className="guide-caption">Open flags with tier, change %, and linked dashboard &mdash; act before issues grow.</p>
                          <img className="guide-shot" src="images/shot_role_flags.png" alt="Role Flags list" />

                          <h3>Flag Scenario Catalog</h3>
                          <p className="guide-caption">350+ scenarios browsable by role, industry, tier, and cadence.</p>
                          <img className="guide-shot" src="images/shot_flag_catalog.png" alt="Flag Scenario Catalog" />
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="using-dashboards">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Using Dashboards Day to Day</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">

                          <h3>Toolbar controls</h3>
                          <p>When a board is open, the top toolbar provides everything you need for daily operations:</p>
                          <table className="guide-table guide-toolbar-table">
                              <tr><th>Control</th><th>What it does</th></tr>
                              <tr><td>Layout tabs</td><td>Switch between pages on multi-page boards; add pages in Edit mode</td></tr>
                              <tr><td>Date chips / calendar</td><td>Quick presets (Today, This Week, This Month, This Quarter, Custom, etc.)</td></tr>
                              <tr><td>Dark mode</td><td>Toggle light/dark theme for the board</td></tr>
                              <tr><td>RTL / LTR</td><td>Switch reading direction for Arabic and other RTL locales</td></tr>
                              <tr><td>TV Mode</td><td>Fullscreen-friendly layout for wall displays and war rooms</td></tr>
                              <tr><td>Support / SLA</td><td>Open support contact panel</td></tr>
                              <tr><td>Flag (blink)</td><td>Open Role Flag Watch panel &mdash; badge shows count of open flags</td></tr>
                              <tr><td>Currency (Cur)</td><td>Display currency for monetary KPIs</td></tr>
                              <tr><td>Share link</td><td>Copy internal link to this board with current filters</td></tr>
                              <tr><td>Refresh</td><td>Reload all tile data</td></tr>
                              <tr><td>Bookmark</td><td>Pin board to Home for quick access</td></tr>
                              <tr><td>AI menu</td><td>Generate Items, Generate Full Dashboard, Ask Dashboard (when AI is configured)</td></tr>
                              <tr><td>Edit / Done</td><td>Enter layout edit mode &mdash; drag, resize, add tiles</td></tr>
                              <tr><td>More (&vellip;)</td><td>Apply template, print, export PDF, import/export JSON, alerts, delete</td></tr>
                          </table>

                          <h3>Global filters</h3>
                          <p>Below the toolbar, use predefined filter chips, <strong>My Company</strong>, and <strong>My Records</strong> to narrow data across all tiles at once. Click <strong>Clear</strong> to reset.</p>

                          <h3>Edit mode &mdash; layout &amp; tiles</h3>
                          <ol>
                              <li>Click <strong>Edit</strong> in the toolbar.</li>
                              <li>Drag tiles to rearrange; drag corners to resize.</li>
                              <li>Click <strong>+</strong> to add a new item, or click a tile to open its editor.</li>
                              <li>Click <strong>Done</strong> when finished &mdash; layout is saved automatically.</li>
                          </ol>
                          <div className="guide-tip">
                              <strong>Tip:</strong> Use TV Mode on a large monitor for stand-ups. Combine with auto-refresh (set per board in Dashboard Manager) for live ops walls.
                          </div>

                          <h3>Drill down into data</h3>
                          <p>Click most KPI tiles and chart segments to open the underlying Odoo list view (orders, invoices, stock moves, etc.). This lets you move from metric to action in one click.</p>

                          <h3>Multi-page layouts</h3>
                          <p>Boards can have multiple layout pages (tabs). Use pages to separate Overview vs Detail, or by department. Manage pages from the board toolbar (Edit mode) or from the dashboard form under <strong>Layouts / Pages</strong>.</p>

                          <h3>Access control</h3>
                          <p>From <strong>Configuration &rarr; Dashboard Manager</strong>, open a board and go to the <strong>Access Rights</strong> tab:</p>
                          <ul>
                              <li>Leave Allowed Users and Groups empty &rarr; any Dashboard User can open the board</li>
                              <li>Set specific users or groups &rarr; only they (plus creator and Managers) can access</li>
                          </ul>
                          <p className="guide-caption">Concept: governed access and Activity Log for accountability.</p>
                          <img className="guide-shot" src="images/04_access_activity.png" alt="Access control and activity log concept" />
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="role-flags">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Role Flag Watch</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <p>
                              Role Flag Watch is the proactive warning system built into Logic Dashboard Suite. It monitors hundreds of business scenarios (cash collection drop, stockout risk, overdue CAPA, SLA drift, etc.) and surfaces them on dashboards where managers can act.
                          </p>
                          <p className="guide-caption">Role Flag Watch concept &mdash; warnings by role and industry.</p>
                          <img className="guide-shot" src="images/02_role_flag_watch.png" alt="Role Flag Watch concept" />

                          <h3>How flags appear on a board</h3>
                          <ol>
                              <li>Set <strong>Flag Business Type</strong> on the dashboard (matches your industry: retail, manufacturing, logistics, etc.).</li>
                              <li>When a matching scenario triggers, the <strong>flag icon</strong> in the toolbar blinks with a badge count.</li>
                              <li>Click the flag to open the panel &mdash; review tier, change %, description, and linked records.</li>
                              <li>Navigate to the related dashboard or mute the scenario if it is not relevant.</li>
                          </ol>

                          <h3>Managing flags (Managers)</h3>
                          <table className="guide-table">
                              <tr><th>Screen</th><th>Use for</th></tr>
                              <tr><td>Configuration &rarr; Role Flag Watch</td><td>Global defaults, enable/disable watch, default industry</td></tr>
                              <tr><td>Configuration &rarr; Role Flags</td><td>All currently open flags across the company</td></tr>
                              <tr><td>Configuration &rarr; Muted Flag Scenarios</td><td>Scenarios you silenced (per user or globally)</td></tr>
                              <tr><td>Configuration &rarr; Flag Scenario Catalog</td><td>Browse all 350+ scenarios before they fire</td></tr>
                          </table>

                          <h3>Flag tiers</h3>
                          <p>Scenarios are classified by severity tier (e.g. watch, warning, critical). Higher tiers indicate issues that need faster attention. Each flag shows how much the underlying metric changed versus its baseline.</p>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="configuration">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Configuration Guide (Managers)</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">

                          <h3>Dashboard Manager</h3>
                          <p>Central place to create, duplicate, archive, and export boards. Key form fields:</p>
                          <ul>
                              <li><strong>Basic Info</strong> &mdash; name, menu pin, folder, company, active</li>
                              <li><strong>Display</strong> &mdash; theme, Flag Business Type, refresh interval</li>
                              <li><strong>Access Rights</strong> &mdash; allowed users and groups</li>
                              <li><strong>Items</strong> &mdash; all tiles on this board</li>
                              <li><strong>Layouts / Pages</strong> &mdash; multi-tab structure</li>
                              <li><strong>Email Report</strong> &mdash; scheduled KPI digest via Discuss</li>
                          </ul>

                          <h3>Folders</h3>
                          <p>Organize boards on the Home screen (e.g. "Executive Pack", "Sales Pack"). The Launch Wizard can auto-create folders per role.</p>

                          <h3>Dashboard Items (advanced)</h3>
                          <p>Power users can edit tile definitions directly: chart type, domain filter, measure field, colours, and list columns. Most users never need this &mdash; Edit mode on the board is enough.</p>

                          <h3>AI Settings</h3>
                          <p>Configure your AI provider API key to unlock:</p>
                          <ul>
                              <li><strong>Generate Items</strong> &mdash; AI suggests new tiles for the current board</li>
                              <li><strong>Generate Full Dashboard</strong> &mdash; AI builds a board from a prompt</li>
                              <li><strong>Ask Dashboard</strong> &mdash; natural-language Q&amp;A over board data</li>
                          </ul>

                          <h3>Activity Log</h3>
                          <p>Every significant change (board created, tile edited, access updated) is recorded with user and timestamp. Use this for governance and troubleshooting "who changed my board?"</p>

                          <h3>Import / Export</h3>
                          <p>Export a board as JSON from the toolbar menu or Dashboard Manager form. Import on another database to clone layouts and tile definitions. Useful for staging &rarr; production moves.</p>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="visualizations">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Visualization Types</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <p>Logic Dashboard Suite includes <strong>19 item types</strong> for KPIs, trends, and operational lists:</p>
                          <p className="guide-caption">Chart and tile types available on every board.</p>
                          <img className="guide-shot" src="images/03_visualizations.png" alt="Visualization types" />

                          <div className="guide-pill-row">
                              <span className="guide-pill">KPI Tile</span>
                              <span className="guide-pill">Bar / Horizontal Bar</span>
                              <span className="guide-pill">Line / Area</span>
                              <span className="guide-pill">Pie / Doughnut</span>
                              <span className="guide-pill">Funnel</span>
                              <span className="guide-pill">Radar / Radial</span>
                              <span className="guide-pill">Polar / Scatter</span>
                              <span className="guide-pill">Flower / Bullet</span>
                              <span className="guide-pill">Semi-Pie</span>
                              <span className="guide-pill">List / List 2</span>
                              <span className="guide-pill">To-do Checklist</span>
                              <span className="guide-pill">Map</span>
                          </div>

                          <h3>Roles &amp; industries covered</h3>
                          <p className="guide-caption">Prebuilt boards tailored to job function.</p>
                          <img className="guide-shot" src="images/01_role_boards.png" alt="Role-based dashboard boards" />

                          <h4>Management roles (sample)</h4>
                          <div className="guide-pill-row">
                              <span className="guide-pill">CEO / Owner</span>
                              <span className="guide-pill">COO</span>
                              <span className="guide-pill">CFO</span>
                              <span className="guide-pill">Sales Manager</span>
                              <span className="guide-pill">CRM Manager</span>
                              <span className="guide-pill">Accountant</span>
                              <span className="guide-pill">Purchase</span>
                              <span className="guide-pill">Warehouse</span>
                              <span className="guide-pill">Inventory Planner</span>
                              <span className="guide-pill">Manufacturing</span>
                              <span className="guide-pill">Quality</span>
                              <span className="guide-pill">Project Manager</span>
                              <span className="guide-pill">HR</span>
                              <span className="guide-pill">Support</span>
                              <span className="guide-pill">+ more</span>
                          </div>

                          <h4>Industries (29 keys)</h4>
                          <p>Retail, Wholesale, Manufacturing, Automotive, Construction, Agriculture, Food &amp; Beverage, Fashion, Beauty, Healthcare, Pharmaceutical, Finance, Insurance, Education, Real Estate, Logistics, Travel, Hospitality, IT &amp; SaaS, Telecom, Energy, Mining, Professional Services, Public Sector, NGO, Media, Sports, Legal, Aerospace &mdash; and extensible per board.</p>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="troubleshooting">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Troubleshooting</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">
                          <table className="guide-table">
                              <tr><th>Issue</th><th>Solution</th></tr>
                              <tr>
                                  <td>I don't see the Dashboards app</td>
                                  <td>Ask an admin to assign <strong>Logic Dashboard Suite &rarr; User</strong> (or Manager) on your user record.</td>
                              </tr>
                              <tr>
                                  <td>Board shows all zeros</td>
                                  <td>Install the related Odoo app (Sales, Accounting, Stock&hellip;). Check the date filter. On empty DBs, recreate with <em>Use sample / empty-safe layout</em>.</td>
                              </tr>
                              <tr>
                                  <td>I can't see a specific board</td>
                                  <td>Board may be restricted &mdash; check Access Rights. Managers see all boards; Users only see allowed boards.</td>
                              </tr>
                              <tr>
                                  <td>Flags never appear</td>
                                  <td>Set <strong>Flag Business Type</strong> on the board. Confirm Role Flag Watch is enabled in Configuration. Some scenarios need historical data.</td>
                              </tr>
                              <tr>
                                  <td>Layout changes not saved</td>
                                  <td>Click <strong>Done</strong> to exit Edit mode. Ensure you have write access to the board.</td>
                              </tr>
                              <tr>
                                  <td>AI features unavailable</td>
                                  <td>Configure API key under <strong>Configuration &rarr; AI Settings</strong>.</td>
                              </tr>
                              <tr>
                                  <td>Dark mode text hard to read</td>
                                  <td>Toggle dark mode off/on. Suite includes contrast fixes for Odoo dark theme &mdash; update to latest version if issue persists.</td>
                              </tr>
                          </table>
                      
                          </div>
                      </details>

                      <details className="guide-collapse" id="faq">
                          <summary className="guide-collapse-summary"><span className="guide-collapse-title">Frequently Asked Questions</span><span className="guide-collapse-hint">Show</span></summary>
                          <div className="guide-collapse-body">

                          <div className="guide-faq-item">
                              <strong>Is coding required?</strong>
                              <p>No. Use the Launch Wizard and Template Gallery. Managers can refine tiles from the UI in Edit mode.</p>
                          </div>
                          <div className="guide-faq-item">
                              <strong>Community vs Enterprise?</strong>
                              <p>Both supported on Odoo 19. Some tiles depend on Enterprise-only apps; those simply show empty until the app is available.</p>
                          </div>
                          <div className="guide-faq-item">
                              <strong>Can I customize after using a template?</strong>
                              <p>Yes &mdash; resize, rearrange, add/remove tiles, change date defaults, mute flags, and restrict access per team.</p>
                          </div>
                          <div className="guide-faq-item">
                              <strong>Multi-company?</strong>
                              <p>Boards can be company-specific. Use <strong>My Company</strong> filter on the board for single-company views.</p>
                          </div>
                          <div className="guide-faq-item">
                              <strong>Email reports?</strong>
                              <p>Enable <strong>Email Report</strong> on a dashboard form to send scheduled KPI digests via Discuss.</p>
                          </div>
                          <div className="guide-faq-item">
                              <strong>Need custom development?</strong>
                              <p>Contact <a href="mailto:support@logiclayerhq.com">support@logiclayerhq.com</a> or visit <a href="https://logiclayerhq.com">logiclayerhq.com</a> for paid customization.</p>
                          </div>
                      
                          </div>
                      </details>

                      <section id="support">
                          <div className="guide-support-banner">
                              <h2>Free 90 Days Support</h2>
                              <p>Free support for questions, setup guidance, and bug fixes related to this module (excluding data recovery and custom development) from the purchase date.</p>
                              <p style={{ margin: '16px 0 0' }}>
                                  <strong>Publisher:</strong> LogicDashboardSuite<br />
                                  <strong>Website:</strong> <a href="https://logiclayerhq.com">https://logiclayerhq.com</a><br />
                                  <strong>Email:</strong> <a href="mailto:support@logiclayerhq.com">support@logiclayerhq.com</a>
                              </p>
                          </div>
                          <div className="module-guide-actions">
                              <Link to="/odoo-modules#modules" className="btn btn-outline">Back to modules</Link>
                              <Link to="/#contact" className="btn btn-primary">Request customization</Link>
                          </div>
                          <p style={{ marginTop: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              Module: <code>logic_dashboard_suite</code> &middot; Version 19.0.2.23.2 &middot; OPL-1 License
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

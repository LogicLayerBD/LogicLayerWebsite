import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = path.join(ROOT, 'src', 'pages');

const EXPECTED = [
  'HomePage.jsx',
  'CaseStudiesPage.jsx',
  'DocumentationPage.jsx',
  'OdooModulesPage.jsx',
  'PrivacyPolicyPage.jsx',
  'TermsOfServicePage.jsx',
  'services/AiPage.jsx',
  'services/CustomPage.jsx',
  'services/DesignPage.jsx',
  'services/ErpPage.jsx',
  'services/MvpPage.jsx',
  'services/OdooPage.jsx',
  'products/FleetPulsePage.jsx',
  'products/School360Page.jsx',
  'odoo-modules/LogicDashboardSuitePage.jsx',
  'odoo-modules/UaeDistributionPage.jsx',
  'DhakaPage.jsx',
  'index.js',
];

const issues = [];

for (const rel of EXPECTED) {
  const f = path.join(PAGES, rel);
  if (!fs.existsSync(f)) {
    issues.push(`MISSING: ${rel}`);
    continue;
  }
  if (rel === 'index.js') continue;
  const t = fs.readFileSync(f, 'utf8');
  const fullRel = `src/pages/${rel}`;

  if (!/export default function \w+/.test(t)) {
    issues.push(`${fullRel}: missing default function export`);
  }

  const openLink = (t.match(/<Link\b/g) || []).length;
  const closeLink = (t.match(/<\/Link>/g) || []).length;
  if (openLink !== closeLink) {
    issues.push(`${fullRel}: Link mismatch open=${openLink} close=${closeLink}`);
  }

  const htmlHrefs = [...t.matchAll(/\b(?:to|href)=["']([^"']*\.html[^"']*)["']/g)].map(
    (m) => m[1]
  );
  if (htmlHrefs.length) {
    issues.push(`${fullRel}: leftover .html -> ${[...new Set(htmlHrefs)].join(', ')}`);
  }

  if (/(["'(])(?!\/)(?:\.\.\/)*attached_assets\//.test(t)) {
    issues.push(`${fullRel}: non-absolute attached_assets`);
  }

  if (/\sclass=/.test(t)) issues.push(`${fullRel}: leftover class=`);
  if (/\sfor=/.test(t) && !/\shtmlFor=/.test(t.replace(/\sfor=/g, ''))) {
    // only flag bare for=
    if (/\sfor="/.test(t)) issues.push(`${fullRel}: leftover for=`);
  }

  for (const tag of ['img', 'br', 'hr', 'input']) {
    const bad = [...t.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'g'))].filter(
      (m) => !m[0].endsWith('/>')
    );
    if (bad.length) issues.push(`${fullRel}: unclosed <${tag}> x${bad.length}`);
  }

  if (/<link\s+to=/.test(t)) {
    issues.push(`${fullRel}: corrupted <link to=`);
  }

  if (/<script\b/i.test(t)) {
    issues.push(`${fullRel}: leftover <script>`);
  }

  for (const tag of ['section', 'main', 'div', 'form', 'ul', 'ol', 'li', 'p', 'article', 'aside', 'nav']) {
    const open = (t.match(new RegExp(`<${tag}\\b`, 'g')) || []).length;
    const close = (t.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (open !== close) {
      issues.push(`${fullRel}: <${tag}> imbalance open=${open} close=${close}`);
    }
  }

  // Unescaped JSX expression braces in text are hard; flag obvious `{` not in style/js
  // Skip style={{ }} and template in Dhaka
}

console.log(issues.length ? issues.join('\n') : 'No issues found');
console.log(`Checked ${EXPECTED.length} expected files`);

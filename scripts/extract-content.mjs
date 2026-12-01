import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'src', 'content');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.join(outDir, 'services'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'products'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'odoo-modules'), { recursive: true });

const pages = [
  { src: 'index.html', out: 'home.html' },
  { src: 'case-studies.html', out: 'case-studies.html' },
  { src: 'documentation.html', out: 'documentation.html' },
  { src: 'odoo-modules.html', out: 'odoo-modules.html' },
  { src: 'privacy-policy.html', out: 'privacy-policy.html' },
  { src: 'terms-of-service.html', out: 'terms-of-service.html' },
  { src: 'services-ai.html', out: 'services/ai.html' },
  { src: 'services-custom.html', out: 'services/custom.html' },
  { src: 'services-design.html', out: 'services/design.html' },
  { src: 'services-erp.html', out: 'services/erp.html' },
  { src: 'services-mvp.html', out: 'services/mvp.html' },
  { src: 'services-odoo.html', out: 'services/odoo.html' },
  { src: 'products/fleetpulse.html', out: 'products/fleetpulse.html' },
  { src: 'products/school-360.html', out: 'products/school-360.html' },
  { src: 'odoo-modules/logic-dashboard-suite.html', out: 'odoo-modules/logic-dashboard-suite.html' },
  { src: 'odoo-modules/uae-distribution.html', out: 'odoo-modules/uae-distribution.html' },
  { src: 'dhaka/index.html', out: 'dhaka.html' },
];

function extractBody(html) {
  // Prefer content between mobile menu overlay and footer
  const footerIdx = html.search(/<footer[\s>]/i);
  let slice = footerIdx >= 0 ? html.slice(0, footerIdx) : html;

  const overlayClose = slice.lastIndexOf('</div>\n\n<section');
  const overlayClose2 = slice.lastIndexOf('</div>\r\n\r\n<section');
  const overlayClose3 = slice.lastIndexOf('</div>\n\n<main');
  const markers = [overlayClose, overlayClose2, overlayClose3].filter((i) => i >= 0);
  if (markers.length) {
    const start = Math.max(...markers) + '</div>'.length;
    slice = slice.slice(start);
  } else {
    // Fallback: after first mobile-menu-overlay block
    const m = slice.match(/<div class="mobile-menu-overlay"[\s\S]*?<\/div>\s*<\/div>/i);
    if (m) slice = slice.slice(slice.indexOf(m[0]) + m[0].length);
    else {
      const body = slice.match(/<body[^>]*>([\s\S]*)/i);
      if (body) {
        slice = body[1];
        slice = slice.replace(/<header[\s\S]*?<\/header>/i, '');
        slice = slice.replace(/<div class="mobile-menu-overlay"[\s\S]*?<\/div>\s*<\/div>/i, '');
      }
    }
  }

  // Drop trailing scripts
  slice = slice.replace(/<script[\s\S]*?<\/script>/gi, '');

  // Normalize asset paths to public root
  slice = slice
    .replace(/(src|href)=["'](?!https?:|\/\/|#|mailto:|tel:|\/)([^"']+)["']/gi, (_, attr, val) => {
      if (val.startsWith('attached_assets/') || val.startsWith('odoo-modules/images/') || val.startsWith('dhaka/')) {
        return `${attr}="/${val}"`;
      }
      if (val.startsWith('../attached_assets/')) {
        return `${attr}="/${val.replace(/^\.\.\//, '')}"`;
      }
      return `${attr}="${val}"`;
    })
    .replace(/url\((['"]?)(?!https?:|\/)(attached_assets\/[^)'"]+)\1\)/gi, 'url(/$2)');

  return slice.trim() + '\n';
}

for (const page of pages) {
  const legacyPath = path.join(root, 'legacy', page.src);
  const rootPath = path.join(root, page.src);
  const bakPath = path.join(root, `${page.src}.bak-original`);
  const srcPath = [legacyPath, bakPath, rootPath].find((p) => fs.existsSync(p));
  if (!srcPath) {
    console.warn('missing', page.src);
    continue;
  }
  console.log('source', page.src, '<-', path.relative(root, srcPath));
  const html = fs.readFileSync(srcPath, 'utf8');
  const content = extractBody(html);
  const outPath = path.join(outDir, page.out);
  fs.writeFileSync(outPath, content, 'utf8');
  console.log('wrote', page.out, `(${content.length} chars)`);
}

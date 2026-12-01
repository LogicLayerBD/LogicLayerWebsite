import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');
// Parent Vite scaffold moved static HTML under legacy/
const HTML_ROOT = fs.existsSync(path.join(ROOT, 'legacy', 'index.html'))
  ? path.join(ROOT, 'legacy')
  : ROOT;

const LINK_MAP = [
  [/products\/fleetpulse\.html/g, '/products/fleetpulse'],
  [/products\/school-360\.html/g, '/products/school-360'],
  [/odoo-modules\/logic-dashboard-suite\.html/g, '/odoo-modules/logic-dashboard-suite'],
  [/odoo-modules\/uae-distribution\.html/g, '/odoo-modules/uae-distribution'],
  [/services-ai\.html/g, '/services/ai'],
  [/services-custom\.html/g, '/services/custom'],
  [/services-design\.html/g, '/services/design'],
  [/services-erp\.html/g, '/services/erp'],
  [/services-mvp\.html/g, '/services/mvp'],
  [/services-odoo\.html/g, '/services/odoo'],
  [/case-studies\.html/g, '/case-studies'],
  [/documentation\.html/g, '/documentation'],
  [/odoo-modules\.html/g, '/odoo-modules'],
  [/privacy-policy\.html/g, '/privacy-policy'],
  [/terms-of-service\.html/g, '/terms-of-service'],
  [/fleetpulse\.html/g, '/products/fleetpulse'],
  [/school-360\.html/g, '/products/school-360'],
  [/logic-dashboard-suite\.html/g, '/odoo-modules/logic-dashboard-suite'],
  [/uae-distribution\.html/g, '/odoo-modules/uae-distribution'],
  [/dhaka\/index\.html/g, '/dhaka'],
  [/dhaka\//g, '/dhaka'],
  [/index\.html/g, '/'],
];

const PAGES = [
  {
    html: 'index.html',
    out: 'HomePage.jsx',
    name: 'HomePage',
    stripScripts: true,
  },
  {
    html: 'case-studies.html',
    out: 'CaseStudiesPage.jsx',
    name: 'CaseStudiesPage',
  },
  {
    html: 'documentation.html',
    out: 'DocumentationPage.jsx',
    name: 'DocumentationPage',
  },
  {
    html: 'odoo-modules.html',
    out: 'OdooModulesPage.jsx',
    name: 'OdooModulesPage',
  },
  {
    html: 'privacy-policy.html',
    out: 'PrivacyPolicyPage.jsx',
    name: 'PrivacyPolicyPage',
  },
  {
    html: 'terms-of-service.html',
    out: 'TermsOfServicePage.jsx',
    name: 'TermsOfServicePage',
  },
  {
    html: 'services-ai.html',
    out: 'services/AiPage.jsx',
    name: 'AiPage',
  },
  {
    html: 'services-custom.html',
    out: 'services/CustomPage.jsx',
    name: 'CustomPage',
  },
  {
    html: 'services-design.html',
    out: 'services/DesignPage.jsx',
    name: 'DesignPage',
  },
  {
    html: 'services-erp.html',
    out: 'services/ErpPage.jsx',
    name: 'ErpPage',
  },
  {
    html: 'services-mvp.html',
    out: 'services/MvpPage.jsx',
    name: 'MvpPage',
  },
  {
    html: 'services-odoo.html',
    out: 'services/OdooPage.jsx',
    name: 'OdooPage',
  },
  {
    html: 'products/fleetpulse.html',
    out: 'products/FleetPulsePage.jsx',
    name: 'FleetPulsePage',
  },
  {
    html: 'products/school-360.html',
    out: 'products/School360Page.jsx',
    name: 'School360Page',
  },
  {
    html: 'odoo-modules/logic-dashboard-suite.html',
    out: 'odoo-modules/LogicDashboardSuitePage.jsx',
    name: 'LogicDashboardSuitePage',
  },
  {
    html: 'odoo-modules/uae-distribution.html',
    out: 'odoo-modules/UaeDistributionPage.jsx',
    name: 'UaeDistributionPage',
  },
  {
    html: 'dhaka/index.html',
    out: 'DhakaPage.jsx',
    name: 'DhakaPage',
    isDhaka: true,
  },
];

function extractContent(html, opts = {}) {
  if (opts.isDhaka) {
    // Standalone page: keep page-specific header + body, drop only the closing footer.
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    let body = bodyMatch ? bodyMatch[1] : html;
    const footerIdx = body.search(/<footer\b/i);
    if (footerIdx !== -1) {
      body = body.slice(0, footerIdx);
    }
    return body.trim();
  }

  const overlayClose = html.match(
    /<div\s+class="mobile-menu-overlay"[^>]*>[\s\S]*?<\/div>\s*<\/div>/i
  );
  let startIdx;
  if (overlayClose) {
    startIdx = overlayClose.index + overlayClose[0].length;
  } else {
    const bodyMatch = html.match(/<body[^>]*>/i);
    startIdx = bodyMatch ? bodyMatch.index + bodyMatch[0].length : 0;
  }

  const footerMatch = html.slice(startIdx).search(/<footer\b/i);
  let content =
    footerMatch === -1
      ? html.slice(startIdx)
      : html.slice(startIdx, startIdx + footerMatch);

  if (opts.stripScripts) {
    content = content.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  }

  // Drop leftover whatsapp / toast if somehow included
  content = content.replace(
    /<a\b[^>]*class="whatsapp-float"[^>]*>[\s\S]*?<\/a>/gi,
    ''
  );
  content = content.replace(
    /<div\b[^>]*id="toast"[^>]*>[\s\S]*?<\/div>\s*/gi,
    ''
  );

  return content.trim();
}

function rewriteAssetPaths(html) {
  return html
    .replace(/(["'(])(?:\.\.\/)+attached_assets\//g, '$1/attached_assets/')
    .replace(/(["'(])attached_assets\//g, '$1/attached_assets/')
    .replace(/(["'(])image_5\.png/g, '$1/dhaka/image_5.png');
}

function rewriteInternalHref(href) {
  const trimmed = href.trim();
  if (
    /^(https?:|mailto:|tel:|wa\.me|\/\/|#|javascript:)/i.test(trimmed) ||
    trimmed.startsWith('/')
  ) {
    // Absolute site paths already ok; hash-only stays as <a>
    return { kind: 'external', href: trimmed };
  }

  // Normalize ../ prefixes
  let h = trimmed.replace(/^(\.\.\/)+/, '');

  // Same-dir product/module links already handled via LINK_MAP patterns
  let hash = '';
  const hashIdx = h.indexOf('#');
  if (hashIdx !== -1) {
    hash = h.slice(hashIdx);
    h = h.slice(0, hashIdx);
  }

  let mapped = h;
  for (const [re, to] of LINK_MAP) {
    if (re.test(mapped)) {
      mapped = mapped.replace(re, to);
      break;
    }
  }
  // Reset lastIndex for global regexes
  for (const [re] of LINK_MAP) re.lastIndex = 0;

  // If still ends with .html, strip extension as fallback
  if (mapped.endsWith('.html')) {
    mapped = mapped.replace(/\.html$/, '');
    if (!mapped.startsWith('/')) mapped = '/' + mapped;
  }

  // index.html → /
  if (mapped === '/' || mapped === '') {
    return { kind: 'link', to: '/' + (hash || '') };
  }

  if (!mapped.startsWith('/')) mapped = '/' + mapped;
  return { kind: 'link', to: mapped + hash };
}

function convertAnchors(html) {
  // Convert <a href="..."> that are internal .html links to <Link to="...">
  return html.replace(/<a\b([^>]*)>/gi, (full, attrs) => {
    const hrefMatch = attrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i);
    if (!hrefMatch) return full;
    const href = hrefMatch[2];
    const result = rewriteInternalHref(href);

    if (result.kind === 'external') {
      // Keep as <a>, but still may rewrite relative asset-ish? no
      // Rewrite href if it was ../index.html style that should become /
      // rewriteInternalHref already returns external for #, http, mailto
      // But ../index.html returns link
      return full;
    }

    let newAttrs = attrs.replace(
      /\bhref\s*=\s*(["']).*?\1/i,
      `to="${result.to}"`
    );
    return `<Link${newAttrs}>`;
  }).replace(/<\/a>/gi, (match, offset, str) => {
    // This naive replace would convert ALL </a> including external.
    // We'll do a smarter pass instead.
    return match;
  });
}

/**
 * Smarter anchor conversion: walk <a>...</a> tags.
 */
function convertAnchorsSmart(html) {
  const parts = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let last = 0;
  let m;
  while ((m = re.exec(html)) !== null) {
    parts.push(html.slice(last, m.index));
    const attrs = m[1];
    const inner = m[2];
    const hrefMatch = attrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i);
    if (!hrefMatch) {
      parts.push(m[0]);
    } else {
      const result = rewriteInternalHref(hrefMatch[2]);
      if (result.kind === 'link') {
        let newAttrs = attrs.replace(
          /\bhref\s*=\s*(["']).*?\1/i,
          `to="${result.to}"`
        );
        parts.push(`<Link${newAttrs}>${inner}</Link>`);
      } else {
        // Possibly rewrite ../index.html#x that rewriteInternalHref marked external only for # alone
        // Also rewrite href values that still have .html for edge cases
        let newTag = m[0];
        if (
          /(?:\.\.\/)*(?:index|case-studies|documentation|odoo-modules|privacy-policy|terms-of-service|services-|products\/|odoo-modules\/|dhaka)/i.test(
            hrefMatch[2]
          ) &&
          !/^(https?:|mailto:|tel:)/i.test(hrefMatch[2]) &&
          hrefMatch[2].includes('.html')
        ) {
          const r2 = rewriteInternalHref(hrefMatch[2]);
          if (r2.kind === 'link') {
            let newAttrs = attrs.replace(
              /\bhref\s*=\s*(["']).*?\1/i,
              `to="${r2.to}"`
            );
            newTag = `<Link${newAttrs}>${inner}</Link>`;
          }
        }
        parts.push(newTag);
      }
    }
    last = m.index + m[0].length;
  }
  parts.push(html.slice(last));
  return parts.join('');
}

function htmlToJsxFragment(html) {
  let out = rewriteAssetPaths(html);
  out = convertAnchorsSmart(out);

  // class → className, for → htmlFor
  out = out.replace(/\sclass=/g, ' className=');
  out = out.replace(/\sfor=/g, ' htmlFor=');

  // Self-close void tags that are not already closed.
  // IMPORTANT: match lowercase tag names only so <Link> is not treated as <link>.
  const voids = [
    'img',
    'br',
    'hr',
    'input',
    'meta',
    'link',
    'source',
    'area',
    'base',
    'col',
    'embed',
    'param',
    'track',
    'wbr',
  ];
  for (const tag of voids) {
    const re = new RegExp(`<${tag}\\b([^>]*?)(?<!/)\\s*>`, 'g');
    out = out.replace(re, (full, attrs) => {
      if (/\/>\s*$/.test(full)) return full;
      return `<${tag}${attrs} />`;
    });
  }

  // Fix double spaces before />
  out = out.replace(/\s+\/>/g, ' />');

  // JSX does not allow unescaped < in text; leave as-is if from HTML entities

  // Convert HTML comments to JSX comments
  out = out.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

  // style="..." → style={{...}} for simple cases; keep string styles as dangerously? 
  // Convert inline style attributes to JSX objects when possible
  out = out.replace(/\sstyle="([^"]*)"/gi, (_, css) => {
    const obj = cssToJsxObject(css);
    return obj ? ` style={${obj}}` : ` style={{}} /* unparsed: ${css.replace(/\*\//g, '')} */`;
  });
  out = out.replace(/\sstyle='([^']*)'/gi, (_, css) => {
    const obj = cssToJsxObject(css);
    return obj ? ` style={${obj}}` : '';
  });

  // Boolean attributes that appear as bare (checked, disabled, required, selected, multiple, readonly, autofocus, autoplay, muted, loop, defer, async, open, hidden)
  // HTML like required without value is fine in JSX as required
  // But selected on option should be defaultValue on select preferably — leave as is; React warns but works with selected on option in some cases
  // Convert checked="" etc.
  out = out.replace(
    /\s(checked|disabled|required|selected|multiple|readOnly|readonly|autoFocus|autofocus|autoPlay|autoplay|muted|loop|defer|async|open|hidden|noValidate|novalidate|controls|default|reversed|scoped|seamless|itemScope|itemscope)(?:=(["'])\2)?(?=\s|>|\/)/gi,
    (match, name) => {
      const map = {
        readonly: 'readOnly',
        autofocus: 'autoFocus',
        autoplay: 'autoPlay',
        novalidate: 'noValidate',
        itemscope: 'itemScope',
      };
      const jsName = map[name.toLowerCase()] || name.toLowerCase();
      // keep camelCase specials
      const finalName =
        {
          readonly: 'readOnly',
          autofocus: 'autoFocus',
          autoplay: 'autoPlay',
          novalidate: 'noValidate',
          itemscope: 'itemScope',
        }[name.toLowerCase()] || name;
      return ` ${finalName}`;
    }
  );

  // tabindex → tabIndex, colspan → colSpan, rowspan → rowSpan, maxlength → maxLength, etc.
  const attrMap = {
    tabindex: 'tabIndex',
    colspan: 'colSpan',
    rowspan: 'rowSpan',
    maxlength: 'maxLength',
    minlength: 'minLength',
    cellpadding: 'cellPadding',
    cellspacing: 'cellSpacing',
    usemap: 'useMap',
    frameborder: 'frameBorder',
    contenteditable: 'contentEditable',
    crossorigin: 'crossOrigin',
    datetime: 'dateTime',
    formaction: 'formAction',
    formenctype: 'formEncType',
    formmethod: 'formMethod',
    formnovalidate: 'formNoValidate',
    formtarget: 'formTarget',
    marginheight: 'marginHeight',
    marginwidth: 'marginWidth',
    maxlength: 'maxLength',
    noreferrer: 'noReferrer',
    radiogroup: 'radioGroup',
    readonly: 'readOnly',
    rowspan: 'rowSpan',
    spellcheck: 'spellCheck',
    srcdoc: 'srcDoc',
    srclang: 'srcLang',
    srcset: 'srcSet',
    autocomplete: 'autoComplete',
    autofocus: 'autoFocus',
    autoplay: 'autoPlay',
    enctype: 'encType',
    hspace: 'hSpace',
    vspace: 'vSpace',
    acceptcharset: 'acceptCharset',
  };
  for (const [from, to] of Object.entries(attrMap)) {
    const re = new RegExp(`\\s${from}=`, 'gi');
    out = out.replace(re, ` ${to}=`);
  }

  // Fix &nbsp; and entities — leave them; JSX text supports them in some contexts but better as unicode or {'\u00a0'}
  // Actually in JSX, &amp; &mdash; &nbsp; &rarr; &middot; &copy; work inside text as HTML entities when using dangerouslySetInnerHTML only.
  // In JSX children text, HTML entities ARE decoded by the JSX transformer for known ones in React... 
  // Actually in React JSX, `&mdash;` in text content works and renders as —. Same for &amp; &nbsp; etc.
  // Keep entities as-is.

  return out;
}

function cssToJsxObject(css) {
  try {
    const decls = css
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);
    const pairs = [];
    for (const d of decls) {
      const idx = d.indexOf(':');
      if (idx === -1) continue;
      let prop = d.slice(0, idx).trim();
      let val = d.slice(idx + 1).trim();
      // camelCase
      prop = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      // quote value
      if (/^-?\d+(\.\d+)?(px|em|rem|%|vh|vw|s|ms)?$/.test(val) && !/^\d+$/.test(val) === false) {
        // keep as string always for safety except unitless numbers for known props
      }
      // Escape quotes in value
      val = val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      pairs.push(`${prop}: '${val}'`);
    }
    if (!pairs.length) return null;
    return `{ ${pairs.join(', ')} }`;
  } catch {
    return null;
  }
}

function needsLinkImport(jsx) {
  return /<Link\b/.test(jsx);
}

function wrapComponent(name, fragment, useLink) {
  const importLine = useLink
    ? `import { Link } from 'react-router-dom';\n\n`
    : '';
  // Indent fragment by 2 spaces
  const indented = fragment
    .split('\n')
    .map((line) => (line.length ? `  ${line}` : line))
    .join('\n');

  return `${importLine}export default function ${name}() {
  return (
    <>
${indented}
    </>
  );
}
`;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

const created = [];
const manualNotes = [];

for (const page of PAGES) {
  const htmlPath = path.join(HTML_ROOT, page.html);
  if (!fs.existsSync(htmlPath)) {
    manualNotes.push(`MISSING HTML: ${page.html} (looked in ${HTML_ROOT})`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');
  const content = extractContent(html, page);
  let jsxFrag = htmlToJsxFragment(content);

  // Dhaka: include page-scoped styles from <head> as a <style> block so design is preserved
  if (page.isDhaka) {
    const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i);
    if (styleMatch) {
      // Escape for JSX: </style> in content — fine; { } in CSS need care in JSX style tags
      // In React, <style>{`...`}</style> is safest
      const css = styleMatch[1].replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
      jsxFrag = `<style>{\`${css}\`}</style>\n${jsxFrag}`;
      manualNotes.push(
        'DhakaPage: inlined page <style> from head; kept page-specific <header>; omitted page footer per shared-layout rule'
      );
    }
  }

  const useLink = needsLinkImport(jsxFrag);
  const fileBody = wrapComponent(page.name, jsxFrag, useLink);
  const outPath = path.join(PAGES_DIR, page.out);
  ensureDir(outPath);
  fs.writeFileSync(outPath, fileBody, 'utf8');
  created.push(path.relative(ROOT, outPath).replace(/\\/g, '/'));
}

// Barrel export
const barrel = `export { default as HomePage } from './HomePage';
export { default as CaseStudiesPage } from './CaseStudiesPage';
export { default as DocumentationPage } from './DocumentationPage';
export { default as OdooModulesPage } from './OdooModulesPage';
export { default as PrivacyPolicyPage } from './PrivacyPolicyPage';
export { default as TermsOfServicePage } from './TermsOfServicePage';
export { default as AiPage } from './services/AiPage';
export { default as CustomPage } from './services/CustomPage';
export { default as DesignPage } from './services/DesignPage';
export { default as ErpPage } from './services/ErpPage';
export { default as MvpPage } from './services/MvpPage';
export { default as OdooPage } from './services/OdooPage';
export { default as FleetPulsePage } from './products/FleetPulsePage';
export { default as School360Page } from './products/School360Page';
export { default as LogicDashboardSuitePage } from './odoo-modules/LogicDashboardSuitePage';
export { default as UaeDistributionPage } from './odoo-modules/UaeDistributionPage';
export { default as DhakaPage } from './DhakaPage';
`;

fs.writeFileSync(path.join(PAGES_DIR, 'index.js'), barrel, 'utf8');
created.push('src/pages/index.js');

console.log('Created files:');
for (const f of created) console.log(' -', f);
if (manualNotes.length) {
  console.log('\nNotes:');
  for (const n of manualNotes) console.log(' -', n);
}

/** Map legacy .html hrefs to React Router paths (visual URLs stay human-readable). */
export function toAppPath(href = '') {
  if (!href) return '/';
  if (/^(https?:|mailto:|tel:|wa\.me|\/\/)/i.test(href)) return href;

  const [pathPart, hash = ''] = href.split('#');
  const hashSuffix = hash ? `#${hash}` : '';
  let path = (pathPart || '').replace(/^\.\//, '');

  const map = {
    '': '/',
    '/': '/',
    'index.html': '/',
    'case-studies.html': '/case-studies',
    'documentation.html': '/documentation',
    'odoo-modules.html': '/odoo-modules',
    'privacy-policy.html': '/privacy-policy',
    'terms-of-service.html': '/terms-of-service',
    'services-ai.html': '/services/ai',
    'services-custom.html': '/services/custom',
    'services-design.html': '/services/design',
    'services-erp.html': '/services/erp',
    'services-mvp.html': '/services/mvp',
    'services-odoo.html': '/services/odoo',
    'products/fleetpulse.html': '/products/fleetpulse',
    'products/school-360.html': '/products/school-360',
    'odoo-modules/logic-dashboard-suite.html': '/odoo-modules/logic-dashboard-suite',
    'odoo-modules/uae-distribution.html': '/odoo-modules/uae-distribution',
    'dhaka/index.html': '/dhaka',
    'dhaka/': '/dhaka',
    dhaka: '/dhaka',
  };

  if (map[path] != null) return `${map[path]}${hashSuffix}`;

  // Already a clean app path
  if (path.startsWith('/')) return `${path}${hashSuffix}`;

  return `/${path.replace(/\.html$/, '')}${hashSuffix}`;
}

export function isExternalHref(href = '') {
  return /^(https?:|mailto:|tel:)/i.test(href) || href.includes('wa.me');
}

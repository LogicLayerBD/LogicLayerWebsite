import { Link } from 'react-router-dom';
import { isExternalHref, toAppPath } from '../lib/paths';

/** Drop-in link that preserves external anchors and maps legacy .html paths. */
export default function AppLink({ href, to, children, ...rest }) {
  const target = to ?? href ?? '/';
  if (isExternalHref(target) || target.startsWith('#')) {
    return (
      <a href={target} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={toAppPath(target)} {...rest}>
      {children}
    </Link>
  );
}

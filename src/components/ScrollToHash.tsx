import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Mounted once near the app root. Whenever the URL's hash changes —
 * including a click on a `<Link to="/same-page#section">` while
 * already on that page, which React Router does not scroll to on its
 * own — this scrolls the matching element into view.
 *
 * Retries for about a second because lazy-loaded route chunks (see
 * `routes/AppRoutes.tsx`) may not have rendered the target element
 * yet at the moment navigation happens.
 */
export function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const id = hash.replace('#', '');
    let attempts = 0;
    let cancelled = false;

    function tryScroll() {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 10) {
        setTimeout(tryScroll, 100);
      }
    }

    tryScroll();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
}

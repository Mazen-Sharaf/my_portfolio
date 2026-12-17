import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Client-side navigation does not scroll on its own. This restores the
 * expected browser behaviour: jump to the #hash target if there is one,
 * otherwise start the new page at the top.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

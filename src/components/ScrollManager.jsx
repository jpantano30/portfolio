import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Handles two things BrowserRouter doesn't do for free:
 * 1. Scroll to top on a plain route change (no hash).
 * 2. Scroll to the matching element when the URL has a hash, including
 *    when the hash points at a section on a different page (e.g. clicking
 *    "Projects" while on a project detail page navigates to "/#projects"
 *    and this scrolls to it once the home page has mounted).
 */
export default function ScrollManager() {
  const location = useLocation();
  const prevPathname = useRef(location.pathname);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      // wait a tick so the target page has rendered
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(t);
    }
    if (prevPathname.current !== location.pathname) {
      window.scrollTo({ top: 0 });
    }
    prevPathname.current = location.pathname;
  }, [location]);

  return null;
}

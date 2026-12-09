import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Pages render after hydration, so an anchor target may not exist yet.
    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let tries = 0;

    const seek = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
      if (tries++ < 30) {
        frame = requestAnimationFrame(seek);
        return;
      }
      // Not an anchor (e.g. a recovery token in the hash): keep the old behaviour.
      window.scrollTo(0, 0);
    };

    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

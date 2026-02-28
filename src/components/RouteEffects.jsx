import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    const scrollTimer = window.setTimeout(() => {
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }

      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 0);

    return () => {
      window.clearTimeout(scrollTimer);
    };
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll(".reveal"));

    if (!revealTargets.length) {
      return undefined;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealTargets.forEach((target) => {
      target.classList.remove("is-visible");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
    };
  }, [location.pathname, location.search]);

  return null;
}

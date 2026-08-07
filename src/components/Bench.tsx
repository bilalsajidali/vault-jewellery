"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The one global motion controller. Everything animated on the site is driven
 * from here so there is a single scroll listener and a single observer:
 *
 *   [data-reveal]  — gets data-in="true" once it enters the viewport
 *   --page         — 0→1 scroll progress, read by the measurement rail
 *   --sbw          — scrollbar width, used to align full-bleed sections
 *   data-scrolled  — set on <html> once the nav leaves the top of the page
 *
 * Renders nothing.
 */
export default function Bench() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanup: Array<() => void> = [];

    // Tells the boot script's failsafe to stand down — see layout.tsx. If the
    // failsafe already fired, leave it fired: the page is showing everything
    // and re-hiding it now would be worse than losing the animation.
    root.dataset.ready = "1";

    // Full-bleed sections align to the centred wrap; 100vw counts the
    // scrollbar and the wrap does not, so hand the difference to CSS.
    const measure = () => {
      root.style.setProperty("--sbw", `${window.innerWidth - root.clientWidth}px`);
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    cleanup.push(() => window.removeEventListener("resize", measure));

    // ---- reveals -------------------------------------------------------
    if (reduced) {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.setAttribute("data-in", "true");
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-in", "true");
            io.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
      );

      const scan = () => {
        document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
          // Anything already scrolled past — a restored scroll position, a
          // deep link — never intersects again, so show it straight away.
          if (el.getBoundingClientRect().bottom < 0) {
            el.setAttribute("data-in", "true");
            return;
          }
          io.observe(el);
        });
      };
      scan();

      // Client components (the filters, the tray) mount after this effect.
      const mo = new MutationObserver(scan);
      mo.observe(document.body, { childList: true, subtree: true });
      cleanup.push(() => io.disconnect(), () => mo.disconnect());

      // ---- scroll state ------------------------------------------------
      let frame = 0;
      const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const max = document.body.scrollHeight - window.innerHeight;
          const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
          root.style.setProperty("--page", p.toFixed(4));
          root.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
        });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      cleanup.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) cancelAnimationFrame(frame);
      });
    }

    return () => cleanup.forEach((fn) => fn());
  }, [pathname]);

  return null;
}

"use client";

import { useEffect } from "react";

/**
 * Turns the reveal system on, and keeps it honest.
 *
 * The hiding CSS only applies while <html data-reveal="on"> is set, and that
 * attribute is set by the inline script in the document head - before first
 * paint, and only when the browser supports IntersectionObserver and the
 * visitor has not asked for reduced motion. So:
 *
 *   - no JavaScript at all: the attribute is never set, everything is visible
 *   - reduced motion: everything is visible, nothing animates
 *   - a section that somehow never intersects: the safety timer below reveals
 *     everything still waiting after six seconds
 *
 * This component only watches. It never hides anything itself.
 */
export function RevealController() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.reveal !== "on") return;
    if (typeof IntersectionObserver === "undefined") {
      delete root.dataset.reveal;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.reveal = "in";
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    const watch = () => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal="out"]')
        .forEach((el) => observer.observe(el));
    };

    watch();

    // Late-mounted content (cards from a fetch, a modal) gets picked up too.
    const mutations = new MutationObserver(() => watch());
    mutations.observe(document.body, { childList: true, subtree: true });

    // Safety net: nothing stays invisible because a reveal never fired.
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal="out"]').forEach((el) => {
        el.dataset.reveal = "in";
      });
    }, 6000);

    // The arming attribute is deliberately left in place: under React's
    // development double-mount the effect runs twice, and clearing it here
    // would leave the second run unable to reveal anything.
    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return null;
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Gently auto-scrolls a horizontal snap container on mobile viewports,
 * pausing whenever the user touches, scrolls, or focuses inside it.
 */
export function useMobileAutoScroll<T extends HTMLElement>(
  breakpointPx = 640,
  intervalMs = 3600
) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionMq.matches) return;

    let paused = false;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;

    const pauseTemporarily = () => {
      paused = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 5000);
    };

    const tick = () => {
      if (paused || window.innerWidth >= breakpointPx) return;
      const firstChild = el.firstElementChild as HTMLElement | null;
      if (!firstChild) return;

      const step = firstChild.offsetWidth + 12;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) return;

      if (el.scrollLeft + step >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    };

    const interval = setInterval(tick, intervalMs);

    el.addEventListener("touchstart", pauseTemporarily, { passive: true });
    el.addEventListener("pointerdown", pauseTemporarily, { passive: true });
    el.addEventListener("focusin", pauseTemporarily);

    return () => {
      clearInterval(interval);
      if (resumeTimer) clearTimeout(resumeTimer);
      el.removeEventListener("touchstart", pauseTemporarily);
      el.removeEventListener("pointerdown", pauseTemporarily);
      el.removeEventListener("focusin", pauseTemporarily);
    };
  }, [breakpointPx, intervalMs]);

  return containerRef;
}

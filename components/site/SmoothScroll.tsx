"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion, scroll } from "@/lib/scroll";

export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.09 });
    scroll.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
      scroll.velocity = lenis.velocity;
    };
    gsap.ticker.add(tick);

    // In-page links glide. Lenis has its own option for this, but it lets the
    // browser jump first, which shows as a flicker.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const section = link && document.getElementById(link.hash.slice(1));
      if (!section) return;
      e.preventDefault();
      window.history.pushState(null, "", link.hash);
      lenis.scrollTo(section, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    // Keyboard focus moves the page through Lenis, so the two never fight.
    // Work and the skills pile move the page for their own links.
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target.matches(":focus-visible") || target.matches("section") || target.closest(".work, .pile, .nav")) return;
      const { top, height } = target.getBoundingClientRect();
      if (top > 90 && top + height < window.innerHeight) {
        lenis.scrollTo(window.scrollY, { immediate: true });
        return;
      }
      lenis.scrollTo(target, { offset: -window.innerHeight / 2 });
    };
    document.addEventListener("focusin", onFocus);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroll.lenis = null;
      scroll.velocity = 0;
    };
  }, []);

  return null;
}

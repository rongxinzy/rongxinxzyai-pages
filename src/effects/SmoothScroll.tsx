import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger + Lenis 平滑滚动控制器。
 * 遵循 AGENTS.md 滚动动效规范：
 * - gsap.ticker 驱动 lenis.raf，lenis.on("scroll", ScrollTrigger.update)，lagSmoothing(0)
 * - reduced-motion 不启用 Lenis，触屏（pointer: coarse）保持原生手感
 */
export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    if (reducedMotion.matches || coarsePointer.matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });

    let destroyed = false;

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a[href*='#']",
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      const fullBleed =
        target.classList.contains("chamber-dark") ||
        target.id === "companions" ||
        target.id === "workbench";
      const offset = fullBleed ? 0 : 96;
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      lenis.scrollTo(Math.max(0, targetTop - offset));
      window.history.pushState(null, "", url.hash);
    };

    document.addEventListener("click", onAnchorClick);

    const teardown = () => {
      if (destroyed) return;
      destroyed = true;
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };

    const handlePreferenceChange = () => {
      if (reducedMotion.matches || coarsePointer.matches) {
        teardown();
      }
    };

    reducedMotion.addEventListener("change", handlePreferenceChange);
    coarsePointer.addEventListener("change", handlePreferenceChange);

    return () => {
      reducedMotion.removeEventListener("change", handlePreferenceChange);
      coarsePointer.removeEventListener("change", handlePreferenceChange);
      teardown();
    };
  }, []);

  return null;
}

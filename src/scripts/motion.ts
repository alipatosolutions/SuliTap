import { whenIdle } from "./later";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import confetti from "canvas-confetti";
import QRCode from "qrcode";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase);

const silkEase = CustomEase.create("silk", "0.22, 1, 0.36, 1");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Shared helpers for the interactive demos
declare global {
  interface Window {
    __sulitapCelebrate?: (originEl?: HTMLElement | null, green?: boolean) => void;
    __sulitapFlipIndicator?: (
      groupEl: HTMLElement | null,
      targetBtn: HTMLElement | null
    ) => void;
    __sulitapMakeQR?: (text: string) => Promise<string>;
    __sulitapScrollTo?: (y: number) => void;
  }
}

window.__sulitapMakeQR = async (text: string) => {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 240,
    color: { dark: "#111827", light: "#FFFFFF" },
  });
};

window.__sulitapCelebrate = (originEl, green) => {
  if (prefersReducedMotion) return;
  let origin = { x: 0.5, y: 0.55 };
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    origin = {
      x: Math.min(0.92, Math.max(0.08, (rect.left + rect.width / 2) / window.innerWidth)),
      y: Math.min(0.9, Math.max(0.1, (rect.top + rect.height / 2) / window.innerHeight)),
    };
  }
  const palette = green ? ["#D9F99D", "#059669", "#34D399", "#065F46"] : ["#D9F99D", "#F6E9CF", "#E9B955", "#059669", "#FFFFFF"];
  confetti({
    particleCount: 46,
    spread: 68,
    startVelocity: 28,
    gravity: 0.95,
    scalar: 0.9,
    ticks: 130,
    colors: palette,
    ...(green && { shapes: ["square"], scalar: 1.5, spread: 90 }),
    origin,
    disableForReducedMotion: true,
  });
};

// Shared-layout GSAP Flip sliding pill / underline indicator (details.so / Framer Motion layoutId equivalent)
function positionIndicator(indicator: HTMLElement, btn: HTMLElement, animate: boolean) {
  const container = indicator.parentElement;
  if (!container) return;
  const cRect = container.getBoundingClientRect();
  const bRect = btn.getBoundingClientRect();
  if (bRect.width === 0 || bRect.height === 0) return;

  // The button may still be squashed by its press, so take its resting size around its center.
  const width = btn.offsetWidth, height = btn.offsetHeight;
  const left = bRect.left + (bRect.width - width) / 2 - cRect.left - container.clientLeft + container.scrollLeft;
  const top = bRect.top + (bRect.height - height) / 2 - cRect.top - container.clientTop;
  const isUnderline = indicator.dataset.flipIndicator === "underline";
  const currentOpacity = Number(gsap.getProperty(indicator, "opacity") || 0);

  const targetVars: gsap.TweenVars = isUnderline
    ? { x: left, width, opacity: 1 }
    : { x: left, y: top, width, height, opacity: 1 };

  if (!animate || prefersReducedMotion) {
    gsap.set(indicator, targetVars);
    return;
  }

  // If indicator was hidden (e.g. nav scroll-spy entering first section), snap position then fade in smoothly
  if (currentOpacity < 0.05) {
    gsap.set(indicator, { ...targetVars, opacity: 0 });
    gsap.to(indicator, { opacity: 1, duration: 0.28, ease: silkEase, overwrite: true });
    return;
  }

  const state = Flip.getState(indicator);
  gsap.set(indicator, targetVars);
  Flip.from(state, {
    duration: 0.44,
    ease: silkEase,
    overwrite: true,
  });
}

window.__sulitapFlipIndicator = (groupEl, targetBtn) => {
  if (!groupEl || !targetBtn) return;
  const indicator = groupEl.querySelector<HTMLElement>("[data-flip-indicator]");
  if (!indicator) return;
  positionIndicator(indicator, targetBtn, true);
};

function initFlipGroups() {
  const syncAll = () => {
    document.querySelectorAll<HTMLElement>("[data-flip-group]").forEach((group) => {
      const indicator = group.querySelector<HTMLElement>("[data-flip-indicator]");
      const activeBtn = group.querySelector<HTMLElement>(
        '[aria-selected="true"], [data-flip-active="true"], [aria-current="location"]'
      );
      if (indicator && activeBtn) {
        positionIndicator(indicator, activeBtn, false);
      }
    });
  };

  // Initial layout + after web fonts settle + on resize
  syncAll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAll);
  }
  window.addEventListener("resize", syncAll, { passive: true });
}

function initSmoothScroll() {
  if (prefersReducedMotion) return null;

  const lenis = new Lenis({
    // Answers the wheel at once and eases to a stop. Touch keeps the phone's own scrolling.
    lerp: 0.125,
    smoothWheel: true,
  });
  const glide = { duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4) };
  window.__sulitapScrollTo = (y) => lenis.scrollTo(y, glide);

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        e.preventDefault();
        lenis.scrollTo(0, glide);
        return;
      }
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        history.pushState(null, "", href);
        e.preventDefault();
        // Keyboard users continue from the section they jumped to.
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, glide); // Lenis applies scroll-padding-top itself.
      }
    });
  });

  return lenis;
}

function initNavbarSpy() {
  const navGroup = document.getElementById("nav-pill-group");
  const navIndicator = navGroup?.querySelector<HTMLElement>("[data-flip-indicator]");
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("#nav-pill-group a[href^='#']")
  );
  const sectionLinks = document.querySelectorAll<HTMLAnchorElement>(
    "#nav-pill-group a, #mobile-menu a"
  );

  function setActiveLink(active?: HTMLAnchorElement) {
    sectionLinks.forEach((link) => {
      if (link.hash === active?.hash) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (!navIndicator) return;
    if (active) positionIndicator(navIndicator, active, !prefersReducedMotion);
    else gsap.to(navIndicator, { opacity: 0, duration: prefersReducedMotion ? 0 : 0.25, overwrite: true });
  }

  // Scroll-spy active section pill using GSAP ScrollTrigger + Flip
  if (navGroup && navIndicator && navLinks.length) {
    navLinks.forEach((link) => {
      const id = link.getAttribute("href");
      if (!id) return;
      const section = document.querySelector<HTMLElement>(id);
      if (!section) return;

      ScrollTrigger.create({
        trigger: section,
        start: "top 42%",
        end: "bottom 42%",
        onToggle: (self) => {
          if (self.isActive) setActiveLink(link);
          else if (link.hasAttribute("aria-current")) setActiveLink();
        },
      });
    });
  }
}

/** Headings rise line by line and blocks fade up, each prepared only when it comes into view. */
function initReveals() {
  if (prefersReducedMotion) return;
  const hidden = new WeakSet<Element>();
  const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    const el = target as HTMLElement;
    if (!isIntersecting) { if (!hidden.has(el)) { hidden.add(el); el.style.opacity = "0"; } return; }
    io.unobserve(el);
    if (!hidden.has(el)) return;
    el.style.opacity = "";
    if (!el.hasAttribute("data-split")) {
      gsap.from(el, { y: 30, opacity: 0, duration: 0.9, ease: silkEase, clearProps: "transform,opacity" });
      return;
    }
    const split = SplitText.create(el, { type: "lines", mask: "lines" });
    split.masks.forEach((m) => { (m as HTMLElement).style.cssText += "padding-block:.12em .16em;margin-block:-.12em -.16em;"; });
    gsap.from(split.lines, { yPercent: 125, duration: 1.05, stagger: 0.1, ease: silkEase, onComplete: () => split.revert() });
  }), { rootMargin: "0px 0px -9% 0px" });
  document.querySelectorAll("[data-split], [data-reveal]").forEach((el) => io.observe(el));
}

function boot() {
  initReveals();
  whenIdle(() => { initSmoothScroll(); initNavbarSpy(); initFlipGroups(); });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

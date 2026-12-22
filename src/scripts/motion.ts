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

// Expose ColorHunt-palette confetti celebration & GSAP Flip pill helper to inline Astro scripts
declare global {
  interface Window {
    __perkliCelebrate?: (originEl?: HTMLElement | null) => void;
    __perkliFlipIndicator?: (
      groupEl: HTMLElement | null,
      targetBtn: HTMLElement | null
    ) => void;
    __perkliMakeQR?: (text: string) => Promise<string>;
  }
}

window.__perkliMakeQR = async (text: string) => {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 240,
    color: { dark: "#111113", light: "#FFFFFF" },
  });
};

window.__perkliCelebrate = (originEl?: HTMLElement | null) => {
  if (prefersReducedMotion) return;
  let origin = { x: 0.5, y: 0.55 };
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    origin = {
      x: Math.min(0.92, Math.max(0.08, (rect.left + rect.width / 2) / window.innerWidth)),
      y: Math.min(0.9, Math.max(0.1, (rect.top + rect.height / 2) / window.innerHeight)),
    };
  }
  const palette = ["#6A45F5", "#A996FA", "#BFEBDD", "#EDE8FF", "#1F7A5C"];
  confetti({
    particleCount: 46,
    spread: 68,
    startVelocity: 28,
    gravity: 0.95,
    scalar: 0.9,
    ticks: 130,
    colors: palette,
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

  const left = bRect.left - cRect.left - container.clientLeft + container.scrollLeft;
  const top = bRect.top - cRect.top - container.clientTop;
  const isUnderline = indicator.dataset.flipIndicator === "underline";
  const currentOpacity = Number(gsap.getProperty(indicator, "opacity") || 0);

  const targetVars: gsap.TweenVars = isUnderline
    ? { x: left, width: bRect.width, opacity: 1 }
    : { x: left, y: top, width: bRect.width, height: bRect.height, opacity: 1 };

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

window.__perkliFlipIndicator = (groupEl, targetBtn) => {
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
        '[aria-selected="true"], [data-flip-active="true"]'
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
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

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
        lenis.scrollTo(0);
        return;
      }
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -76 });
      }
    });
  });

  return lenis;
}

function initNavbarScrollAndSpy() {
  const nav = document.getElementById("site-nav");
  const progress = document.getElementById("scroll-progress");
  const navGroup = document.getElementById("nav-pill-group");
  const navIndicator = navGroup?.querySelector<HTMLElement>("[data-flip-indicator]");
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("#nav-pill-group a[href^='#']")
  );

  const updateScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (progress) {
      progress.style.transform = `scaleX(${pct})`;
    }
    if (nav) {
      nav.classList.toggle("nav-scrolled", scrollY > 18);
    }

    // Hide spy indicator near very top hero
    if (navIndicator && scrollY < 260) {
      gsap.to(navIndicator, { opacity: 0, duration: 0.25, overwrite: "auto" });
      navLinks.forEach((l) => l.classList.remove("text-plum-deep"));
    }
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Scroll-spy active section pill using GSAP ScrollTrigger + Flip
  if (navGroup && navIndicator && navLinks.length) {
    navLinks.forEach((link) => {
      const id = link.getAttribute("href");
      if (!id) return;
      const section = document.querySelector<HTMLElement>(id);
      if (!section) return;

      const activate = () => {
        navLinks.forEach((l) => l.classList.toggle("text-plum-deep", l === link));
        positionIndicator(navIndicator, link, !prefersReducedMotion);
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 42%",
        end: "bottom 42%",
        onEnter: activate,
        onEnterBack: activate,
      });
    });
  }
}

function initSplitTextHeadings() {
  if (prefersReducedMotion) return;

  const runSplits = () => {
    // Hero headline kinetic word reveal (preserves .plum-text gradient & reverts cleanly after reveal)
    const heroHeading = document.querySelector<HTMLElement>("[data-split-hero]");
    if (heroHeading) {
      const split = SplitText.create(heroHeading, {
        type: "words",
        mask: "words",
      });

      heroHeading.querySelectorAll<HTMLElement>("[data-gradient-word]").forEach((s) => {
        s.classList.remove("plum-text");
      });

      split.words.forEach((w) => {
        if (w.closest("[data-gradient-word]")) {
          w.classList.add("plum-text");
        }
      });
      (split.masks || []).forEach((m) => {
        const maskEl = m as HTMLElement;
        maskEl.style.paddingBottom = "0.1em";
        maskEl.style.marginBottom = "-0.1em";
      });

      gsap.from(split.words, {
        yPercent: 112,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.85,
        stagger: 0.055,
        ease: silkEase,
        clearProps: "transform,opacity,filter",
        onComplete: () => {
          split.revert();
          heroHeading.querySelectorAll<HTMLElement>("[data-gradient-word]").forEach((s) => {
            s.classList.add("plum-text");
          });
        },
      });
    }

    // Scroll-triggered kinetic section headings
    document.querySelectorAll<HTMLElement>("[data-split-heading]").forEach((el) => {
      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
      });
      (split.masks || []).forEach((m) => {
        const maskEl = m as HTMLElement;
        maskEl.style.paddingBottom = "0.08em";
        maskEl.style.marginBottom = "-0.08em";
      });

      gsap.from(split.words, {
        yPercent: 108,
        opacity: 0,
        filter: "blur(5px)",
        duration: 0.78,
        stagger: 0.042,
        ease: silkEase,
        clearProps: "transform,opacity,filter",
        onComplete: () => {
          split.revert();
        },
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });

    ScrollTrigger.refresh();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(runSplits);
  } else {
    runSplits();
  }
}

function initHeroMotion() {
  if (prefersReducedMotion) return;

  const heroItems = document.querySelectorAll("[data-hero-stagger]");
  if (heroItems.length) {
    gsap.from(heroItems, {
      y: 24,
      opacity: 0,
      duration: 0.8,
      delay: 0.14,
      stagger: 0.085,
      ease: silkEase,
      clearProps: "transform,opacity",
    });
  }

  const heroPhone = document.querySelector<HTMLElement>("[data-hero-phone]");
  if (heroPhone) {
    gsap.from(heroPhone, {
      y: 42,
      scale: 0.94,
      rotateZ: 1.5,
      opacity: 0,
      duration: 1.0,
      delay: 0.18,
      ease: silkEase,
      clearProps: "transform,opacity",
    });

    // Subtle scrubbed scroll elevation on hero phone
    gsap.to(heroPhone, {
      y: -26,
      ease: "none",
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "bottom top",
        scrub: 0.7,
      },
    });
  }

  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const speed = Number(el.dataset.parallax || 28);
    gsap.to(el, {
      y: -speed,
      ease: "none",
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });
}

function initScrollReveals() {
  if (prefersReducedMotion) return;

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const dir = el.dataset.reveal || "up";
    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration: 0.82,
      ease: silkEase,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    };
    if (dir === "up") fromVars.y = 32;
    else if (dir === "left") fromVars.x = -30;
    else if (dir === "right") fromVars.x = 30;
    else if (dir === "scale") {
      fromVars.y = 24;
      fromVars.scale = 0.96;
    }
    gsap.from(el, fromVars);
  });

  document.querySelectorAll<HTMLElement>("[data-stagger-group]").forEach((group) => {
    const children = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
    if (!children.length) return;
    const staggerDelay = Number(group.dataset.staggerDelay || 0.08);
    gsap.from(children, {
      y: 34,
      opacity: 0,
      scale: 0.97,
      duration: 0.76,
      stagger: staggerDelay,
      ease: silkEase,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: group,
        start: "top 86%",
        once: true,
      },
    });
  });
}

function initMagneticButtons() {
  if (prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
    const strength = Number(btn.dataset.magnetic || 0.24);
    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(Math.max(-12, Math.min(12, dx)));
      yTo(Math.max(-8, Math.min(8, dy)));
    });

    btn.addEventListener("pointerleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.42)",
        overwrite: "auto",
      });
    });
  });
}

function initSpotlightCards() {
  if (prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-spotlight-card]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

function init3DCardTilt() {
  if (prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-tilt-card]").forEach((card) => {
    const glare = card.querySelector<HTMLElement>("[data-tilt-glare]");

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * 14;
      const rotX = (0.5 - py) * 11;

      gsap.to(card, {
        rotateX: rotX,
        rotateY: rotY,
        y: -5,
        transformPerspective: 900,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (glare) {
        glare.style.opacity = "1";
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.36) 0%, rgba(255,255,255,0.08) 38%, transparent 70%)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.68,
        ease: "elastic.out(1, 0.52)",
        overwrite: "auto",
      });
      if (glare) {
        glare.style.opacity = "0";
      }
    });
  });
}

function boot() {
  initSmoothScroll();
  initNavbarScrollAndSpy();
  initFlipGroups();
  initSplitTextHeadings();
  initHeroMotion();
  initScrollReveals();
  initMagneticButtons();
  initSpotlightCards();
  init3DCardTilt();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

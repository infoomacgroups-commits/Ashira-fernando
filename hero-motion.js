(() => {
  "use strict";

  const hero = document.querySelector(".hero");
  const media = hero?.querySelector(".hero-media");
  const siteHeader = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (hero && media) {
    const gsap = window.gsap;
    const roles = hero.querySelectorAll(".hero-specialty span");
    const tagline = hero.querySelector(".hero-tagline");
    const taglineLines = hero.querySelectorAll(".hero-tagline-line");
    const cta = hero.querySelector(".hero-cta");
    const scrollCue = hero.querySelector(".hero-scroll");
    const tracks = [...hero.querySelectorAll(".hero-marquee-track")];
    const marquee = hero.querySelector(".hero-marquee");
    const motionOK = gsap && !reduceMotion.matches;

    const headerObserver = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      if (entry) siteHeader?.classList.toggle("is-over-hero", entry.isIntersecting);
    }, { threshold: 0.08 });
    headerObserver?.observe(hero);
    siteHeader?.classList.toggle("is-over-hero", hero.getBoundingClientRect().bottom > 100);

    if (motionOK) {
      const animationContext = gsap.context(() => {
      gsap.set([siteHeader, media, tagline, roles, scrollCue], { autoAlpha: 0 });
      gsap.set(siteHeader, { y: -14 });
      gsap.set(media, { y: 18, scale: 0.95, clipPath: "inset(0 0 100% 0)" });
      gsap.set(taglineLines, { y: 22, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" });
      gsap.set(roles, { y: 12 });
      gsap.set(scrollCue, { y: 14 });

      const marqueeDuration = window.innerWidth <= 767 ? 26 : window.innerWidth <= 1023 ? 29 : 32;
      tracks.forEach((track) => {
        gsap.to(track, { xPercent: -50, duration: marqueeDuration, ease: "none", repeat: -1 });
      });
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.to(hero, { backgroundColor: "#f5f3ef", duration: 0.55 }, 0)
        .to(siteHeader, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.3)
        .fromTo(siteHeader?.querySelectorAll(".brand-name, .site-nav a") || [], { autoAlpha: 0, y: -5 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.055, ease: "power2.out" }, 0.42)
        .to(media, { autoAlpha: 1, y: 0, scale: 1, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "expo.out" }, 0.6)
        .to(tagline, { autoAlpha: 1, duration: 0.01 }, 1.2)
        .to(taglineLines, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.7, stagger: 0.12 }, 1.2)
        .to(roles, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.14 }, 1.5)
        .to(scrollCue, { autoAlpha: 1, y: 0, duration: 0.55 }, 1.9)
        .to(media, { yPercent: -0.35, duration: 4.8, repeat: -1, yoyo: true, ease: "sine.inOut" }, 2.4);
      if (window.ScrollTrigger && marquee) {
        gsap.registerPlugin(window.ScrollTrigger);
        gsap.to(marquee, { y: -26, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
      }
      }, hero);

      if (finePointer.matches) {
        const parallaxX = gsap.quickTo(media, "x", { duration: 0.7, ease: "power2.out" });
        const parallaxY = gsap.quickTo(media, "y", { duration: 0.7, ease: "power2.out" });
        hero.addEventListener("pointermove", (event) => {
          if (event.pointerType === "touch") return;
          const rect = hero.getBoundingClientRect();
          parallaxX(((event.clientX - rect.left) / rect.width - 0.5) * 16);
          parallaxY(((event.clientY - rect.top) / rect.height - 0.5) * 12);
        }, { passive: true });
        hero.addEventListener("pointerleave", () => { parallaxX(0); parallaxY(0); }, { passive: true });
      }
      window.addEventListener("pagehide", () => {
        animationContext.revert();
        headerObserver?.disconnect();
      }, { once: true });
    } else {
      siteHeader && (siteHeader.style.visibility = "visible");
      [media, tagline, ...taglineLines, ...roles, cta, scrollCue].forEach((node) => { if (node) node.style.visibility = "visible"; });
      tracks.forEach((track) => {
        if (reduceMotion.matches) track.style.transform = "none";
        else track.classList.add("hero-marquee-track--css-motion");
      });
    }

    if (motionOK && finePointer.matches) initHeroCursor(gsap);
  }

  function initHeroCursor(gsap) {
    const cursor = document.createElement("div");
    cursor.className = "hero-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="hero-cursor__ring"></span><span class="hero-cursor__dot"></span>';
    document.body.append(cursor);
    const ring = cursor.querySelector(".hero-cursor__ring");
    let customCursorActive = false;
    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (!customCursorActive) {
        cursor.style.opacity = "1";
        customCursorActive = true;
        return;
      }
    };
    const onOver = (event) => {
      const target = event.target.closest(".site-nav a, .hero-availability, .work-card, .practice-card, .gallery-tile, [data-cursor-label]");
      if (!target) return;
      const label = target.dataset.cursorLabel || (target.matches(".nav-contact") ? "OPEN" : target.matches(".site-nav a") || target.matches(".hero-availability") ? "" : "VIEW");
      ring.textContent = label;
      gsap.to(ring, { width: label ? 54 : 44, height: label ? 54 : 44, x: label ? -10 : -5, y: label ? -10 : -5, duration: 0.24, ease: "power2.out" });
    };
    const onOut = (event) => {
      if (event.target.closest(".site-nav a, .hero-availability, .work-card, .practice-card, .gallery-tile, [data-cursor-label]")) {
        ring.textContent = "";
        gsap.to(ring, { width: 34, height: 34, x: 0, y: 0, duration: 0.2, ease: "power2.out" });
      }
    };
    const onDown = () => gsap.to(ring, { scale: 0.78, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.out" });
    const onViewportLeave = (event) => {
      if (event.relatedTarget !== null) return;
      customCursorActive = false;
      cursor.style.opacity = "0";
    };
    const onPageHide = () => {
      cursor.remove();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerout", onViewportLeave);
      document.removeEventListener("pointerdown", onDown);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerout", onViewportLeave, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pagehide", onPageHide, { once: true });
  }

  const revealObservers = new Map();
  const letterObservers = new Map();
  const letterSegmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

  function writeHeadingLetters(heading, text, animate = false) {
    if (!heading || !text) return;
    heading.classList.add("letter-heading", "letter-heading--split");
    heading.setAttribute("aria-label", text);
    const fragment = document.createDocumentFragment();
    const letters = letterSegmenter
      ? [...letterSegmenter.segment(text)].map((part) => part.segment)
      : Array.from(text);
    letters.forEach((letter, index) => {
      const span = document.createElement("span");
      span.className = "letter-heading__char";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--letter-index", index);
      span.textContent = letter === " " ? "\u00a0" : letter;
      fragment.append(span);
    });
    heading.replaceChildren(fragment);
    heading.classList.toggle("is-letter-visible", !animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  window.setPortfolioHeadingText = (heading, value) => {
    const text = String(value ?? "").trim();
    if (!heading || !text || heading.dataset.letterText === text) return;
    heading.dataset.letterText = text;
    writeHeadingLetters(heading, text, true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => heading.classList.add("is-letter-visible"));
    }
  };

  window.initPortfolioLetterHeadings = () => {
    const roots = new Map();
    document.querySelectorAll("h2, h3").forEach((heading) => {
      if (heading.closest(".hero") || heading.closest(".textile-stage") || heading.closest(".research-current") || heading.hasAttribute("data-no-letter-motion")) return;
      const text = heading.textContent.trim();
      if (!text) return;
      if (heading.dataset.letterText !== text) {
        heading.dataset.letterText = text;
        writeHeadingLetters(heading, text, true);
      }
      if (heading.classList.contains("is-letter-visible")) return;
      const root = heading.closest(".project-dialog[open]") || null;
      if (!roots.has(root)) roots.set(root, []);
      roots.get(root).push(heading);
    });

    if (!("IntersectionObserver" in window)) {
      roots.forEach((headings) => headings.forEach((heading) => heading.classList.add("is-letter-visible")));
      return;
    }
    roots.forEach((headings, root) => {
      let observer = letterObservers.get(root);
      if (!observer) {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-letter-visible");
            observer.unobserve(entry.target);
          });
        }, { root, threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
        letterObservers.set(root, observer);
      }
      headings.forEach((heading) => observer.observe(heading));
    });
  };

  window.initPortfolioReveals = () => {
    window.initPortfolioLetterHeadings();
    const nodes = [...document.querySelectorAll("[data-reveal]:not(.is-visible)")];
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("reveal-ready");
    const groups = new Map();
    nodes.forEach((node) => {
      const root = node.closest(".project-dialog[open]");
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root).push(node);
    });
    groups.forEach((groupNodes, root) => {
      let observer = revealObservers.get(root);
      if (!observer) {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        }, { root, threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
        revealObservers.set(root, observer);
      }
      groupNodes.forEach((node) => observer.observe(node));
    });
  };

  document.querySelectorAll(".section-heading, .quick-fact, .contact-copy, .contact-form, .about-copy, .timeline-block, .lookbook-glass").forEach((node) => node.setAttribute("data-reveal", ""));
  window.initPortfolioReveals();
})();

(() => {
  "use strict";

  const hero = document.querySelector(".hero");
  const siteHeader = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const motionOK = !reduceMotion.matches;

  if (hero) {
    const tracks = hero.querySelectorAll(".hero-marquee-track");
    if (motionOK) {
      tracks.forEach((track) => track.classList.add("hero-marquee-track--css-motion"));
      requestAnimationFrame(() => hero.classList.add("is-motion-ready"));
    }

    const media = hero.querySelector(".hero-media");
    if (media && window.matchMedia("(min-width: 810px)").matches && finePointer.matches && motionOK) {
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      const tilt = (event) => {
        if (event.pointerType === "touch") return;
        const rect = media.getBoundingClientRect();
        pointerX = (event.clientX - rect.left) / rect.width;
        pointerY = (event.clientY - rect.top) / rect.height;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          media.style.setProperty("--tilt-x", `${((0.5 - pointerY) * 7).toFixed(2)}deg`);
          media.style.setProperty("--tilt-y", `${((pointerX - 0.5) * 9).toFixed(2)}deg`);
        });
      };
      const resetTilt = () => {
        cancelAnimationFrame(frame);
        media.style.setProperty("--tilt-x", "0deg");
        media.style.setProperty("--tilt-y", "0deg");
      };
      media.addEventListener("pointermove", tilt, { passive: true });
      media.addEventListener("pointerleave", resetTilt, { passive: true });
    }

    const headerObserver = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      if (entry) siteHeader?.classList.toggle("is-over-hero", entry.isIntersecting);
    }, { threshold: 0.08 });
    headerObserver?.observe(hero);
    siteHeader?.classList.toggle("is-over-hero", hero.getBoundingClientRect().bottom > 100);
    window.addEventListener("pagehide", () => headerObserver?.disconnect(), { once: true });
  }

  // Keep the location clock tied to the requested local time zone, independent
  // of the visitor's device time zone.
  const clocks = [...document.querySelectorAll("[data-local-clock]")].map((clock) => {
    const timeZone = clock.dataset.timezone || "Asia/Colombo";
    return { clock, formatter: new Intl.DateTimeFormat("en-GB", {
      timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    }) };
  });
  if (clocks.length) {
    const updateClocks = () => {
      const now = new Date();
      clocks.forEach(({ clock, formatter }) => {
        clock.dateTime = now.toISOString();
        clock.textContent = formatter.format(now);
      });
    };
    let timer;
    const syncClocks = () => {
      window.clearInterval(timer);
      if (document.hidden) return;
      updateClocks();
      timer = window.setInterval(updateClocks, 1000);
    };
    syncClocks();
    document.addEventListener("visibilitychange", syncClocks);
  }

  // One site-wide cursor: it follows the pointer everywhere and expands only
  // when the pointer crosses an interactive element.
  // Some embedded browsers report a coarse pointer even with a mouse attached.
  // Track real mouse / pen events instead of gating the site cursor on that hint.
  initSiteCursor();

  function initSiteCursor() {
    const desktopPointer = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 701px)");
    if (!desktopPointer.matches) return;
    const cursor = document.createElement("div");
    cursor.className = "site-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="site-cursor__ring"></span><span class="site-cursor__dot"></span>';
    document.body.append(cursor);
    document.body.classList.add("has-site-cursor");
    const ring = cursor.querySelector(".site-cursor__ring");
    // Modal dialogs are rendered in the browser's top layer, above body-level
    // fixed elements regardless of z-index. Keep the cursor inside the most
    // recently opened dialog so it remains visible in project and image views.
    const syncCursorLayer = () => {
      const openDialogs = document.querySelectorAll("dialog[open]");
      const layer = openDialogs.length ? openDialogs[openDialogs.length - 1] : document.body;
      if (cursor.parentElement !== layer) layer.append(cursor);
    };
    const dialogObserver = new MutationObserver(syncCursorLayer);
    dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    const interactive = "a, button, [role='button'], summary, .work-card, .practice-card, .gallery-tile, .fraga-shoot-tile, [data-cursor-label]";
    let isVisible = false;
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const followPointer = () => {
      x += (targetX - x) * .24;
      y += (targetY - y) * .24;
      cursor.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > .3) frame = requestAnimationFrame(followPointer);
      else frame = 0;
    };

    const onMove = (event) => {
      if (!desktopPointer.matches || event.pointerType === "touch") return;
      // Hide the system pointer only after this cursor can replace it.
      document.body.classList.add("has-pointer-cursor");
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        x = targetX;
        y = targetY;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.classList.add("is-visible");
        isVisible = true;
      }
      if (reduceMotion.matches) {
        x = targetX;
        y = targetY;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        return;
      }
      if (!frame) frame = requestAnimationFrame(followPointer);
    };
    const onOver = (event) => {
      const target = event.target.closest(interactive);
      if (!target) return;
      const label = target.dataset.cursorLabel || (target.matches(".nav-contact, .mobile-talk") ? "TALK" : target.matches(".work-card, .practice-card, .gallery-tile, .fraga-shoot-tile") ? "VIEW" : "");
      ring.textContent = label;
      cursor.classList.add("is-active");
    };
    const onOut = (event) => {
      const target = event.target.closest(interactive);
      if (target && (!event.relatedTarget || !target.contains(event.relatedTarget))) {
        ring.textContent = "";
        cursor.classList.remove("is-active");
      }
    };
    const onDown = () => cursor.classList.add("is-pressed");
    const onUp = () => cursor.classList.remove("is-pressed");
    const onLeave = (event) => {
      if (event.relatedTarget !== null) return;
      isVisible = false;
      document.body.classList.remove("has-pointer-cursor");
      cursor.classList.remove("is-visible", "is-active", "is-pressed");
    };
    const onPageHide = () => {
      dialogObserver.disconnect();
      cursor.remove();
      document.body.classList.remove("has-site-cursor", "has-pointer-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerout", onLeave, { passive: true });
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
    let index = 0;
    (text.match(/\S+|\s+/gu) || []).forEach((part) => {
      if (/^\s+$/u.test(part)) {
        fragment.append(document.createTextNode(part));
        index += Array.from(part).length;
        return;
      }
      const word = document.createElement("span");
      word.className = "letter-heading__word";
      const letters = letterSegmenter
        ? [...letterSegmenter.segment(part)].map((item) => item.segment)
        : Array.from(part);
      letters.forEach((letter) => {
        const span = document.createElement("span");
        span.className = "letter-heading__char";
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--letter-index", index++);
        span.textContent = letter;
        word.append(span);
      });
      fragment.append(word);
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

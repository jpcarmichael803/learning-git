/* Renders concept cards and wires up GSAP timelines + ScrollTrigger. */
(function () {
  "use strict";

  const concepts = window.CONCEPTS || [];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const tocList = document.getElementById("tocList");
  const main = document.querySelector(".concepts");

  const ICON_REPLAY =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v4h4"/></svg>';

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  /* ---- Build a single card ---- */
  function buildCard(concept, index) {
    const card = el("article", "card");
    card.id = concept.id;

    /* Top: header */
    const header = el("div", "card__header");
    header.appendChild(el("div", "card__index", `${String(index + 1).padStart(2, "0")} — concept`));
    header.appendChild(el("h2", "card__title", concept.title));
    header.appendChild(el("p", "card__tagline", concept.tagline));

    /* Middle: full-width animated stage */
    const stage = el("div", "card__stage");
    const canvas = el("div", "stage__canvas", concept.svg);
    const bar = el("div", "stage__bar");
    const caption = el("div", "stage__caption", "");
    const replay = el("button", "replay", `${ICON_REPLAY}<span>Replay</span>`);
    replay.type = "button";
    replay.setAttribute("aria-label", `Replay the ${concept.title} animation`);
    bar.appendChild(caption);
    bar.appendChild(replay);
    stage.appendChild(canvas);
    stage.appendChild(bar);

    /* Bottom: details in two columns */
    const details = el("div", "card__details");

    const leftCol = el("div", "card__details-left");
    leftCol.appendChild(el("p", "card__desc", concept.description));
    leftCol.appendChild(el("h3", "card__subhead", "Learn more"));
    const res = el("div", "card__resources");
    concept.resources.forEach((r) => {
      const a = el("a", null, r.label);
      a.href = r.url;
      a.target = "_blank";
      a.rel = "noopener";
      res.appendChild(a);
    });
    leftCol.appendChild(res);

    const rightCol = el("div", "card__details-right");
    rightCol.appendChild(el("h3", "card__subhead", "Things to consider"));
    const ul = el("ul", "card__consider");
    concept.considerations.forEach((c) => ul.appendChild(el("li", null, c)));
    rightCol.appendChild(ul);

    details.appendChild(leftCol);
    details.appendChild(rightCol);

    card.appendChild(header);
    card.appendChild(stage);
    card.appendChild(details);

    return { card, svg: canvas.querySelector("svg"), caption, replay };
  }

  /* ---- Build the GSAP context + timeline for a card ---- */
  function buildTimeline({ svg, caption }, concept) {
    const q = gsap.utils.selector(svg);

    // Caption helper: append a step that sets the caption text.
    const cap = (text) =>
      tl.call(() => {
        caption.innerHTML = text.replace(/`([^`]+)`/g, "<code>$1</code>");
      });

    // Stroke-draw helper for any path/line.
    const draw = (selector, vars = {}) => {
      const els = q(selector);
      const lens = els.map((node) =>
        typeof node.getTotalLength === "function" ? node.getTotalLength() : 0
      );
      return tl.fromTo(
        els,
        {
          strokeDasharray: (i) => lens[i],
          strokeDashoffset: (i) => lens[i],
          autoAlpha: 1,
        },
        {
          strokeDashoffset: 0,
          duration: vars.duration || 0.6,
          ease: vars.ease || "power1.inOut",
          stagger: vars.stagger || 0,
        },
        vars.at
      );
    };

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
    const ctx = { tl, q, cap, draw };

    try {
      concept.animate(ctx);
    } catch (err) {
      console.error(`Animation error in "${concept.id}":`, err);
    }
    return tl;
  }

  /* ---- Render everything ---- */
  concepts.forEach((concept, index) => {
    // TOC entry
    const link = el("a", null, concept.title);
    link.href = `#${concept.id}`;
    link.dataset.target = concept.id;
    tocList.appendChild(link);

    // Card
    const parts = buildCard(concept, index);
    main.appendChild(parts.card);

    const tl = buildTimeline(parts, concept);

    const play = () => {
      tl.restart();
    };

    parts.replay.addEventListener("click", play);

    if (prefersReduced) {
      // Show the final state without motion.
      tl.progress(1);
    } else if (window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: parts.card,
        start: "top 82%",
        once: false,
        onEnter: play,
        onEnterBack: play,
      });
      // Cards already on screen at load won't fire onEnter — play them once.
      const r = parts.card.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.82 && r.bottom > 0) play();
    } else {
      play();
    }
  });

  /* ---- Active TOC highlighting ---- */
  const tocLinks = Array.from(tocList.querySelectorAll("a"));
  function setActive(id) {
    tocLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.target === id));
    const active = tocLinks.find((a) => a.dataset.target === id);
    if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  if (window.ScrollTrigger) {
    concepts.forEach((concept) => {
      ScrollTrigger.create({
        trigger: `#${concept.id}`,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => {
          if (self.isActive) setActive(concept.id);
        },
      });
    });
  }

  // Smooth-scroll for TOC + hero links is handled by CSS scroll-behavior.
})();

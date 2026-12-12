(() => {
  "use strict";

  window.__vintageBooted = true;
  document.documentElement.classList.remove("anim-fallback");

  const doc = document.documentElement;
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  let reduceMotion = reduceQuery.matches;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const rAF = (fn) => window.requestAnimationFrame(fn);

  /* ------------------------------------------------------------
     Hero entrance
     ------------------------------------------------------------ */
  const hero = document.querySelector(".hero");
  if (hero) {
    rAF(() => rAF(() => hero.classList.add("is-ready")));
  }

  /* ------------------------------------------------------------
     Header
     ------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };

  /* ------------------------------------------------------------
     Scroll-driven visuals: header, hero depth, image parallax
     ------------------------------------------------------------ */
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));

  const updateScrollVisuals = () => {
    setHeaderState();

    if (hero && !reduceMotion) {
      hero.style.setProperty("--hero-shift", `${Math.min(window.scrollY * 0.12, 110).toFixed(1)}px`);
    }

    if (!reduceMotion && window.innerWidth > 760) {
      const viewportCenter = window.innerHeight / 2;
      parallaxItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
        const intensity = parseFloat(item.getAttribute("data-parallax")) || 0;
        const offset = rect.top + rect.height / 2 - viewportCenter;
        const shift = clamp(offset * -intensity, -38, 38);
        item.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
      });
    } else {
      parallaxItems.forEach((item) => item.style.setProperty("--parallax-y", "0px"));
    }
  };

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    rAF(() => {
      updateScrollVisuals();
      updateJourney();
      scrollTicking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    measureJourney();
    updateJourney();
    updateScrollVisuals();
  });
  setHeaderState();

  /* ------------------------------------------------------------
     Restrained reveals
     ------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll("[data-reveal]"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );

    reveals.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        element.classList.add("is-visible");
      } else {
        revealObserver.observe(element);
      }
    });
  }

  reduceQuery.addEventListener("change", (event) => {
    reduceMotion = event.matches;
    if (reduceMotion) {
      reveals.forEach((element) => element.classList.add("is-visible"));
      parallaxItems.forEach((item) => item.style.setProperty("--parallax-y", "0px"));
      doc.classList.add("anim-fallback");
    } else {
      doc.classList.remove("anim-fallback");
    }
    measureJourney();
    updateJourney();
  });

  /* ------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------ */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  let lastFocused = null;

  const menuIsOpen = () => document.body.classList.contains("menu-open");

  const openMenu = () => {
    if (!mobileMenu || !menuToggle) return;
    lastFocused = document.activeElement;
    document.body.classList.add("menu-open");
    mobileMenu.classList.add("is-open");
    mobileMenu.removeAttribute("inert");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    if (header) header.classList.add("is-open");
    const firstLink = mobileMenu.querySelector("a");
    if (firstLink) {
      void mobileMenu.offsetWidth;
      firstLink.focus({ preventScroll: true });
    }
  };

  const closeMenu = ({ restoreFocus = true } = {}) => {
    if (!mobileMenu || !menuToggle) return;
    document.body.classList.remove("menu-open");
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("inert", "");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    if (header) header.classList.remove("is-open");
    if (restoreFocus) {
      const target = lastFocused instanceof HTMLElement ? lastFocused : menuToggle;
      target.focus({ preventScroll: true });
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      menuIsOpen() ? closeMenu() : openMenu();
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu({ restoreFocus: false }));
    });

    document.addEventListener("keydown", (event) => {
      if (!menuIsOpen()) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        mobileMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && menuIsOpen()) closeMenu({ restoreFocus: false });
    });
  }

  /* ------------------------------------------------------------
     The four ways in
     ------------------------------------------------------------ */
  const chapterRows = Array.from(document.querySelectorAll("[data-row]"));
  const chapterCaption = document.querySelector("[data-row-caption]");
  const chapterCurrent = document.querySelector("[data-row-current]");
  const chapterPanels = new Map(
    Array.from(document.querySelectorAll("[data-image-panel]")).map((panel) => [
      panel.getAttribute("data-image-panel"),
      panel
    ])
  );

  const activateChapter = (row) => {
    const imageKey = row.getAttribute("data-image");
    if (!imageKey) return;
    chapterRows.forEach((item) => item.classList.toggle("is-active", item === row));
    chapterPanels.forEach((panel, key) => panel.classList.toggle("is-active", key === imageKey));
    if (chapterCaption) chapterCaption.textContent = row.getAttribute("data-caption") || "";
    if (chapterCurrent) {
      chapterCurrent.textContent = row.querySelector(".chapter-index")?.textContent || "01";
    }
  };

  chapterRows.forEach((row) => {
    if (hoverQuery.matches) {
      row.addEventListener("mouseenter", () => activateChapter(row));
    }
    row.addEventListener("focus", () => activateChapter(row));
    row.addEventListener("click", () => activateChapter(row));
    row.addEventListener("pointerdown", () => activateChapter(row), { passive: true });
  });

  /* ------------------------------------------------------------
     Menu
     ------------------------------------------------------------ */
  const menuRoot = document.querySelector("[data-menu-root]");
  const menuData = window.VINTAGE_MENU;
  let showMenuState = () => {};

  if (menuRoot && menuData) {
    const modes = menuData.modes;
    const modeButtons = Array.from(menuRoot.querySelectorAll("[data-menu-mode]"));
    const categoriesEl = menuRoot.querySelector("[data-menu-categories]");
    const contentEl = menuRoot.querySelector("[data-menu-content]");
    const countEl = menuRoot.querySelector("[data-menu-count]");
    const catCountEl = menuRoot.querySelector("[data-menu-cat-count]");
    const imageEl = menuRoot.querySelector("[data-menu-image]");
    const asideMedia = menuRoot.querySelector("[data-menu-aside-media]");
    const asideTitle = menuRoot.querySelector("[data-menu-aside-title]");
    const asideKicker = menuRoot.querySelector("[data-menu-kicker]");
    const asideBlurb = menuRoot.querySelector("[data-menu-blurb]");
    const hoursEl = menuRoot.querySelector("[data-menu-hours]");
    const noteEl = menuRoot.querySelector("[data-menu-note]");

    const numberFormat = new Intl.NumberFormat("en-US");
    const formatPrice = (value) =>
      typeof value === "number" ? numberFormat.format(value) : String(value);

    if (hoursEl) hoursEl.textContent = menuData.hoursNote;
    if (noteEl) noteEl.textContent = menuData.menuNote;

    let state = { modeId: "kitchen", categoryId: "small-plates" };
    let swapTimer = null;
    let imageTimer = null;

    const findMode = (modeId) => modes.find((mode) => mode.id === modeId) || modes[0];
    const findCategory = (mode, categoryId) =>
      mode.categories.find((category) => category.id === categoryId) || mode.categories[0];

    const countCategory = (category) =>
      category.groups.reduce((total, group) => total + group.items.length, 0);

    const countMode = (mode) =>
      mode.categories.reduce((total, category) => total + countCategory(category), 0);

    const setActiveModeButtons = () => {
      modeButtons.forEach((button) => {
        const active = button.getAttribute("data-menu-mode") === state.modeId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    const setActiveCategoryButtons = () => {
      categoriesEl.querySelectorAll("[data-menu-cat]").forEach((button) => {
        const active = button.getAttribute("data-menu-cat") === state.categoryId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    const buildCategories = (mode) => {
      categoriesEl.innerHTML = "";
      mode.categories.forEach((category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "menu-cat";
        button.setAttribute("data-menu-cat", category.id);
        button.setAttribute("aria-pressed", "false");
        button.textContent = category.label;
        button.addEventListener("click", () => showMenuState(mode.id, category.id));
        categoriesEl.appendChild(button);
      });
      setActiveCategoryButtons();
    };

    const buildPrice = (item) => {
      if (Array.isArray(item.prices)) {
        const wrap = document.createElement("span");
        wrap.className = "menu-item-prices";
        item.prices.forEach((price) => {
          const span = document.createElement("span");
          span.textContent = price.label;
          const value = document.createElement("b");
          value.textContent = `NPR ${formatPrice(price.value)}`;
          span.appendChild(value);
          wrap.appendChild(span);
        });
        return wrap;
      }

      const price = document.createElement("span");
      price.className = "menu-item-price";
      const value = item.price;
      price.textContent = typeof value === "number" ? `NPR ${formatPrice(value)}` : `NPR ${value}`;
      return price;
    };

    const buildItem = (item) => {
      const article = document.createElement("article");
      article.className = "menu-item";

      const head = document.createElement("div");
      head.className = "menu-item-head";

      const name = document.createElement("h4");
      name.className = "menu-item-name";
      name.textContent = item.name;

      const leader = document.createElement("span");
      leader.className = "menu-item-leader";
      leader.setAttribute("aria-hidden", "true");

      head.append(name, leader, buildPrice(item));
      article.appendChild(head);

      if (item.desc) {
        const desc = document.createElement("p");
        desc.className = "menu-item-desc";
        desc.textContent = item.desc;
        article.appendChild(desc);
      }

      if (item.note) {
        const note = document.createElement("p");
        note.className = "menu-item-note";
        note.textContent = item.note;
        article.appendChild(note);
      }

      return article;
    };

    const buildContent = (category) => {
      contentEl.innerHTML = "";
      const fragment = document.createDocumentFragment();

      category.groups.forEach((group) => {
        const section = document.createElement("section");
        section.className = "menu-group";

        const title = document.createElement("h3");
        title.className = "menu-group-title";
        title.textContent = group.label;
        section.appendChild(title);

        group.items.forEach((item) => section.appendChild(buildItem(item)));
        fragment.appendChild(section);
      });

      contentEl.appendChild(fragment);
      if (catCountEl) catCountEl.textContent = String(countCategory(category)).padStart(2, "0");
    };

    const updateAside = (mode, category) => {
      if (asideKicker) asideKicker.textContent = mode.kicker;
      if (asideTitle) asideTitle.textContent = category.label;
      if (asideBlurb) asideBlurb.textContent = category.blurb || "";

      if (!imageEl || !asideMedia) return;
      const nextImage = category.image ? `/demos/vintage/assets/img/${category.image}.webp` : "";
      asideMedia.classList.toggle("is-empty", !nextImage);

      if (!nextImage) {
        imageEl.removeAttribute("src");
        imageEl.setAttribute("alt", "");
        return;
      }

      const nextSrc = new URL(nextImage, window.location.href).href;
      if (imageEl.src === nextSrc) return;

      imageEl.classList.add("is-swapping");
      window.clearTimeout(imageTimer);
      imageTimer = window.setTimeout(
        () => {
          imageEl.src = nextImage;
          imageEl.alt = `${category.label} at Vintage Dé Home`;
          imageEl.classList.remove("is-swapping");
        },
        reduceMotion ? 0 : 170
      );
    };

    const applyCategory = (mode, category) => {
      buildContent(category);
      updateAside(mode, category);
      setActiveCategoryButtons();
    };

    showMenuState = (modeId, categoryId) => {
      const mode = findMode(modeId);
      const category = findCategory(mode, categoryId);
      state = { modeId: mode.id, categoryId: category.id };

      setActiveModeButtons();
      buildCategories(mode);
      if (countEl) countEl.textContent = String(countMode(mode)).padStart(2, "0");

      window.clearTimeout(swapTimer);
      if (reduceMotion) {
        applyCategory(mode, category);
        return;
      }

      contentEl.classList.add("is-swapping");
      swapTimer = window.setTimeout(() => {
        applyCategory(mode, category);
        contentEl.classList.remove("is-swapping");
      }, 150);
    };

    modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = findMode(button.getAttribute("data-menu-mode"));
        showMenuState(mode.id, mode.categories[0].id);
      });
    });

    categoriesEl.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const buttons = Array.from(categoriesEl.querySelectorAll("[data-menu-cat]"));
      const index = buttons.indexOf(document.activeElement);
      if (index === -1) return;
      event.preventDefault();
      const next = event.key === "ArrowRight" ? (index + 1) % buttons.length : (index - 1 + buttons.length) % buttons.length;
      buttons[next].focus();
    });

    showMenuState(state.modeId, state.categoryId);
  }

  const menuJumpLinks = Array.from(
    document.querySelectorAll("a[data-menu-category], a[data-menu-mode]")
  );
  menuJumpLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const categoryId = link.getAttribute("data-menu-category");
      const modeId = link.getAttribute("data-menu-mode");
      if (!categoryId && !modeId) return;
      if (!menuData) return;

      event.preventDefault();

      if (categoryId) {
        const mode = menuData.modes.find((item) =>
          item.categories.some((category) => category.id === categoryId)
        );
        if (mode) showMenuState(mode.id, categoryId);
      } else {
        const mode = menuData.modes.find((item) => item.id === modeId);
        if (mode) showMenuState(mode.id, mode.categories[0].id);
      }

      const target = document.getElementById("menu");
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    });
  });

  /* ------------------------------------------------------------
     Food journey: pinned horizontal on desktop, native swipe on mobile
     ------------------------------------------------------------ */
  const journey = document.querySelector(".journey");
  const journeyTrack = document.querySelector("[data-journey-track]");
  const journeyWrap = journey?.querySelector(".journey-track-wrap");
  const journeyPanels = Array.from(document.querySelectorAll(".journey-panel"));
  const journeyProgress = document.querySelector("[data-journey-progress]");
  const journeyCurrent = document.querySelector("[data-journey-current]");
  let journeyIndex = -1;

  const pinJourney = () => window.innerWidth > 760 && !reduceMotion;

  function measureJourney() {
    if (!journey || !journeyTrack) return;
    if (pinJourney()) {
      const extra = Math.max(0, journeyTrack.scrollWidth - window.innerWidth + 32);
      journey.style.setProperty("--journey-extra", `${extra}px`);
    } else {
      journey.style.removeProperty("--journey-extra");
      journeyTrack.style.transform = "";
    }
  }

  function updateJourney() {
    if (!journey || !journeyTrack || !journeyPanels.length) return;

    let progress = 0;

    if (pinJourney()) {
      const total = journey.offsetHeight - window.innerHeight;
      const rect = journey.getBoundingClientRect();
      progress = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      const maxTravel = Math.max(0, journeyTrack.scrollWidth - window.innerWidth);
      journeyTrack.style.transform = `translate3d(${-(maxTravel * progress).toFixed(2)}px, 0, 0)`;
    } else if (journeyWrap) {
      const max = journeyWrap.scrollWidth - journeyWrap.clientWidth;
      progress = max > 0 ? clamp(journeyWrap.scrollLeft / max, 0, 1) : 0;
    }

    if (journeyProgress) journeyProgress.style.transform = `scaleX(${progress})`;

    let closest = 0;
    let closestDistance = Infinity;
    journeyPanels.forEach((panel, index) => {
      const rect = panel.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    if (closest !== journeyIndex) {
      journeyIndex = closest;
      if (journeyCurrent) journeyCurrent.textContent = String(closest + 1).padStart(2, "0");
    }
  }

  if (journey && journeyTrack) {
    measureJourney();
    updateJourney();
    if (journeyWrap) journeyWrap.addEventListener("scroll", () => rAF(updateJourney), { passive: true });
    document.fonts?.ready.then(() => {
      measureJourney();
      updateJourney();
    });
    window.addEventListener("load", () => {
      measureJourney();
      updateJourney();
    });
  }

  /* ------------------------------------------------------------
     Guestbook
     ------------------------------------------------------------ */
  const reviewStage = document.querySelector("[data-review-stage]");
  const reviewTrack = document.querySelector("[data-review-track]");
  const reviewCards = Array.from(document.querySelectorAll("[data-review]"));
  const reviewPrev = document.querySelector("[data-review-prev]");
  const reviewNext = document.querySelector("[data-review-next]");
  const reviewCurrent = document.querySelector("[data-review-current]");
  const reviewProgress = document.querySelector("[data-review-progress]");
  let reviewIndex = 0;
  let reviewTicking = false;

  const updateReviews = () => {
    if (!reviewTrack || !reviewCards.length) return;
    const trackRect = reviewTrack.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let closestDistance = Infinity;

    reviewCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    reviewIndex = closest;
    reviewCards.forEach((card, index) => card.classList.toggle("is-active", index === closest));
    if (reviewCurrent) reviewCurrent.textContent = String(closest + 1).padStart(2, "0");
    if (reviewProgress) reviewProgress.style.transform = `scaleX(${(closest + 1) / reviewCards.length})`;
    if (reviewPrev) reviewPrev.disabled = closest === 0;
    if (reviewNext) reviewNext.disabled = closest === reviewCards.length - 1;
  };

  const goToReview = (index) => {
    if (!reviewTrack || !reviewCards.length) return;
    const next = clamp(index, 0, reviewCards.length - 1);
    const card = reviewCards[next];
    const left = card.offsetLeft - reviewTrack.offsetLeft;
    reviewTrack.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (reviewStage && reviewTrack && reviewCards.length) {
    reviewTrack.addEventListener(
      "scroll",
      () => {
        if (reviewTicking) return;
        reviewTicking = true;
        rAF(() => {
          updateReviews();
          reviewTicking = false;
        });
      },
      { passive: true }
    );

    reviewPrev?.addEventListener("click", () => goToReview(reviewIndex - 1));
    reviewNext?.addEventListener("click", () => goToReview(reviewIndex + 1));

    reviewTrack.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToReview(reviewIndex - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToReview(reviewIndex + 1);
      }
    });

    updateReviews();
    document.fonts?.ready.then(updateReviews);
  }

  /* ------------------------------------------------------------
     Anchors: restore a clean hash target and close menus
     ------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (menuIsOpen()) closeMenu({ restoreFocus: false });
    });
  });

  /* ------------------------------------------------------------
     First pass
     ------------------------------------------------------------ */
  updateScrollVisuals();
  measureJourney();
  updateJourney();
  updateReviews();
})();

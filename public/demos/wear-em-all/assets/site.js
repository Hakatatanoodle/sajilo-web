(() => {
  "use strict";

  const WHATSAPP_NUMBER = "9779851079902";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------
     Product enquiry links
     Every product action opens WhatsApp with its own product name.
     ------------------------------------------------------------ */
  const enquiryUrl = (product) => {
    const message = `Hi Wear 'Em All! I'm interested in the ${product}. Could you share its availability and price?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  document.querySelectorAll("[data-inquire]").forEach((link) => {
    const product = link.getAttribute("data-product");
    if (!product) return;
    link.href = enquiryUrl(product);
    link.target = "_blank";
    link.rel = "noopener";
  });

  /* ------------------------------------------------------------
     Collection filters
     ------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const productGrid = document.getElementById("product-grid");
  const products = productGrid
    ? Array.from(productGrid.querySelectorAll(".product"))
    : [];
  const visibleCount = document.getElementById("visible-count");

  const setFilter = (filter) => {
    if (!productGrid) return;

    let shown = 0;

    filterButtons.forEach((button) => {
      const active = button.getAttribute("data-filter") === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    products.forEach((product) => {
      const matches =
        filter === "all" || product.getAttribute("data-category") === filter;
      product.hidden = !matches;
      if (matches) shown += 1;
    });

    productGrid.classList.toggle("is-filtered", filter !== "all");

    if (visibleCount) {
      visibleCount.textContent = String(shown).padStart(2, "0");
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setFilter(button.getAttribute("data-filter") || "all");
    });
  });

  document.querySelectorAll("[data-brand-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const filter = link.getAttribute("data-brand-filter");
      if (filter) setFilter(filter);
    });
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
    const firstLink = mobileMenu.querySelector("a");
    if (firstLink) {
      // Force the now-open styles to apply before moving focus; focusing an
      // element that is still visibility:hidden is silently ignored.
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
    if (restoreFocus) {
      const focusTarget = lastFocused instanceof HTMLElement ? lastFocused : menuToggle;
      focusTarget.focus({ preventScroll: true });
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
        mobileMenu.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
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
      if (window.innerWidth > 1024 && menuIsOpen()) {
        closeMenu({ restoreFocus: false });
      }
    });
  }

  /* ------------------------------------------------------------
     Restrained scroll reveals
     ------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!revealElements.length) return;

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealElements.forEach((element) => {
    // Content already in view on load should appear straight away.
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.classList.add("is-visible");
    } else {
      observer.observe(element);
    }
  });

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    }
  });
})();

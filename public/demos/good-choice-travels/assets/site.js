/* ==========================================================================
   Good Choice Travels & Tours — concept demo behaviour (SajiloWeb)
   One IIFE, no dependencies, no globals. Progressive enhancement:
   everything stays readable and usable with JS off or reduced motion on.
   1 helpers · 2 header & menu · 3 hero + ticket · 4 reveals
   5 scroll scenes (arch, ticker, chapters) · 6 carousel · 7 route
   8 lightbox · 9 composer · 10 init
   ========================================================================== */
(function () {
  'use strict';

  /* 1. HELPERS */
  var doc = document, root = doc.documentElement;
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, isFinite(v) ? v : a)); }
  function clamp01(v) { return clamp(v, 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function media(q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; }
  function onMQ(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  function debounce(fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; }

  var reduce = media('(prefers-reduced-motion: reduce)');
  var pinsMQ = media('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  var archMQ = media('(min-width: 768px)');
  var deskMQ = media('(min-width: 1025px)');

  /* 2. HEADER & MOBILE MENU */
  var header = $('#site-header');
  var navToggle = $('#nav-toggle'), mobileMenu = $('#mobile-menu'), menuBackdrop = $('#menu-backdrop');
  var menuLastFocus = null;

  function onScrollHeader() {
    if (header) header.classList.toggle('is-stuck', (window.pageYOffset || window.scrollY || 0) > 40);
  }

  function setMenu(open, restoreFocus) {
    if (!mobileMenu || !navToggle) return;
    root.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      menuLastFocus = doc.activeElement;
      var first = $('a, button', mobileMenu);
      if (first) first.focus({ preventScroll: true });
    } else if (restoreFocus !== false) {
      var back = (menuLastFocus && mobileMenu.contains(menuLastFocus) === false) ? menuLastFocus : navToggle;
      if (back && typeof back.focus === 'function') back.focus({ preventScroll: true });
      menuLastFocus = null;
    }
  }

  function initHeader() {
    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', function () {
        setMenu(!root.classList.contains('menu-open'), true);
      });
      if (menuBackdrop) menuBackdrop.addEventListener('click', function () { setMenu(false, true); });
      mobileMenu.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a') : null;
        if (link) setMenu(false, false);
      });
      doc.addEventListener('keydown', function (e) {
        if (!root.classList.contains('menu-open')) return;
        if (e.key === 'Escape' || e.keyCode === 27) { setMenu(false, true); return; }
        if (e.key !== 'Tab') return;
        var items = [navToggle].concat($$('a[href], button:not([disabled])', mobileMenu));
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      onMQ(deskMQ, function (e) { if (e.matches) setMenu(false, false); });
    }
    onScrollHeader();
  }

  /* 3. HERO LOAD TRIGGER + BOARDING-PASS TICKET ROTATOR */
  var hero = $('.hero');
  var heroLoaded = false;
  var destinations = [['KTM', 'Kathmandu'], ['PKR', 'Pokhara'], ['AYJ', 'Ayodhya'], ['DXB', 'Dubai'], ['DOH', 'Doha'], ['KUL', 'Kuala Lumpur']];
  var ticketTimer = null, ticketIdx = 0, ticketCur = null, ticketPaused = false;

  function ticketOnScreen() {
    var t = $('.hero__ticket');
    return !!(t && window.getComputedStyle(t).display !== 'none');
  }

  function ticketStep() {
    if (ticketPaused || doc.hidden || reduce.matches) return;
    var mask = $('.ticket__mask');
    if (!mask || !ticketCur) return;
    ticketIdx = (ticketIdx + 1) % destinations.length;
    var next = doc.createElement('div');
    next.className = 'ticket__dest is-in';
    var code = doc.createElement('span'); code.className = 'ticket__code'; code.textContent = destinations[ticketIdx][0];
    var city = doc.createElement('span'); city.className = 'ticket__city'; city.textContent = destinations[ticketIdx][1];
    next.appendChild(code); next.appendChild(city);
    var old = ticketCur;
    mask.appendChild(next);
    old.classList.add('is-out');
    ticketCur = next;
    setTimeout(function () {
      if (old.parentNode) old.parentNode.removeChild(old);
      next.classList.remove('is-in');
    }, 480);
  }

  function startTicket() {
    if (ticketTimer || reduce.matches || !ticketOnScreen()) return;
    var mask = $('.ticket__mask');
    ticketCur = mask ? $('.ticket__dest', mask) : null;
    if (!ticketCur) return;
    ticketTimer = setInterval(ticketStep, 2800);
  }

  function loadHero() {
    if (heroLoaded || !hero) return;
    heroLoaded = true;
    hero.classList.add('is-loaded');
    $$('[data-trigger="load"]', hero).forEach(function (el) { el.classList.add('is-in'); });
    startTicket();
  }

  function initHero() {
    if (!hero) return;
    var ticket = $('.hero__ticket');
    if (ticket) {
      ticket.addEventListener('pointerenter', function () { ticketPaused = true; });
      ticket.addEventListener('pointerleave', function () { ticketPaused = false; });
    }
    if (doc.readyState === 'complete') loadHero();
    window.addEventListener('load', loadHero);
    setTimeout(loadHero, 700);
    onMQ(reduce, function () { if (reduce.matches && ticketTimer) { clearInterval(ticketTimer); ticketTimer = null; } });
  }

  /* 4. SPLITTER + REVEALS */
  function splitChars(el) {
    if (!el || el.classList.contains('is-split')) return;
    var lines = [[]];
    Array.prototype.forEach.call(el.childNodes, function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/\s+/).forEach(function (w) { if (w) lines[lines.length - 1].push(w); });
      } else if (node.nodeType === 1 && node.tagName === 'BR') {
        lines.push([]);
      } else if (node.nodeType === 1) {
        node.textContent.split(/\s+/).forEach(function (w) { if (w) lines[lines.length - 1].push(w); });
      }
    });
    lines = lines.filter(function (l) { return l.length; });
    var text = lines.map(function (l) { return l.join(' '); }).join(' ');
    el.textContent = '';
    var sr = doc.createElement('span'); sr.className = 'sr-only'; sr.textContent = text; el.appendChild(sr);
    var vis = doc.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    var i = 0;
    lines.forEach(function (words) {
      var ln = doc.createElement('span'); ln.className = 'ln';
      words.forEach(function (word, wi) {
        var w = doc.createElement('span'); w.className = 'w';
        Array.from(word).forEach(function (chr) {
          var c = doc.createElement('span'); c.className = 'ch'; c.style.setProperty('--i', i++); c.textContent = chr; w.appendChild(c);
        });
        ln.appendChild(w);
        if (wi < words.length - 1) ln.appendChild(doc.createTextNode(' '));
      });
      vis.appendChild(ln);
    });
    el.appendChild(vis);
    el.classList.add('is-split');
  }

  function splitWords(el) {
    if (!el || el.classList.contains('is-split')) return;
    var parts = [];
    Array.prototype.forEach.call(el.childNodes, function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/\s+/).forEach(function (w) { if (w) parts.push(w); });
      } else if (node.nodeType === 1 && node.tagName === 'BR') {
        parts.push(null);
      } else if (node.nodeType === 1) {
        node.textContent.split(/\s+/).forEach(function (w) { if (w) parts.push(w); });
      }
    });
    var text = parts.filter(function (p) { return p; }).join(' ');
    el.textContent = '';
    var sr = doc.createElement('span'); sr.className = 'sr-only'; sr.textContent = text; el.appendChild(sr);
    var vis = doc.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    var i = 0, gap = false;
    parts.forEach(function (p) {
      if (p === null) { vis.appendChild(doc.createElement('br')); gap = false; return; }
      if (gap) vis.appendChild(doc.createTextNode(' '));
      gap = true;
      var w = doc.createElement('span'); w.className = 'wd'; w.style.setProperty('--i', i++); w.textContent = p; vis.appendChild(w);
    });
    el.appendChild(vis);
    el.classList.add('is-split');
  }

  var revealIO = null, wipeIO = null, composerIO = null;

  function initReveals() {
    var items = $$('[data-reveal]');
    if (reduce.matches || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      $$('[data-wipe]').forEach(function (el) { el.classList.add('is-in'); });
      var cf = $('#trip-form'); if (cf) cf.classList.add('is-in');
      return;
    }
    items.forEach(function (el) {
      var type = el.getAttribute('data-reveal');
      if (type === 'chars') splitChars(el);
      else if (type === 'words') splitWords(el);
    });
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -20% 0px', threshold: 0 });
    items.forEach(function (el) { if (el.getAttribute('data-trigger') !== 'load') revealIO.observe(el); });

    wipeIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); wipeIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -35% 0px', threshold: 0 });
    $$('[data-wipe]').forEach(function (el) { wipeIO.observe(el); });

    var composer = $('#trip-form');
    if (composer) {
      composerIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); composerIO.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -25% 0px', threshold: 0 });
      composerIO.observe(composer);
    }
  }

  /* 5. SCROLL SCENE ENGINE + SCENES */
  var scenes = [];
  var rafId = 0;

  function requestTick() {
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  function tick() {
    rafId = 0;
    var again = false;
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      if (s.active === false) continue;
      if (s.tick() === true) again = true;
    }
    if (again) requestTick();
  }

  function registerScene(scene, margin) {
    scene.active = false;
    scenes.push(scene);
    if (!('IntersectionObserver' in window)) { scene.active = true; return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        scene.active = e.isIntersecting;
        if (scene.active) requestTick();
      });
    }, { rootMargin: margin || '25% 0px 25% 0px', threshold: 0 });
    io.observe(scene.el);
    scene.io = io;
  }

  function initArch() {
    var intro = $('.intro');
    if (!intro) return;
    function update() {
      if (reduce.matches || !archMQ.matches) { intro.style.removeProperty('--arch-r'); intro.style.removeProperty('--arch-pull'); return false; }
      var vh = window.innerHeight || 1;
      var rect = intro.getBoundingClientRect();
      var p = clamp01((vh - rect.top) / (vh * 0.65));
      var r = lerp(0.5 * window.innerWidth, 420, p);
      intro.style.setProperty('--arch-r', r.toFixed(1) + 'px');
      intro.style.setProperty('--arch-pull', '-10vh');
      return false;
    }
    registerScene({ el: intro, tick: update }, '40% 0px 40% 0px');
    var reset = function () {
      if (!archMQ.matches || reduce.matches) { intro.style.removeProperty('--arch-r'); intro.style.removeProperty('--arch-pull'); }
      requestTick();
    };
    onMQ(archMQ, reset);
    onMQ(reduce, reset);
  }

  function initTicker() {
    var section = $('.ticker');
    if (!section) return;
    var rows = $$('.ticker__row', section);
    if (rows.length < 2) return;
    var cur = 0, target = 0, reset = false;

    function computeTarget() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var prog = clamp((vh / 2 - rect.top - rect.height / 2) / (vh / 2 + rect.height / 2), -1, 1);
      var maxShift = Math.min((window.innerWidth <= 767 ? 0.12 : 0.2) * window.innerWidth, 320);
      return prog * maxShift;
    }

    registerScene({
      el: section,
      tick: function () {
        if (reduce.matches) {
          if (!reset) { reset = true; cur = target = 0; rows[0].style.transform = ''; rows[1].style.transform = ''; }
          return false;
        }
        reset = false;
        if (this.active) target = computeTarget();
        cur += (target - cur) * 0.12;
        if (Math.abs(target - cur) < 0.1) cur = target;
        rows[0].style.transform = 'translate3d(' + cur.toFixed(2) + 'px,0,0)';
        rows[1].style.transform = 'translate3d(' + (-cur).toFixed(2) + 'px,0,0)';
        return this.active || cur !== target;
      }
    }, '30% 0px 30% 0px');
    onMQ(reduce, function () { requestTick(); });
  }

  var chapterStates = [];

  function initChapters() {
    $$('.chapter').forEach(function (el) {
      var pin = $('.chapter__pin', el), mark = $('.chapter__mark', el);
      var cards = $$('.pin-card', el);
      if (!pin || !cards.length) return;
      var dist = parseInt(el.getAttribute('data-pin'), 10) || 2600;
      var step = parseFloat(el.getAttribute('data-step')) || 0.1;
      var st = { el: el, pin: pin, mark: mark, cards: cards, dist: dist, step: step, pinned: false, active: false };

      st.clear = function () {
        el.classList.remove('is-pinned');
        el.style.height = '';
        cards.forEach(function (c) { c.style.transform = ''; });
        if (mark) { mark.style.removeProperty('--mk'); mark.style.removeProperty('--mk-o'); }
        st.pinned = false;
        if (!$('.chapter.is-pinned')) root.classList.remove('pins-on');
      };

      st.tick = function () {
        if (!st.pinned) return false;
        var vh = window.innerHeight || 1;
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -vh * 0.4 || rect.top > vh * 1.4) return false;
        var total = el.offsetHeight - vh;
        var p = clamp01(-rect.top / (total > 0 ? total : 1));
        var startY = vh * 0.92;
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i];
          var off = i * step;
          var q = clamp01((p - off) / (1 - off));
          var y = lerp(startY, -1.35 * c.offsetHeight, q);
          c.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
        }
        if (mark) {
          mark.style.setProperty('--mk', (1 + p * 0.5).toFixed(3));
          mark.style.setProperty('--mk-o', (0.06 - p * 0.03).toFixed(3));
        }
        return false;
      };

      chapterStates.push(st);
      registerScene({
        el: el,
        tick: function () { return st.tick(); }
      }, '20% 0px 20% 0px');
    });
    layoutPins();
    onMQ(pinsMQ, layoutPins);
  }

  function layoutPins() {
    chapterStates.forEach(function (st) {
      if (pinsMQ.matches) {
        root.classList.add('pins-on');
        st.el.classList.add('is-pinned');
        st.el.style.height = (window.innerHeight + st.dist) + 'px';
        st.pinned = true;
      } else if (st.pinned) {
        st.clear();
      }
    });
    requestTick();
  }

  /* 6. CAROUSEL (native scroll-snap rail) */
  function initCarousel() {
    var rail = $('#services-rail');
    if (!rail) return;
    var prevBtn = $('#svc-prev'), nextBtn = $('#svc-next');
    var cards = $$('.tcard', rail);
    if (!cards.length) return;
    var gap = 0, revealed = false, revealedTimer = null, autoTimer = null, inView = false, paused = false;

    function measure() {
      var cs = window.getComputedStyle(rail);
      gap = parseFloat(cs.columnGap || cs.gap) || 0;
    }
    function stepWidth() { return cards[0].getBoundingClientRect().width + gap; }
    function go(dir) {
      var max = rail.scrollWidth - rail.clientWidth;
      if (max <= 2) return;
      var s = stepWidth(), left = rail.scrollLeft, target;
      if (dir > 0) target = left >= max - 4 ? 0 : Math.min(max, left + s);
      else target = left <= 4 ? max : Math.max(0, left - s);
      if (rail.scrollTo) rail.scrollTo({ left: target, behavior: reduce.matches ? 'auto' : 'smooth' });
      else rail.scrollLeft = target;
    }
    function autoTick() {
      if (paused || doc.hidden || !inView || reduce.matches) return;
      go(1);
    }
    function startAuto() {
      if (autoTimer || reduce.matches) return;
      autoTimer = setInterval(autoTick, 4500);
    }
    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stopAuto(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stopAuto(); go(-1); }
    });
    if (nextBtn) nextBtn.addEventListener('click', function () { stopAuto(); go(1); });
    if (prevBtn) prevBtn.addEventListener('click', function () { stopAuto(); go(-1); });
    ['pointerenter', 'focusin', 'pointerdown', 'touchstart'].forEach(function (ev) {
      rail.addEventListener(ev, function () { paused = true; }, ev === 'touchstart' || ev === 'pointerdown' ? { passive: true } : false);
    });
    ['pointerleave', 'focusout'].forEach(function (ev) {
      rail.addEventListener(ev, function () { paused = false; });
    });
    document.addEventListener('visibilitychange', function () { if (!doc.hidden) measure(); });
    onMQ(reduce, function () { if (reduce.matches) stopAuto(); });

    measure();
    if ('IntersectionObserver' in window) {
      var ioReveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || revealed) return;
          revealed = true;
          rail.classList.add('is-in');
          ioReveal.unobserve(rail);
          revealedTimer = setTimeout(function () { rail.classList.add('is-revealed'); }, 250 * cards.length + 750);
          setTimeout(startAuto, 250 * cards.length + 800);
        });
      }, { rootMargin: '0px 0px -50% 0px', threshold: 0 });
      ioReveal.observe(rail);
      var ioView = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { inView = e.isIntersecting; });
      }, { threshold: 0.25 });
      ioView.observe(rail);
    } else {
      rail.classList.add('is-in', 'is-revealed');
    }
    window.addEventListener('resize', debounce(measure, 150));
  }

  /* 7. ROUTE RAIL */
  function initRoute() {
    var route = $('#yatra-route');
    if (!route) return;
    if (reduce.matches || !('IntersectionObserver' in window)) { route.classList.add('is-in'); return; }
    var track = $('.route__track', route) || route;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { route.classList.add('is-in'); io.disconnect(); }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -12% 0px' });
    io.observe(track);
  }

  /* 8. GALLERY LIGHTBOX */
  function initLightbox() {
    var dialog = $('#lightbox');
    if (!dialog) return;
    var img = $('#lightbox-img'), cap = $('#lightbox-cap');
    var closeBtn = $('#lightbox-close'), prevBtn = $('#lightbox-prev'), nextBtn = $('#lightbox-next');
    var firstSet = $('.gallery__set');
    if (!firstSet || !img || !cap) return;
    var shots = $$('.gallery__tile', firstSet).map(function (tile) {
      var im = $('img', tile), c = $('.gallery__cap', tile);
      return { src: im ? im.getAttribute('src') : '', alt: im ? (im.getAttribute('alt') || '') : '', cap: c ? c.textContent : '' };
    });
    if (!shots.length) return;
    var idx = 0, lastTile = null, swapTimer = null, opened = false;

    function show(i, animate) {
      idx = ((i % shots.length) + shots.length) % shots.length;
      var s = shots[idx];
      function apply() { img.setAttribute('src', s.src); img.setAttribute('alt', s.alt); cap.textContent = s.cap; }
      clearTimeout(swapTimer);
      if (animate && !reduce.matches) {
        img.classList.add('is-swapping');
        swapTimer = setTimeout(function () { apply(); img.classList.remove('is-swapping'); }, 160);
      } else { img.classList.remove('is-swapping'); apply(); }
    }
    function open(tile, i) {
      lastTile = tile;
      show(i, false);
      opened = true;
      if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
      else dialog.setAttribute('open', '');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      if (!opened) return;
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else { dialog.removeAttribute('open'); onClosed(); }
    }
    function onClosed() {
      opened = false;
      img.removeAttribute('src'); img.setAttribute('alt', '');
      if (lastTile && typeof lastTile.focus === 'function') lastTile.focus({ preventScroll: true });
      lastTile = null;
    }

    $$('[data-lightbox]').forEach(function (tile) {
      tile.addEventListener('click', function () {
        open(tile, parseInt(tile.getAttribute('data-lightbox'), 10) || 0);
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { show(idx - 1, true); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(idx + 1, true); });
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dialog.addEventListener('close', onClosed);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.classList.contains('lightbox__inner')) close();
    });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1, true); }
    });
  }

  /* 9. WHATSAPP COMPOSER */
  function initComposer() {
    var form = $('#trip-form');
    if (!form) return;
    $$('.field', form).forEach(function (f, i) { f.style.setProperty('--fi', i); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var el = form.elements;
      var name = (el['name'].value || '').trim().slice(0, 60);
      var need = el['service'].value;
      var route = (el['route'].value || '').trim().slice(0, 80);
      var when = (el['when'].value || '').trim().slice(0, 60);
      var notes = (el['notes'].value || '').trim().slice(0, 300);
      var parts = ['Namaste Good Choice Travels & Tours!'];
      if (name) parts.push('My name is ' + name + '.');
      parts.push(need ? 'I need help with: ' + need + '.' : "I'd like to plan a trip.");
      if (route) parts.push('Route: ' + route + '.');
      if (when) parts.push('When: ' + when + '.');
      if (notes) parts.push('Note: ' + notes);
      parts.push('Please share the details. Thank you!');
      var url = 'https://wa.me/9779854021646?text=' + encodeURIComponent(parts.join(' '));
      var win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url;
    });
  }

  /* 10. INIT */
  function init() {
    initHeader();
    initHero();
    initReveals();
    initArch();
    initTicker();
    initChapters();
    initCarousel();
    initRoute();
    initLightbox();
    initComposer();

    window.addEventListener('scroll', function () { onScrollHeader(); requestTick(); }, { passive: true });
    window.addEventListener('resize', debounce(function () { layoutPins(); requestTick(); }, 150));
    document.addEventListener('visibilitychange', function () { if (!doc.hidden) requestTick(); });
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
      doc.fonts.ready.then(function () { layoutPins(); requestTick(); });
    }
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();

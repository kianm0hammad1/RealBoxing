/* ==========================================================================
   REAL BOXING — shared site behaviour
   Reads window.RB_CONFIG (js/config.js) and renders every data-driven
   component: header, footer, media placeholders, fighters, services, pricing,
   testimonials, gallery + lightbox, CTA bands, enquiry form, analytics.
   No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  const CFG = window.RB_CONFIG;
  if (!CFG) { console.error('REAL BOXING: js/config.js failed to load.'); return; }

  /* ---------- tiny helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  const fill = (val, prompt) => (val ? esc(val) : '<span class="fill">' + esc(prompt) + '</span>');
  const paras = (t) => String(t).split(/\n\s*\n/).map((p) => '<p>' + esc(p.trim()) + '</p>').join('');

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>',
    image: '<svg class="ph__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3.5" y="5.5" width="25" height="21"/><circle cx="11" cy="12.5" r="2.4"/><path d="M3.5 22.5l7-6 5.5 4.5 4-3.5 8.5 7"/></svg>',
    video: '<svg class="ph__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3.5" y="6.5" width="25" height="19"/><path d="M13.5 11.5v9l7.5-4.5z"/></svg>',
    map: '<svg class="ph__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M16 28s9-8.2 9-15a9 9 0 10-18 0c0 6.800 9 15 9 15z"/><circle cx="16" cy="13" r="3.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M21 12H4M10 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>'
  };

  const page = document.body.dataset.page || '';
  const WORDMARK = '<a class="brand" href="index.html" aria-label="REAL BOXING — home"><img class="brand__logo" src="images/logo-96.png" width="48" height="48" alt=""><span class="wordmark"><span>REAL</span> <b>BOXING</b></span></a>';

  /* ======================================================================
     WhatsApp + booking links
     ====================================================================== */
  const waNumber = () => String(CFG.contact.whatsappNumber || '').replace(/\D/g, '');
  function waHref(msg) {
    const n = waNumber();
    return n.length >= 8 ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg || CFG.contact.whatsappDefaultMessage) : null;
  }
  function waMessage(id) {
    if (!id || id === 'default') return CFG.contact.whatsappDefaultMessage;
    if (id.indexOf('package:') === 0) {
      const p = CFG.packages.find((x) => x.id === id.slice(8));
      return p ? 'Hello REAL BOXING, I am interested in the ' + p.name + '. Could you please send me more information and availability?' : CFG.contact.whatsappDefaultMessage;
    }
    const s = CFG.services.find((x) => x.id === id);
    return s ? 'Hello REAL BOXING, I am interested in ' + s.title + '. Could you please send me more information and availability?' : CFG.contact.whatsappDefaultMessage;
  }
  /* Every [data-wa] link opens WhatsApp when a number is configured; otherwise it goes to the enquiry form. */
  function upgradeWa(root) {
    $$('[data-wa]', root).forEach((a) => {
      const id = a.dataset.wa;
      const h = waHref(a.dataset.waMsg || waMessage(id));
      if (h) {
        a.href = h; a.target = '_blank'; a.rel = 'noopener noreferrer';
        if (a.dataset.waLabel) { const l = $('.lbl', a); if (l) l.textContent = a.dataset.waLabel; }
      } else {
        const svc = CFG.services.some((s) => s.id === id) ? '?service=' + id : '';
        a.href = 'contact.html' + svc + '#enquiry';
        a.removeAttribute('target');
        if (a.dataset.waFallback) { const l = $('.lbl', a); if (l) l.textContent = a.dataset.waFallback; }
      }
    });
  }

  /* ======================================================================
     Media + placeholder system
     ====================================================================== */
  const extras = {
    map: { kind: 'map', ratio: '4:3', file: '', orientation: 'Landscape', minRes: 'Responsive embed',
      hint: 'Google map goes here.', instruction: 'Google Maps embed (set contact.location.mapEmbedUrl).',
      alt: 'Map showing the REAL BOXING training location in Dubai' }
  };
  const A = (k) => CFG.assets[k] || extras[k];
  const isLive = (k) => CFG.site.assetMode !== 'manifest' || (CFG.site.liveAssets || []).indexOf(k) > -1;

  function phHTML(a, hero) {
    const icon = a.kind === 'video' ? I.video : a.kind === 'map' ? I.map : I.image;
    return '<div class="ph' + (hero ? ' ph--hero' : '') + '" role="img" aria-label="' + esc(a.hint) + '"><div class="ph__inner">' + icon +
      '<p class="ph__text">' + esc(a.hint) + '</p></div></div>';
  }

  function loadImage(el, a) {
    const img = new Image();
    img.alt = a.alt || '';
    img.decoding = 'async';
    img.onload = function () { const p = $('.ph', el); if (p) p.remove(); el.appendChild(img); el.classList.add('has-media'); };
    img.src = 'images/' + a.file;
  }
  function loadVideo(el, a) {
    const v = document.createElement('video');
    v.playsInline = true;
    v.setAttribute('aria-label', a.alt || 'REAL BOXING video');
    const ambient = a.playback === 'ambient' && !el.dataset.controls;
    if (ambient) {
      v.muted = true; v.setAttribute('muted', ''); v.loop = true; v.preload = 'auto';
      if (reduceMotion) v.controls = true;
    } else { v.controls = true; v.preload = 'metadata'; }
    v.onloadedmetadata = function () {
      const p = $('.ph', el); if (p) p.remove();
      el.appendChild(v); el.classList.add('has-media');
      if (ambient && !reduceMotion) { const pr = v.play(); if (pr && pr.catch) pr.catch(function () { v.controls = true; }); }
    };
    v.onerror = function () {
      if (a.fallback && isLive(a.fallback) && CFG.assets[a.fallback]) loadImage(el, CFG.assets[a.fallback]);
    };
    v.src = 'videos/' + a.file;
  }
  function loadMedia(el) {
    const a = A(el.dataset.asset);
    if (!a) return;
    if (a.kind === 'video') loadVideo(el, a); else loadImage(el, a);
  }
  function mountMap(el) {
    const u = CFG.contact.location.mapEmbedUrl || '';
    if (!/^https:\/\/(www\.google\.com\/maps\/embed|maps\.google\.com\/maps)/.test(u)) return;
    el.innerHTML = '<iframe src="' + esc(u) + '" title="Map of the REAL BOXING training location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;filter:grayscale(1) invert(.92) contrast(.9)"></iframe>';
  }

  const mediaIO = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { mediaIO.unobserve(e.target); loadMedia(e.target); } });
      }, { rootMargin: '600px 0px' })
    : null;

  /* Turns every <div data-asset="key"> into a sized media box with placeholder, swapping in the real file when present. */
  function hydrate(root) {
    $$('[data-asset]:not([data-ready])', root).forEach(function (el) {
      el.dataset.ready = '1';
      const key = el.dataset.asset;
      const a = A(key);
      if (!a) { console.warn('REAL BOXING: unknown asset key "' + key + '"'); return; }
      el.classList.add('media');
      const cover = el.dataset.variant === 'cover';
      if (cover) el.classList.add('media--cover');
      const parts = String(el.dataset.ratio || a.ratio || '16:9').split(':').map(parseFloat);
      el.style.setProperty('--ratio', parts[0] + ' / ' + parts[1]);
      el.style.setProperty('--rn', String(parts[0] / parts[1]));
      el.innerHTML = phHTML(a, cover);
      if (a.kind === 'map') { mountMap(el); return; }
      if (!isLive(key)) {
        if (a.fallback && isLive(a.fallback) && CFG.assets[a.fallback]) loadImage(el, CFG.assets[a.fallback]);
        return;
      }
      if (el.hasAttribute('data-eager') || !mediaIO) loadMedia(el); else mediaIO.observe(el);
    });
  }

  /* ======================================================================
     Header / mobile menu / footer / floating UI
     ====================================================================== */
  function renderHeader() {
    const host = $('#site-header');
    if (!host) return;
    host.className = 'site-header';
    const links = CFG.nav.map((n) => '<li><a class="nav__link" href="' + n.href + '"' + (n.page === page ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a></li>').join('');
    const mlinks = CFG.nav.map((n) => '<li><a class="mobile-menu__link" href="' + n.href + '"' + (n.page === page ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a></li>').join('');
    host.innerHTML =
      '<div class="container site-header__inner">' +
      WORDMARK +
      '<nav class="nav" aria-label="Primary"><ul class="nav__list">' + links + '</ul></nav>' +
      '<div class="header__actions"><a class="btn btn--primary btn--sm header__cta" href="contact.html#enquiry">Book a Session</a>' +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button></div></div>';
    host.insertAdjacentHTML('afterend',
      '<div class="mobile-menu" id="mobile-menu"><nav aria-label="Mobile"><ul class="mobile-menu__list">' + mlinks + '</ul></nav>' +
      '<div class="mobile-menu__foot"><a class="btn btn--primary btn--block" href="contact.html#enquiry">Book a Session</a>' +
      '<div class="mobile-menu__meta">' +
      '<a href="' + esc(CFG.social.brand.url) + '" target="_blank" rel="noopener noreferrer">Instagram ' + esc(CFG.social.brand.label) + '</a></div></div></div>');

    const burger = $('.burger', host);
    const menu = $('#mobile-menu');
    function setMenu(open) {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
    window.matchMedia('(min-width: 1040px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });
    const onScroll = () => host.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function contactLines() {
    const c = CFG.contact;
    const loc = c.location;
    const wa = waNumber();
    return {
      wa: wa ? '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener noreferrer">' + esc(c.phoneDisplay || ('+' + wa)) + '</a>' : '<span class="fill">Add WhatsApp number</span>',
      email: c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '<span class="fill">Add email address</span>',
      place: (loc.venueName ? esc(loc.venueName) + ', ' : '') + (loc.streetAddress ? esc(loc.streetAddress) + ', ' : '') + esc(loc.city) + ', ' + esc(loc.country)
    };
  }

  function renderFooter() {
    const host = $('#site-footer');
    if (!host) return;
    host.className = 'site-footer';
    const c = contactLines();
    const nav = CFG.nav.map((n) => '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>').join('');
    const cookieBtn = CFG.analytics.provider === 'ga4' && CFG.analytics.id ? '<button type="button" data-cookie-settings>Cookie settings</button>' : '';
    host.innerHTML =
      '<div class="container"><div class="footer__grid">' +
      '<div class="footer__brand"><a class="footer__logo" href="index.html" aria-label="REAL BOXING — home"><img src="images/logo-192.png" width="112" height="112" alt="REAL BOXING Dubai logo" loading="lazy"></a>' +
      '<p class="footer__tag">Real Boxing. Real Coaching.</p></div>' +
      '<div class="footer__col"><h2>Explore</h2><ul>' + nav + '</ul></div>' +
      '<div class="footer__col"><h2>Follow</h2><ul>' +
      '<li><a href="' + esc(CFG.social.brand.url) + '" target="_blank" rel="noopener noreferrer">Instagram — ' + esc(CFG.social.brand.label) + '</a></li>' +
      '<li><a href="' + esc(CFG.social.coach.url) + '" target="_blank" rel="noopener noreferrer">Coach — ' + esc(CFG.social.coach.label) + '</a></li></ul></div>' +
      '<div class="footer__col"><h2>Contact</h2><ul>' +
      '<li><span>WhatsApp: </span>' + c.wa + '</li>' +
      '<li><span>Email: </span>' + c.email + '</li>' +
      '<li><span>' + c.place + '</span></li></ul></div></div>' +
      '<div class="footer__bottom"><span>© ' + new Date().getFullYear() + ' REAL BOXING. All rights reserved.</span>' +
      '<div class="footer__legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a>' + cookieBtn + '</div></div></div>';
  }

  function initFloating() {
    document.body.insertAdjacentHTML('beforeend',
      '<button class="to-top" type="button" aria-label="Back to top">' + I.arrow + '</button>');
    const top = $('.to-top');
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    let sticky = null;
    if (page !== 'contact') {
      document.body.insertAdjacentHTML('beforeend', '<div class="sticky-cta" aria-label="Book a session"><a class="btn btn--primary btn--block" href="contact.html#enquiry">Book a Session ' + I.arrow + '</a></div>');
      sticky = $('.sticky-cta');
      document.body.classList.add('has-sticky');
    }
    const onScroll = () => {
      const y = window.scrollY;
      top.classList.toggle('is-visible', y > 900);
      if (sticky) sticky.classList.toggle('is-visible', y > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ======================================================================
     Scroll reveal
     ====================================================================== */
  function initReveal(root) {
    const els = $$('.reveal:not([data-rv])', root);
    els.forEach((el) => { el.dataset.rv = '1'; });
    $$('.stagger', root).forEach((p) => {
      $$(':scope > .reveal', p).forEach((c, i) => c.style.setProperty('--d', Math.min(i, 6) * 0.08 + 's'));
    });
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach((e) => io.observe(e));
  }

  /* ======================================================================
     Data-driven renderers
     ====================================================================== */
  function blankFighter(f) {
    return { id: f.id, assetKey: f.assetKey, name: '', category: '', classification: '', division: '', nationality: '', record: '', bioShort: '', bio: '', background: '', careerInfo: '', highlights: [], competitionHistory: [], social: '', permissionConfirmed: false };
  }
  /* Fighter details are published only once permissionConfirmed is true. */
  function fighterData(f) {
    if (f.permissionConfirmed) return f;
    if (f.name) console.warn('REAL BOXING: fighter "' + f.name + '" stays hidden until permissionConfirmed is true in js/config.js.');
    return blankFighter(f);
  }
  const fighterHref = (f) => 'fighter.html?id=' + encodeURIComponent(f.id);
  const listItems = (arr, prompt) => (arr && arr.length ? arr.map((x) => '<li>' + esc(x) + '</li>').join('') : '<li><span class="fill">' + esc(prompt) + '</span></li>');

  function fighterCard(raw, i) {
    const f = fighterData(raw);
    const n = pad(i + 1);
    return '<article class="fighter reveal">' +
      '<a href="' + fighterHref(f) + '" tabindex="-1" aria-hidden="true"><div data-asset="' + f.assetKey + '"></div></a>' +
      '<div class="fighter__index">Fighter ' + n + '</div>' +
      '<h3 class="fighter__name">' + fill(f.name, 'Fighter name') + '</h3>' +
      '<div class="fighter__meta"><span>' + fill(f.category, 'Amateur or pro') + '</span><span>' + fill(f.record, 'Fight record') + '</span></div>' +
      '<p class="fighter__bio">' + fill(f.bioShort, 'One line about the fighter.') + '</p>' +
      '<div><a class="link-arrow" href="' + fighterHref(f) + '" aria-label="View profile of fighter ' + n + '">View profile ' + I.arrow + '</a></div></article>';
  }

  function fighterFull(raw, i) {
    const f = fighterData(raw);
    const n = pad(i + 1);
    return '<article class="fighter fighter--full reveal" id="' + f.id + '"><div class="fighter__grid">' +
      '<div class="fighter__photo"><div data-asset="' + f.assetKey + '"></div></div>' +
      '<div class="stack" style="--gap:22px">' +
      '<div class="fighter__index">Fighter ' + n + '</div>' +
      '<h2 class="title-lg">' + fill(f.name, 'Fighter name') + '</h2>' +
      '<dl class="fighter__facts">' +
      '<div><dt>Class</dt><dd>' + fill(f.classification || f.category, 'Amateur or pro') + '</dd></div>' +
      '<div><dt>Division</dt><dd>' + fill(f.division, 'Weight class') + '</dd></div>' +
      '<div><dt>Nationality</dt><dd>' + fill(f.nationality, 'If approved') + '</dd></div>' +
      '<div><dt>Record</dt><dd>' + fill(f.record, 'Fight record') + '</dd></div></dl>' +
      '<p class="muted">' + fill(f.bioShort, 'One line about the fighter.') + '</p>' +
      '<div><h3 class="fighter__sub">Highlights</h3><ul class="fighter__list">' + listItems(f.highlights, 'Key achievements.') + '</ul></div>' +
      '<div><h3 class="fighter__sub">Competition history</h3><ul class="fighter__list">' + listItems(f.competitionHistory, 'Past fights and events.') + '</ul></div>' +
      '<div class="fighter__actions"><a class="btn btn--ghost btn--sm" href="' + fighterHref(f) + '">Full profile ' + I.arrow + '</a>' +
      '<a class="link-arrow" data-wa="default" href="contact.html#enquiry">Enquire ' + I.arrow + '</a></div>' +
      '</div></div></article>';
  }

  const serviceMedia = (s) => '<div data-asset="' + s.assetKey + '"></div>';
  const priceOf = (s) => (s.price ? esc(s.price) : s.priceIsEnquiry ? 'On enquiry' : '<span class="fill">Price goes here</span>');

  const renderers = {
    'fighters-preview': (el) => {
      const lim = parseInt(el.dataset.limit || '3', 10);
      el.innerHTML = '<div class="fighter-grid stagger">' + CFG.fighters.slice(0, lim).map(fighterCard).join('') + '</div>';
    },
    'fighters-roster': (el) => { el.innerHTML = '<div class="roster">' + CFG.fighters.map(fighterFull).join('') + '</div>'; },

    'services-preview': (el) => {
      el.innerHTML = '<div class="svc-grid stagger">' + CFG.services.map((s) =>
        '<article class="svc reveal">' + serviceMedia(s) +
        '<div class="svc__body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.short) + '</p>' +
        '<div><a class="link-arrow" href="coaching.html#' + s.id + '" aria-label="Learn more about ' + esc(s.title) + '">Learn more ' + I.arrow + '</a></div></div></article>').join('') + '</div>';
    },

    'services-rows': (el) => {
      el.innerHTML = CFG.services.map((s, i) => {
        const fmt = s.id === 'group' ? '<div><dt>Format</dt><dd>' + fill(s.format, 'Schedule and class size') + '</dd></div>' : '';
        const suitLabel = s.id === 'competitive' ? 'Eligibility' : 'Suited to';
        const cta = s.priceIsEnquiry ? 'Enquire' : 'Book now';
        return '<section class="service-row' + (i % 2 ? ' service-row--flip' : '') + ' reveal" id="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
          '<div class="service-row__media">' + serviceMedia(s) + '</div>' +
          '<div><div class="service-row__num">0' + (i + 1) + '</div>' +
          '<h2 class="title-lg" id="h-' + s.id + '">' + esc(s.title) + '</h2>' +
          '<p class="lead" style="margin-top:18px">' + esc(s.short) + '</p>' +
          '<dl class="service-row__facts">' + fmt +
          '<div><dt>' + suitLabel + '</dt><dd>' + fill(s.suited, 'Who it suits') + '</dd></div>' +
          '<div><dt>Duration</dt><dd>' + fill(s.duration, 'Session length') + '</dd></div>' +
          '<div><dt>' + (s.priceIsEnquiry ? 'Pricing' : 'Price') + '</dt><dd class="price">' + priceOf(s) + '</dd></div></dl>' +
          '<div class="actions"><a class="btn btn--primary" data-wa="' + s.id + '" href="contact.html?service=' + s.id + '#enquiry">' + cta + ' ' + I.arrow + '</a></div>' +
          '</div></section>';
      }).join('');
    },

    packages: (el) => {
      el.innerHTML = '<div class="packages stagger">' + CFG.packages.map((p) =>
        '<article class="pkg reveal"><h3>' + esc(p.name) + '</h3>' +
        '<div class="price">' + (p.price ? esc(p.price) : '<span class="fill">Price goes here</span>') + '</div>' +
        (p.availability ? '<p class="pkg__avail">' + esc(p.availability) + '</p>' : '') +
        '<a class="btn btn--ghost btn--sm btn--block" data-wa="package:' + p.id + '" href="contact.html#enquiry">Enquire ' + I.arrow + '</a></article>').join('') + '</div>';
    },

    process: (el) => {
      el.innerHTML = '<ol class="steps">' + CFG.process.map((s) => '<li class="reveal"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>').join('') + '</ol>';
    },

    testimonials: (el) => {
      const lim = parseInt(el.dataset.limit || '3', 10);
      el.innerHTML = '<div class="quote-grid stagger">' + CFG.testimonials.slice(0, lim).map((t) => {
        const ok = t.permissionConfirmed && t.text;
        if (t.text && !t.permissionConfirmed) console.warn('REAL BOXING: testimonial ' + t.id + ' stays hidden until permissionConfirmed is true.');
        return '<figure class="quote reveal"><div><div class="quote__mark" aria-hidden="true">“</div>' +
          '<blockquote class="quote__text">' + (ok ? esc(t.text) : '<span class="fill">Client review goes here.</span>') + '</blockquote></div>' +
          '<figcaption class="quote__who"><div class="quote__avatar" data-asset="' + t.assetKey + '"></div><div>' +
          '<div class="quote__name">' + (ok && t.name ? esc(t.name) : '<span class="fill">Client name</span>') + '</div>' +
          '<div class="quote__type">' + (ok && t.trainingType ? esc(t.trainingType) : '<span class="fill">Type of training</span>') + '</div></div></figcaption></figure>';
      }).join('') + '</div>';
    },

    categories: (el) => {
      el.innerHTML = '<div class="cat-grid stagger">' + CFG.clients.categories.map((c, i) =>
        '<article class="cat reveal"><div class="num muted">0' + (i + 1) + '</div><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></article>').join('') + '</div>';
    },

    stories: (el) => {
      el.innerHTML = CFG.clients.stories.map((s, i) => {
        const ok = s.permissionConfirmed && s.name;
        if (s.name && !s.permissionConfirmed) console.warn('REAL BOXING: client story ' + s.id + ' stays hidden until permissionConfirmed is true.');
        const g = (v, p) => (ok && v ? esc(v) : '<span class="fill">' + esc(p) + '</span>');
        return '<article class="story reveal"><div class="story__media"><div data-asset="' + s.assetKey + '"></div></div><div>' +
          '<div class="eyebrow">Client story 0' + (i + 1) + '</div>' +
          '<h3 class="title-md" style="margin-top:16px">' + g(s.name, 'Client name') + '</h3>' +
          '<dl class="story__facts"><div><dt>Level</dt><dd>' + g(s.level, 'Beginner or experienced') + '</dd></div>' +
          '<div><dt>Goals</dt><dd>' + g(s.goals, 'What they want to achieve') + '</dd></div>' +
          '<div><dt>Story</dt><dd>' + g(s.story, 'A line or two in their own words') + '</dd></div>' +
          '<div><dt>Review</dt><dd>' + g(s.testimonial, 'Their review goes here') + '</dd></div></dl></div></article>';
      }).join('');
    },

    'video-testimonials': (el) => {
      el.innerHTML = '<div class="video-grid">' + CFG.clients.videoTestimonials.map((k) => '<div class="reveal"><div data-asset="' + k + '"></div></div>').join('') + '</div>';
    },

    gallery: (el) => {
      el.innerHTML = '<div class="gallery">' + CFG.gallery.map((k, i) =>
        '<button class="gal-item reveal" type="button" data-gal="' + i + '" aria-label="Open gallery item ' + (i + 1) + ' of ' + CFG.gallery.length + '"><div data-asset="' + k + '"></div></button>').join('') + '</div>';
      $$('.gal-item', el).forEach((b) => b.addEventListener('click', () => openLightbox(CFG.gallery, parseInt(b.dataset.gal, 10), b)));
    },

    'coach-details': (el) => {
      const c = CFG.coach;
      const rows = [
        ['Name', c.fullName || c.name, 'Full name'],
        ['Experience', c.experience, 'Years of coaching'],
        ['Background', c.background, 'His boxing background'],
        ['Qualifications', c.qualifications, 'Certifications held'],
        ['Philosophy', c.philosophy, 'His coaching approach'],
        ['Achievements', c.achievements, 'Titles and results']
      ];
      el.innerHTML = '<p class="muted" style="max-width:52ch">' + fill(c.shortBio, 'A short bio of Waleed goes here.') + '</p>' +
        '<dl class="coach__details">' + rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + fill(r[1], r[2]) + '</dd></div>').join('') + '</dl>';
    },

    bio: (el) => {
      el.innerHTML = '<div class="bio">' + CFG.coach.sections.map((s) =>
        '<article class="bio__item reveal"><h3>' + esc(s.title) + '</h3><div class="prose">' + (s.text ? paras(s.text) : '<p><span class="fill">' + esc(s.hint) + '</span></p>') + '</div></article>').join('') + '</div>';
    },

    philosophy: (el) => {
      el.innerHTML = '<div class="philosophy stagger">' + CFG.coach.philosophyThemes.map((t, i) =>
        '<article class="phil reveal"><div class="num">0' + (i + 1) + '</div><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></article>').join('') + '</div>';
    },

    credentials: (el) => {
      el.innerHTML = '<dl class="cred-table">' + CFG.coach.credentials.map((c) =>
        '<div class="cred-row reveal"><dt>' + esc(c.label) + '</dt><dd>' + fill(c.value, c.hint) + '</dd></div>').join('') + '</dl>';
    },

    'contact-list': (el) => {
      const c = CFG.contact, l = c.location, s = CFG.social;
      const wa = waNumber();
      const rows = [
        ['WhatsApp', wa ? '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener noreferrer">' + esc(c.phoneDisplay || '+' + wa) + '</a>' : '<span class="fill">Add WhatsApp number</span>'],
        ['Email', c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '<span class="fill">Add email address</span>'],
        ['Instagram', '<a href="' + esc(s.brand.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.brand.label) + '</a> · <a href="' + esc(s.coach.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.coach.label) + '</a>'],
        ['Location', (l.venueName ? esc(l.venueName) : '<span class="fill">Add gym name</span>') + '<br>' + (l.streetAddress ? esc(l.streetAddress) + '<br>' : '<span class="fill">Add street address</span><br>') + esc(l.city) + ', ' + esc(l.country) +
          (l.mapLink ? '<br><a href="' + esc(l.mapLink) + '" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>' : '')]
      ];
      if (c.openingHours) rows.push(['Hours', esc(c.openingHours)]);
      el.innerHTML = '<ul class="contact-list">' + rows.map((r) => '<li><span class="k">' + r[0] + '</span><span>' + r[1] + '</span></li>').join('') + '</ul>';
    },

    cta: (el) => {
      el.classList.add('cta');
      const t = (el.dataset.title || '').split('|');
      const sec = el.dataset.secondary;
      el.innerHTML = '<div class="container cta__inner"><div class="stack" style="--gap:22px">' +
        '<h2 class="title-xl reveal">' + t.map((x, i) => (i === t.length - 1 && t.length > 1 ? '<span class="gold">' + esc(x) + '</span>' : esc(x))).join('<br>') + '</h2>' +
        (el.dataset.text ? '<p class="lead">' + esc(el.dataset.text) + '</p>' : '') + '</div>' +
        '<div class="actions"><a class="btn btn--primary" href="' + esc(el.dataset.href || 'contact.html#enquiry') + '">' + esc(el.dataset.btn || 'Book a Session') + ' ' + I.arrow + '</a>' +
        (sec ? '<a class="btn btn--ghost" data-wa="default" data-wa-label="' + esc(sec) + '" data-wa-fallback="Send an enquiry" href="contact.html#enquiry"><span class="lbl">' + esc(sec) + '</span></a>' : '') + '</div></div>';
    },

    'fighter-page': renderFighterPage
  };

  /* ---------- Individual fighter profile page ---------- */
  function setMeta(name, content) {
    let m = document.querySelector('meta[name="' + name + '"]');
    if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
    m.content = content;
  }
  function renderFighterPage(el) {
    const id = new URLSearchParams(location.search).get('id') || CFG.fighters[0].id;
    const idx = CFG.fighters.findIndex((x) => x.id === id);
    if (idx < 0) {
      setMeta('robots', 'noindex');
      el.innerHTML = '<div class="container notfound"><h1 class="title-xl">Fighter not found.</h1><div class="actions"><a class="btn btn--primary" href="fighters.html">Our Fighters ' + I.arrow + '</a></div></div>';
      return;
    }
    const f = fighterData(CFG.fighters[idx]);
    const n = pad(idx + 1);
    document.title = f.name ? f.name + ' | REAL BOXING Fighter, Dubai' : 'Fighter Profile ' + n + ' | REAL BOXING';
    if (!f.name) setMeta('robots', 'noindex');
    if (f.bioShort) setMeta('description', f.bioShort.slice(0, 155));
    const prev = CFG.fighters[(idx + CFG.fighters.length - 1) % CFG.fighters.length];
    const next = CFG.fighters[(idx + 1) % CFG.fighters.length];
    const social = f.social ? '<a class="link-arrow" href="' + esc(f.social) + '" target="_blank" rel="noopener noreferrer">Instagram ' + I.arrow + '</a>' : '<span class="fill">Social link, if approved</span>';
    const section = (title, inner) => '<article class="bio__item reveal"><h3>' + title + '</h3><div class="prose">' + inner + '</div></article>';
    const training = [1, 2, 3].map((g) => '<div class="reveal"><div data-asset="fighter-' + n + '-training-' + pad(g) + '"></div></div>').join('');

    el.innerHTML =
      '<section class="page-hero"><div class="container page-hero__inner">' +
      '<div class="eyebrow">Fighter ' + n + '</div>' +
      '<h1 class="title-xl">' + (f.name ? esc(f.name) : '<span class="fill">Fighter name</span>') + '</h1>' +
      '<p class="lead">' + fill(f.bioShort, 'One line about the fighter.') + '</p></div>' +
      '<div class="container page-hero__media"><div data-asset="fighter-' + n + '-hero" data-eager></div></div></section>' +
      '<section class="section"><div class="container contact-grid"><div>' +
      '<dl class="coach__details" style="margin-top:0">' +
      '<div><dt>Class</dt><dd>' + fill(f.classification || f.category, 'Amateur or pro') + '</dd></div>' +
      '<div><dt>Division</dt><dd>' + fill(f.division, 'Weight class') + '</dd></div>' +
      '<div><dt>Nationality</dt><dd>' + fill(f.nationality, 'If approved') + '</dd></div>' +
      '<div><dt>Record</dt><dd>' + fill(f.record, 'Verified fight record') + '</dd></div>' +
      '<div><dt>Social</dt><dd>' + social + '</dd></div></dl>' +
      '<div class="actions"><a class="btn btn--primary" data-wa="default" href="contact.html#enquiry">Enquire about coaching ' + I.arrow + '</a></div></div>' +
      '<div class="bio" style="border-top:1px solid var(--line)">' +
      section('Introduction', '<p>' + fill(f.bio, 'Short introduction.') + '</p>') +
      section('Background', '<p>' + fill(f.background, 'Where they come from in boxing.') + '</p>') +
      section('Career', '<p>' + fill(f.careerInfo, 'Career so far.') + '</p>') +
      section('Highlights', '<ul class="fighter__list">' + listItems(f.highlights, 'Key achievements.') + '</ul>') +
      section('Competition', '<ul class="fighter__list">' + listItems(f.competitionHistory, 'Past fights and events.') + '</ul>') +
      '</div></div></section>' +
      '<section class="section section--alt section--line"><div class="container"><div class="section__head"><div class="eyebrow">Training</div><h2 class="title-lg">Training gallery.</h2></div>' +
      '<div class="photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">' + training + '</div></div></section>' +
      '<section class="section"><div class="container"><div class="section__head"><div class="eyebrow">Footage</div><h2 class="title-lg">Video.</h2></div>' +
      '<div class="reveal" style="max-width:1100px"><div data-asset="fighter-' + n + '-video"></div></div></div></section>' +
      '<section class="section section--line"><div class="container" style="display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between;align-items:center">' +
      '<a class="link-arrow" href="' + fighterHref(prev) + '">' + I.prev + ' Previous</a>' +
      '<a class="btn btn--ghost btn--sm" href="fighters.html">Back to roster</a>' +
      '<a class="link-arrow" href="' + fighterHref(next) + '">Next ' + I.arrow + '</a></div></section>';
  }

  /* ======================================================================
     Lightbox
     ====================================================================== */
  let lb = null, lbState = { keys: [], i: 0, opener: null };
  function buildLightbox() {
    document.body.insertAdjacentHTML('beforeend',
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Gallery viewer"><div class="lightbox__bar"><span class="lightbox__count" aria-live="polite"></span>' +
      '<button class="icon-btn" type="button" data-lb="close" aria-label="Close gallery">' + I.close + '</button></div>' +
      '<div class="lightbox__stage"></div><div class="lightbox__nav">' +
      '<button class="icon-btn" type="button" data-lb="prev" aria-label="Previous">' + I.prev + '</button>' +
      '<button class="icon-btn" type="button" data-lb="next" aria-label="Next">' + I.next + '</button></div></div>');
    lb = $('.lightbox');
    lb.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lb]');
      if (b) { const a = b.dataset.lb; if (a === 'close') closeLightbox(); else step(a === 'next' ? 1 : -1); }
      else if (e.target === lb || e.target.classList.contains('lightbox__stage')) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function showItem() {
    const key = lbState.keys[lbState.i];
    const stage = $('.lightbox__stage', lb);
    stage.innerHTML = '<div data-asset="' + key + '" data-eager data-controls="1"></div>';
    hydrate(stage);
    $('.lightbox__count', lb).textContent = pad(lbState.i + 1) + ' / ' + pad(lbState.keys.length);
  }
  function step(d) { lbState.i = (lbState.i + d + lbState.keys.length) % lbState.keys.length; showItem(); }
  function openLightbox(keys, i, opener) {
    if (!lb) buildLightbox();
    lbState = { keys: keys, i: i, opener: opener };
    showItem();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    $('[data-lb="close"]', lb).focus();
  }
  function closeLightbox() {
    lb.classList.remove('is-open');
    $('.lightbox__stage', lb).innerHTML = '';
    document.body.style.overflow = '';
    if (lbState.opener) lbState.opener.focus();
  }

  /* ======================================================================
     Enquiry form
     ====================================================================== */
  function initForm() {
    const form = $('#enquiry-form');
    if (!form) return;
    const started = Date.now();
    const statusBox = $('#form-status');
    const submitBtn = $('button[type="submit"]', form);
    const svcSel = $('#f-service', form);

    svcSel.innerHTML = '<option value="">Select a service</option>' +
      CFG.services.map((s) => '<option value="' + s.id + '">' + esc(s.title) + '</option>').join('') +
      '<option value="packages">Session packages</option><option value="general">General enquiry</option>';
    const pre = new URLSearchParams(location.search).get('service');
    if (pre && $('option[value="' + CSS.escape(pre) + '"]', svcSel)) svcSel.value = pre;

    const rules = {
      name: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : ''),
      email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Please enter a valid email address.' : ''),
      phone: (v, d) => {
        const needs = d.contact === 'WhatsApp' || d.contact === 'Phone call';
        const digits = v.replace(/[^\d]/g, '');
        if (!v.trim()) return needs ? 'A phone number is needed for your preferred contact method.' : '';
        return /^[\d\s()+\-.]+$/.test(v) && digits.length >= 7 && digits.length <= 15 ? '' : 'Please enter a valid phone number, including country code.';
      },
      service: (v) => (!v ? 'Please choose the service you are interested in.' : ''),
      contact: (v) => (!v ? 'Please choose how you would like to be contacted.' : ''),
      message: (v) => (v.length > 2000 ? 'Please keep your message under 2000 characters.' : ''),
      consent: (v) => (!v ? 'Please confirm you agree to us using your details to respond.' : '')
    };
    const getData = () => ({
      name: form.elements.name.value, email: form.elements.email.value, phone: form.elements.phone.value,
      age: form.elements.age.value, experience: form.elements.experience.value, service: form.elements.service.value,
      contact: (form.querySelector('input[name="contact"]:checked') || {}).value || '',
      message: form.elements.message.value, consent: form.elements.consent.checked
    });
    function setError(field, msg) {
      const wrap = field.closest('.field');
      wrap.classList.toggle('has-error', !!msg);
      const err = $('.field__error', wrap);
      if (err) err.textContent = msg || '';
      $$('input,select,textarea', wrap).forEach((c) => (msg ? c.setAttribute('aria-invalid', 'true') : c.removeAttribute('aria-invalid')));
    }
    function validate() {
      const d = getData(); let first = null;
      Object.keys(rules).forEach((k) => {
        const msg = rules[k](d[k], d);
        const target = $('[data-field="' + k + '"]', form);
        setError(target, msg);
        if (msg && !first) first = target.querySelector('input,select,textarea');
      });
      if (first) first.focus();
      return !first;
    }
    $$('input,select,textarea', form).forEach((c) => {
      c.addEventListener('change', () => {
        const wrap = c.closest('[data-field]');
        if (wrap && wrap.classList.contains('has-error')) { const k = wrap.dataset.field; const d = getData(); setError(wrap, rules[k] ? rules[k](d[k], d) : ''); }
      });
    });

    function summary(d) {
      const svc = (CFG.services.find((s) => s.id === d.service) || {}).title || (d.service === 'packages' ? 'Session packages' : 'General enquiry');
      return 'Hello REAL BOXING, my name is ' + d.name + '.\nService: ' + svc + '\nAge range: ' + (d.age || 'not given') + '\nBoxing experience: ' + (d.experience || 'not given') +
        '\nPreferred contact: ' + d.contact + '\nEmail: ' + d.email + (d.phone ? '\nPhone: ' + d.phone : '') + '\n\n' + (d.message || 'Please contact me with more information.');
    }
    function fallbackLinks(d) {
      const out = [];
      const wa = waHref(summary(d));
      if (wa) out.push('<a class="btn btn--primary btn--sm" href="' + wa + '" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>');
      if (CFG.contact.email) out.push('<a class="btn btn--ghost btn--sm" href="mailto:' + esc(CFG.contact.email) + '?subject=' + encodeURIComponent('Coaching enquiry') + '&body=' + encodeURIComponent(summary(d)) + '">Send by email</a>');
      return out.length ? '<div class="actions" style="margin-top:6px">' + out.join('') + '</div>' : '';
    }
    function show(kind, title, html) {
      statusBox.className = 'form-status form-status--' + kind + ' is-visible';
      statusBox.innerHTML = '<h3>' + esc(title) + '</h3>' + html;
      statusBox.setAttribute('tabindex', '-1');
      statusBox.focus();
      statusBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      statusBox.className = 'form-status';
      if (!validate()) return;
      const d = getData();
      if (form.elements._gotcha.value || Date.now() - started < 2500) { show('success', 'Thank you.', '<p>We have your enquiry.</p>'); form.reset(); return; } // silently drop bots
      const endpoint = CFG.form.endpoint;
      if (!endpoint) {
        show('warn', 'Your enquiry has not been sent.',
          '<p>The form is not connected yet, so nothing was submitted. Please contact us directly:</p>' + fallbackLinks(d) +
          (fallbackLinks(d) ? '' : '<p class="muted">Contact details have not been added to the website yet.</p>'));
        return;
      }
      const label = submitBtn.innerHTML;
      submitBtn.disabled = true; submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending…';
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const fd = new FormData();
        Object.keys(d).forEach((k) => fd.append(k, d[k] === true ? 'Yes — consent given' : d[k]));
        fd.append('_subject', 'REAL BOXING website enquiry — ' + d.name);
        const res = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: ctrl.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        show('success', 'Thank you. We have your enquiry.', '<p>' + esc(CFG.booking.confirmationNote) + '</p>');
      } catch (err) {
        show('error', 'Something went wrong.', '<p>Your enquiry could not be sent. Please try again or contact us directly.</p>' + fallbackLinks(d));
      } finally {
        clearTimeout(timer); submitBtn.disabled = false; submitBtn.innerHTML = label;
      }
    });
  }

  /* ======================================================================
     Analytics (off until configured) + cookie consent (GA4 only)
     ====================================================================== */
  function loadScript(src, attrs) {
    const s = document.createElement('script'); s.async = true; s.src = src;
    Object.keys(attrs || {}).forEach((k) => s.setAttribute(k, attrs[k]));
    document.head.appendChild(s);
  }
  function loadGA(id) {
    if (window.__rbGA) return; window.__rbGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', id, { anonymize_ip: true });
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id));
  }
  function showCookieBar() {
    if ($('.cookie-bar')) return;
    document.body.insertAdjacentHTML('beforeend',
      '<div class="cookie-bar" role="region" aria-label="Cookie notice"><p>We use analytics cookies to improve the site. <a href="privacy.html#cookies" style="text-decoration:underline">Learn more</a></p>' +
      '<div class="cookie-bar__actions"><button class="btn btn--primary btn--sm" type="button" data-consent="yes">Accept analytics</button><button class="btn btn--ghost btn--sm" type="button" data-consent="no">Decline</button></div></div>');
    $('.cookie-bar').addEventListener('click', (e) => {
      const b = e.target.closest('[data-consent]'); if (!b) return;
      store.set('rb-consent', b.dataset.consent); $('.cookie-bar').remove();
      if (b.dataset.consent === 'yes') loadGA(CFG.analytics.id);
    });
  }
  function initAnalytics() {
    const a = CFG.analytics;
    if (a.provider === 'plausible' && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(a.plausibleDomain || '')) {
      loadScript('https://plausible.io/js/script.js', { defer: '', 'data-domain': a.plausibleDomain });
    } else if (a.provider === 'ga4' && /^G-[A-Z0-9]+$/.test(a.id || '')) {
      const c = store.get('rb-consent');
      if (c === 'yes') loadGA(a.id); else if (!c) showCookieBar();
      document.addEventListener('click', (e) => { if (e.target.closest('[data-cookie-settings]')) { store.set('rb-consent', ''); showCookieBar(); } });
    }
  }

  /* ======================================================================
     Structured data — only from facts that have been supplied
     ====================================================================== */
  function initStructuredData() {
    const url = /YOUR-DOMAIN/.test(CFG.site.url) ? null : CFG.site.url.replace(/\/$/, '');
    const same = [CFG.social.brand.url, CFG.social.coach.url];
    const loc = CFG.contact.location;
    const graph = { '@context': 'https://schema.org', '@type': 'Organization', name: CFG.site.name, description: CFG.site.tagline, sameAs: same };
    if (url) graph.url = url;
    if (CFG.contact.email) graph.email = CFG.contact.email;
    let list = [graph];
    if (loc.venueName && loc.streetAddress) {
      const b = { '@context': 'https://schema.org', '@type': 'SportsActivityLocation', name: CFG.site.name, description: CFG.site.tagline, sameAs: same,
        address: { '@type': 'PostalAddress', streetAddress: loc.streetAddress, addressLocality: loc.city, addressCountry: loc.countryCode } };
      if (url) b.url = url;
      if (CFG.contact.phoneDisplay) b.telephone = CFG.contact.phoneDisplay;
      list.push(b);
    }
    const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(list);
    document.head.appendChild(s);
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  function boot() {
    renderHeader();
    renderFooter();
    $$('[data-render]').forEach((el) => {
      const fn = renderers[el.dataset.render];
      if (fn) fn(el); else console.warn('REAL BOXING: no renderer "' + el.dataset.render + '"');
    });
    hydrate(document);
    upgradeWa(document);
    initReveal(document);
    initFloating();
    initForm();
    initAnalytics();
    initStructuredData();
    const hash = location.hash && document.getElementById(location.hash.slice(1));
    if (hash) setTimeout(() => hash.scrollIntoView(), 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

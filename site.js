/* Site behavior. You should never need to edit this file.
   All words, links and settings live in settings.js. */
(function () {
  var S = window.SITE || {};
  var $ = function (id) { return document.getElementById(id); };
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

  /* ---- Links ---- */
  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = S[a.getAttribute('data-link')];
    if (url) a.href = url;
  });
  if (S.email) $('emailLink').href = 'mailto:' + S.email;
  $('year').textContent = new Date().getFullYear();

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  /* ---- Sale banner (hides itself after the end date) ---- */
  var saleOn = false, saleEnd = null;
  if (S.showSale && S.saleCode) {
    var end = S.saleEnds ? new Date(S.saleEnds + 'T23:59:59') : null;
    if (!end || isNaN(end) || new Date() <= end) {
      saleOn = true;
      $('saleCode').textContent = S.saleCode;
      $('saleText').textContent = S.saleText ? S.saleText.charAt(0).toUpperCase() + S.saleText.slice(1) : 'Save';
      saleEnd = end && !isNaN(end) ? end : null;
      $('sale').hidden = false;
      document.body.classList.add('has-sale');
      $('saleCode').addEventListener('click', function () {
        try { navigator.clipboard.writeText(S.saleCode); } catch (e) {}
        toast('Code ' + S.saleCode + ' copied. Use it at checkout.');
      });
    }
  }

  /* ---- Prices + checkout links ---- */
  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function checkoutUrl(p) {
    if (!p.buyLink) return '#';
    if (!saleOn) return p.buyLink;
    return p.buyLink + (p.buyLink.indexOf('?') < 0 ? '?' : '&') + 'coupon=' + encodeURIComponent(S.saleCode);
  }
  // Checkout Page's overlay.js opens links with this class as a pop-up.
  // If that script can't load, the link still opens the checkout in a new tab.
  function popupClass(p) { return /^https:\/\/[^\/]+\.checkoutpage\.com\//.test(p.buyLink || '') ? ' cp-button' : ''; }
  function priceHtml(p) {
    var full = parseFloat(p.price);
    if (isNaN(full)) return '';
    var pct = parseFloat(S.salePercent);
    if (saleOn && pct > 0) {
      return '<div class="price-row"><span class="price-now">' + money(full * (1 - pct / 100)) + '</span>' +
        '<span class="price-was">' + money(full) + '</span><span class="price-save">Save ' + pct + '%</span></div>' +
        '<p class="price-note">Code <b>' + esc(S.saleCode) + '</b> is applied for you at checkout.</p>';
    }
    return '<div class="price-row"><span class="price-now">' + money(full) + '</span></div><p class="price-note">One-time payment. Yours to keep.</p>';
  }

  /* ---- Programs: tabs + panels ---- */
  var programs = S.programs || [];
  var tabs = $('progTabs'), stage = $('progStage');
  tabs.innerHTML = programs.map(function (p, i) {
    return '<button type="button" role="tab" class="prog-tab" id="tab-' + i + '" aria-controls="panel-' + i + '" aria-selected="' + (i === 0) + '">' +
      '<span><b>' + esc(p.name) + '</b><small>I want to ' + esc(p.goal) + '</small></span>' +
      '<span class="chev" aria-hidden="true">→</span></button>';
  }).join('');
  stage.innerHTML = programs.map(function (p, i) {
    return '<article role="tabpanel" class="prog-panel' + (i === 0 ? ' active' : '') + '" id="panel-' + i + '" aria-labelledby="tab-' + i + '">' +
      '<div>' +
        '<span class="pp-badge">' + esc(p.tag || '12-week program') + '</span>' +
        '<h3>The ' + esc(p.name) + ' Program</h3>' +
        '<p class="pp-tag">' + esc(p.tagline) + '</p>' +
        '<p class="pp-desc">' + esc(p.description) + '</p>' +
        '<ul class="pp-list">' + (p.includes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="pp-buy">' +
        '<div class="pp-buy-top"><strong>Start ' + esc(p.name) + ' today</strong><p>12 weeks · Beginner to advanced · Instant access</p></div>' +
        '<div>' + priceHtml(p) +
          '<a class="btn btn-pink btn-lg buy-btn' + popupClass(p) + '" href="' + esc(checkoutUrl(p)) + '" target="_blank" rel="noopener">Get the program <span class="arr">→</span></a>' +
        '</div>' +
        (saleOn && saleEnd ? '<div class="timer">Sale ends in <span data-countdown>…</span></div>' : '') +
        '<div class="pp-trust"><span>No extreme diets</span><span>No banned foods</span><span>Secure checkout</span></div>' +
      '</div>' +
    '</article>';
  }).join('');

  function select(i, focus) {
    tabs.querySelectorAll('.prog-tab').forEach(function (t, j) {
      t.setAttribute('aria-selected', j === i);
      t.tabIndex = j === i ? 0 : -1;
    });
    stage.querySelectorAll('.prog-panel').forEach(function (p, j) { p.classList.toggle('active', j === i); });
    var t = $('tab-' + i);
    if (focus) t.focus();
    if (t.scrollIntoView && window.innerWidth < 1000) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
  tabs.addEventListener('click', function (e) {
    var t = e.target.closest('.prog-tab'); if (!t) return;
    select(+t.id.split('-')[1]);
  });
  tabs.addEventListener('keydown', function (e) {
    var cur = +document.activeElement.id.split('-')[1];
    if (isNaN(cur)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select((cur + 1) % programs.length, true); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select((cur - 1 + programs.length) % programs.length, true); }
  });

  /* ---- Countdown to sale end ---- */
  if (saleOn && saleEnd) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var tick = function () {
      var ms = saleEnd - new Date();
      if (ms <= 0) { $('sale').hidden = true; document.body.classList.remove('has-sale'); return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      var txt = (d ? d + 'd ' : '') + pad(h) + 'h ' + pad(m) + 'm ' + pad(s) + 's';
      $('saleCountdown').textContent = txt;
      document.querySelectorAll('[data-countdown]').forEach(function (el) { el.textContent = txt; });
    };
    tick(); setInterval(tick, 1000);
  } else if (saleOn) { $('saleCountdown').parentNode.hidden = true; }

  /* ---- Coaching spots ---- */
  if (S.showSpots && +S.spotsLeft > 0) {
    var n = +S.spotsLeft;
    document.querySelectorAll('[data-spots]').forEach(function (el) {
      el.querySelector('.spots-text').textContent = 'Only ' + n + ' coaching spot' + (n === 1 ? '' : 's') + ' left';
      el.hidden = false;
    });
  }

  /* ---- Coaching application form (forms.app) ---- */
  if (S.applyFormId && $('formEmbed')) {
    var holder = document.createElement('div');
    holder.setAttribute('formsappId', S.applyFormId);
    $('formEmbed').appendChild(holder);
    var fs = document.createElement('script');
    fs.async = true;
    fs.src = 'https://cdn.formsapp.io/embed.js';
    fs.onload = function () {
      try { new formsapp(S.applyFormId, 'standard', { width: '100%', height: '720px' }, 'https://share.forms.app'); } catch (e) {}
    };
    document.body.appendChild(fs);
  }

  /* ---- Book a call (Calendly calendar, loaded when the visitor gets near it) ---- */
  if (/^https:\/\/calendly\.com\/[^\/?#]/.test(S.bookingLink || '')) {
    document.querySelectorAll('[data-book]').forEach(function (el) { el.hidden = false; });
    var loadCalendly = function () {
      var cs = document.createElement('script');
      cs.async = true;
      cs.src = 'https://assets.calendly.com/assets/external/widget.js';
      cs.onload = function () {
        try {
          window.Calendly.initInlineWidget({
            url: S.bookingLink + (S.bookingLink.indexOf('?') < 0 ? '?' : '&') + 'primary_color=ec3b90',
            parentElement: $('bookEmbed'),
            resize: true
          });
        } catch (e) {}
      };
      document.body.appendChild(cs);
    };
    if ('IntersectionObserver' in window) {
      var bookIo = new IntersectionObserver(function (es) {
        if (es.some(function (en) { return en.isIntersecting; })) { bookIo.disconnect(); loadCalendly(); }
      }, { rootMargin: '800px 0px' });
      bookIo.observe($('book'));
    } else loadCalendly();
  }

  /* ---- Testimonials (section hidden until added in settings.js) ---- */
  var tms = (S.testimonials || []).filter(function (t) { return t && (t.quote || t.result); });
  if (tms.length) {
    $('resultGrid').innerHTML = tms.map(function (t) {
      return '<figure class="result">' + (t.result ? '<p class="r-big">' + esc(t.result) + '</p>' : '') +
        '<blockquote>“' + esc(t.quote) + '”</blockquote><figcaption>' + esc(t.name) + '</figcaption></figure>';
    }).join('');
    $('results').hidden = false;
  }

  /* ---- FAQ ---- */
  $('faqList').innerHTML = (S.faq || []).map(function (f) {
    return '<details class="qa"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
  }).join('');

  /* ---- Welcome video ---- */
  var vid = $('meetVideo');
  $('playBtn').addEventListener('click', function () {
    vid.parentNode.classList.add('playing');
    vid.controls = true;
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  });

  /* ---- Live chat (Tawk.to, same as before) ---- */
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();
  var ts = document.createElement('script');
  ts.async = true; ts.src = 'https://embed.tawk.to/6b2347195bfb1944082d8809/1ka0srf49';
  ts.charset = 'UTF-8'; ts.setAttribute('crossorigin', '*');
  document.body.appendChild(ts);
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-chat]')) return;
    e.preventDefault();
    if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') window.Tawk_API.maximize();
    else if (S.email) window.location.href = 'mailto:' + S.email;
  });

  /* ---- Keep the chat bubble off the checkout while it's open ---- */
  window.addEventListener('message', function (e) {
    if (!/^https:\/\/([^\/]+\.)?checkoutpage\.com$/.test(e.origin)) return;
    var type = e.data && e.data.type, T = window.Tawk_API;
    if (type === 'checkoutpage.open' && T && T.hideWidget) T.hideWidget();
    if (type === 'checkoutpage.close' && T && T.showWidget) T.showWidget();
  });

  /* ---- Nav + sticky mobile button ---- */
  var nav = $('nav'), sticky = $('sticky'), progSec = $('programs'), applySec = $('apply'), bookSec = $('book');
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    nav.classList.toggle('scrolled', y > 10);
    function inView(el) { var r = el.getBoundingClientRect(); return r.top < vh && r.bottom > 0; }
    sticky.classList.toggle('show', y > 700 && !inView(progSec) && !inView(applySec) && !inView(bookSec));
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- Reveal on scroll ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.sec-head, .prog-shell, .tile, .meet-grid > *, .book-grid > *, .coach-grid > *, .apply, .comm-grid > *, .faq-grid > *, .mani-text, .final h2').forEach(function (el) {
      el.classList.add('reveal'); io.observe(el);
    });
  }
})();

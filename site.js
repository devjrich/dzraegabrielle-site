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
  var saleOn = false;
  if (S.showSale && S.saleCode) {
    var end = S.saleEnds ? new Date(S.saleEnds + 'T23:59:59') : null;
    if (!end || isNaN(end) || new Date() <= end) {
      saleOn = true;
      $('saleCode').textContent = S.saleCode;
      $('saleText').textContent = S.saleText ? S.saleText.charAt(0).toUpperCase() + S.saleText.slice(1) : 'Save';
      $('saleEnds').textContent = end && !isNaN(end) ? end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'soon';
      $('sale').hidden = false;
      document.body.classList.add('has-sale');
      $('saleCode').addEventListener('click', function () {
        try { navigator.clipboard.writeText(S.saleCode); } catch (e) {}
        toast('Code ' + S.saleCode + ' copied. Use it at checkout.');
      });
    }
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
        '<div class="pp-buy-top"><strong>Start ' + esc(p.name) + ' today</strong><p>12 weeks · Beginner to advanced · Yours to keep</p></div>' +
        '<div class="shopify-slot" id="buy-' + i + '"><div class="buy-loading">Loading price…</div></div>' +
        (saleOn ? '<p class="pp-code">Use code <b>' + esc(S.saleCode) + '</b> at checkout for ' + esc(S.saleText) + '</p>' : '') +
        '<div class="pp-trust"><span>No extreme diets</span><span>No banned foods</span></div>' +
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

  /* ---- Shopify buy buttons (price + checkout come from Shopify) ---- */
  var SHOP = { domain: 'rqrubu-za.myshopify.com', token: '38ff82c15242bf79a104c7d4f5e71526' };
  function shopifyInit() {
    var client = ShopifyBuy.buildClient({ domain: SHOP.domain, storefrontAccessToken: SHOP.token });
    ShopifyBuy.UI.onReady(client).then(function (ui) {
      programs.forEach(function (p, i) {
        var node = $('buy-' + i);
        node.innerHTML = '';
        ui.createComponent('product', {
          id: p.shopifyId,
          node: node,
          moneyFormat: '%24%7B%7Bamount%7D%7D',
          options: {
            product: {
              buttonDestination: 'checkout',
              contents: { img: false, title: false, price: true, button: true, options: true },
              text: { button: 'Get the program →' },
              googleFonts: ['Inter'],
              styles: {
                product: { 'text-align': 'left', 'max-width': '100%', 'margin-left': '0', 'margin-bottom': '0' },
                prices: { 'margin-bottom': '16px' },
                price: { 'font-family': 'Inter, sans-serif', 'font-size': '40px', 'font-weight': '600', color: '#121014' },
                compareAt: { 'font-family': 'Inter, sans-serif', 'font-size': '20px', color: '#6e6870' },
                button: {
                  'font-family': 'Inter, sans-serif', 'font-weight': '600', 'font-size': '16px',
                  'padding-top': '18px', 'padding-bottom': '18px', width: '100%',
                  'background-color': '#ff4fa3', 'border-radius': '999px',
                  ':hover': { 'background-color': '#ec3b90' }, ':focus': { 'background-color': '#ec3b90' }
                }
              }
            }
          }
        });
      });
    });
  }
  if (programs.length) {
    var ss = document.createElement('script');
    ss.async = true;
    ss.src = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
    ss.onload = shopifyInit;
    ss.onerror = function () {
      programs.forEach(function (p, i) {
        $('buy-' + i).innerHTML = '<button type="button" class="btn btn-pink btn-lg" style="width:100%" data-chat>Message us to buy</button>';
      });
    };
    document.head.appendChild(ss);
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

  /* ---- Nav + sticky mobile button ---- */
  var nav = $('nav'), sticky = $('sticky'), progSec = $('programs'), applySec = $('apply');
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    nav.classList.toggle('scrolled', y > 10);
    function inView(el) { var r = el.getBoundingClientRect(); return r.top < vh && r.bottom > 0; }
    sticky.classList.toggle('show', y > 700 && !inView(progSec) && !inView(applySec));
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- Reveal on scroll ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.sec-head, .prog-shell, .tile, .meet-grid > *, .coach-grid > *, .apply, .comm-grid > *, .faq-grid > *, .mani-text, .final h2').forEach(function (el) {
      el.classList.add('reveal'); io.observe(el);
    });
  }
})();

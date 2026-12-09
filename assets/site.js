// Mobile nav toggle
(function () {
  var btn = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form: see SITE_CONFIG at the bottom of this file
})();

// Service picker: Off / Starter / Full per service; suggests a plan if cheaper
(function () {
  var wrap = document.querySelector('.calc--picker');
  if (!wrap) return;
  var plans = JSON.parse(wrap.dataset.plans);
  var picks = wrap.querySelectorAll('.pick');
  var totalEl = wrap.querySelector('[data-calc-total]');
  var msgEl = wrap.querySelector('[data-calc-msg]');
  var listEl = wrap.querySelector('[data-calc-list]');
  var cta = wrap.querySelector('[data-calc-cta]');
  var alt = wrap.querySelector('[data-calc-alt]');
  function fmt(n) { return '$' + n.toLocaleString('en-US'); }
  function covers(plan, sel) {
    return sel.every(function (x) { var v = plan.inc[x.id]; return v === 'full' || (x.level === 'starter' && v === 'starter'); });
  }
  function update() {
    var sel = [], total = 0;
    picks.forEach(function (p) {
      var v = p.querySelector('input:checked').value;
      p.classList.toggle('is-on', v !== 'off');
      if (v === 'off') return;
      var price = v === 'full' ? Number(p.dataset.full) : 99;
      total += price;
      sel.push({ id: p.dataset.id, name: p.dataset.name, level: v, price: price });
    });
    totalEl.textContent = fmt(total);
    listEl.innerHTML = sel.map(function (x) {
      return '<li><span>' + x.name + ' <em>' + (x.level === 'full' ? 'Full' : 'Starter') + '</em></span><b>' + fmt(x.price) + '</b></li>';
    }).join('');
    var q = sel.map(function (x) { return x.id + ':' + x.level; }).join(',');
    cta.href = 'contact.html?plan=single&services=' + encodeURIComponent(q);
    cta.textContent = sel.length ? 'Request these services' : 'Pick at least one service';
    alt.hidden = true;
    if (!sel.length) { msgEl.textContent = 'Choose Starter or Full for any service to build your selection.'; return; }
    var plan = null;
    for (var i = 0; i < plans.length; i++) { if (covers(plans[i], sel)) { plan = plans[i]; break; } }
    if (plan && total > plan.price) {
      msgEl.innerHTML = 'Tip: <strong>' + plan.name + '</strong> covers all of this and more for ' + fmt(plan.price) + '/mo. You would save <strong>' + fmt(total - plan.price) + '</strong>.';
      alt.hidden = false; alt.textContent = 'Choose ' + plan.name + ' instead'; alt.href = 'contact.html?plan=' + plan.id;
    } else if (plan && plan.price - total <= 400) {
      msgEl.innerHTML = 'Only <strong>' + fmt(plan.price - total) + ' more</strong> gets you the full <strong>' + plan.name + '</strong> plan.';
      alt.hidden = false; alt.textContent = 'See ' + plan.name; alt.href = '#';
    } else {
      msgEl.textContent = 'All services are monthly subscriptions. Cancel anytime.';
    }
  }
  picks.forEach(function (p) { p.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', update); }); });
  update();
})();

// ---------------------------------------------------------------
// SITE_CONFIG: paste your links here.
//   formEndpoint: Formspree form URL, e.g. https://formspree.io/f/abcdwxyz
//   calendlyUrl:  Calendly event link, e.g. https://calendly.com/growth-meister/audit
// Leave empty and the form falls back to opening an email.
// ---------------------------------------------------------------
var SITE_CONFIG = {
  email: 'growth.meister.ai@gmail.com',
  formEndpoint: '',
  calendlyUrl: 'https://calendly.com/growth-meister-ai/30min'
};

// Contact form: 3 fields -> send to Formspree -> open Calendly prefilled
(function () {
  var form = document.getElementById('audit-form');
  if (!form) return;
  var params = new URLSearchParams(window.location.search);
  var names = { seo: 'Local SEO & GEO', video: 'Video content & social ads', influencers: 'Influencer partnerships', delivery: 'Delivery platform management', reviews: 'Reviews & responses', direct: 'Direct ordering website', catering: 'Catering & new channels', analytics: 'Sales & profit analytics', menu: 'Menu engineering & redesign', operations: 'Operations consulting', consulting: 'Strategy & tech consulting' };
  var planNames = { lehrling: 'Lehrling ($599/mo)', geselle: 'Geselle ($1,299/mo)', meister: 'Meister ($2,499/mo)', single: 'Individual services' };
  var plan = params.get('plan') || '';
  var services = (params.get('services') || '').split(',').filter(Boolean).map(function (x) {
    var a = x.split(':'); return (names[a[0]] || a[0]) + ' (' + (a[1] === 'full' ? 'Full' : '$99 starter') + ')';
  }).join('; ');
  document.getElementById('plan').value = planNames[plan] || '';
  document.getElementById('services').value = services;
  var selEl = document.getElementById('form-selection');
  if (services || planNames[plan] && plan !== 'single') {
    selEl.hidden = false;
    selEl.textContent = 'Your selection: ' + (services || planNames[plan]);
  }
  var status = document.getElementById('form-status');

  function goCalendly(d) {
    if (!SITE_CONFIG.calendlyUrl) { status.textContent = 'Thanks! We will call or email you within one business day.'; return; }
    var u = SITE_CONFIG.calendlyUrl + (SITE_CONFIG.calendlyUrl.indexOf('?') > -1 ? '&' : '?') +
      'name=' + encodeURIComponent(d.get('name')) + '&email=' + encodeURIComponent(d.get('email')) + '&a1=' + encodeURIComponent(d.get('phone')) + ((d.get('services') || d.get('plan')) ? '&a2=' + encodeURIComponent(d.get('services') || d.get('plan')) : '');
    window.location.href = u;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var d = new FormData(form);
    status.textContent = 'Opening the calendar...';
    if (SITE_CONFIG.formEndpoint) {
      fetch(SITE_CONFIG.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .catch(function () {})
        .then(function () { goCalendly(d); });
    } else if (SITE_CONFIG.calendlyUrl) {
      goCalendly(d);
    } else {
      var body = ['Name: ' + d.get('name'), 'Phone: ' + d.get('phone'), 'Email: ' + d.get('email'), 'Plan: ' + (d.get('plan') || '-'), 'Services: ' + (d.get('services') || '-')].join('\n');
      window.location.href = 'mailto:' + SITE_CONFIG.email + '?subject=' + encodeURIComponent('Free profit audit: ' + d.get('name')) + '&body=' + encodeURIComponent(body);
    }
  });
})();

// ---------------------------------------------------------------
// STRIPE checkout links. Test links are used only when the site is
// opened with ?stripe=test. When live links are filled in, they are
// used for everyone.
// ---------------------------------------------------------------
var STRIPE_LINKS = {
  live: {
    lehrling: 'https://buy.stripe.com/9B6eV63P59W29uMbbHbo405',
    geselle: 'https://buy.stripe.com/8x27sEadt7NU8qIfrXbo406',
    meister: 'https://buy.stripe.com/14A8wIbhx3xEfTagw1bo407',
    seo: 'https://buy.stripe.com/14AdR22L10lsbCU7Zvbo408',
    video: 'https://buy.stripe.com/aFadR299p3xEcGYdjPbo409',
    delivery: 'https://buy.stripe.com/14A4gs0CT8RYayQ3Jfbo40a',
    reviews: 'https://buy.stripe.com/fZu3co99peci9uMbbHbo40b',
    analytics: 'https://buy.stripe.com/8x27sEclBb068qI5Rnbo40c',
    influencers: 'https://buy.stripe.com/14AaEQ71hc4a36oa7Dbo40d',
    direct: 'https://buy.stripe.com/eVqdR271hb069uM4Njbo40e',
    catering: 'https://buy.stripe.com/6oU28k2L1c4agXe3Jfbo40f',
    menu: 'https://buy.stripe.com/eVq00c4T9fgmgXe6Vrbo40g',
    operations: 'https://buy.stripe.com/cNicMY99pd8e36o2Fbbo40h',
    consulting: 'https://buy.stripe.com/28E14g85lc4a0YgdjPbo40i'
  },
  test: {
    lehrling: 'https://buy.stripe.com/test_14A8wIadtgkq6iA3Jfbo400',
    geselle: 'https://buy.stripe.com/test_4gM28k4T92tA7mEbbHbo401',
    meister: 'https://buy.stripe.com/test_6oU28kfxN2tA9uMgw1bo402',
    seo: 'https://buy.stripe.com/test_bJe14g2L17NU8qIenTbo403',
    video: 'https://buy.stripe.com/test_28EeV699pc4a0YgbbHbo404',
    delivery: 'https://buy.stripe.com/test_9B6eV63P59W29uMbbHbo405',
    reviews: 'https://buy.stripe.com/test_8x27sEadt7NU8qIfrXbo406',
    analytics: 'https://buy.stripe.com/test_14A8wIbhx3xEfTagw1bo407',
    influencers: 'https://buy.stripe.com/test_eVqdR271hb069uM4Njbo40e',
    direct: 'https://buy.stripe.com/test_6oU28k2L1c4agXe3Jfbo40f',
    catering: 'https://buy.stripe.com/test_eVq00c4T9fgmgXe6Vrbo40g',
    menu: 'https://buy.stripe.com/test_cNicMY99pd8e36o2Fbbo40h',
    operations: 'https://buy.stripe.com/test_28E14g85lc4a0YgdjPbo40i',
    consulting: 'https://buy.stripe.com/test_7sY7sE1GX4BIgXecfLbo40j'
  }
};
(function () {
  var q = new URLSearchParams(window.location.search).get('stripe');
  try { if (q === 'test') sessionStorage.setItem('gm_stripe', 'test'); if (q === 'off') sessionStorage.removeItem('gm_stripe'); } catch (e) {}
  var testMode = false;
  try { testMode = sessionStorage.getItem('gm_stripe') === 'test'; } catch (e) {}
  var links = testMode ? STRIPE_LINKS.test : (Object.keys(STRIPE_LINKS.live).length ? STRIPE_LINKS.live : null);
  window.GM_STRIPE = links;
  if (!links) return;
  if (testMode) {
    var b = document.createElement('div');
    b.textContent = 'Stripe TEST mode: use card 4242 4242 4242 4242, any future date, any CVC.';
    b.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#f2b134;color:#1c1a17;text-align:center;padding:8px;font-weight:700;z-index:99;font-size:14px';
    document.body.appendChild(b);
  }
  document.querySelectorAll('[data-buy]').forEach(function (a) {
    var url = links[a.dataset.buy];
    if (!url) return;
    a.href = url;
    if (a.classList.contains('try')) a.textContent = 'Buy for $99 →';
    else a.textContent = a.textContent.replace('Choose', 'Buy');
  });
})();

// Thank-you page
(function () {
  var lead = document.getElementById('ty-lead');
  if (!lead) return;
  var labels = { lehrling: 'the Lehrling plan', geselle: 'the Geselle plan', meister: 'the Meister plan', seo: 'the Local SEO & GEO starter', video: 'the video content starter', delivery: 'the delivery platform starter', reviews: 'the reviews & responses starter', analytics: 'the profit analytics starter', influencers: 'the influencer partnerships starter', direct: 'the direct ordering website starter', catering: 'the catering starter', menu: 'the menu engineering starter', operations: 'the operations consulting starter', consulting: 'the strategy consulting starter' };
  var item = new URLSearchParams(window.location.search).get('item');
  if (labels[item]) lead.textContent = 'Thank you for choosing ' + labels[item] + '. A receipt is on its way to your inbox.';
  var book = document.getElementById('ty-book');
  if (book && SITE_CONFIG.calendlyUrl) book.href = SITE_CONFIG.calendlyUrl;
})();

// Direct calendar links
(function () {
  if (!SITE_CONFIG.calendlyUrl) return;
  document.querySelectorAll('[data-calendly]').forEach(function (a) { a.href = SITE_CONFIG.calendlyUrl; a.target = '_blank'; a.rel = 'noopener'; });
})();

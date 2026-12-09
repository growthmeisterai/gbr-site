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
      msgEl.textContent = 'Starters marked one-time or per session are billed once; the rest monthly.';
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
  calendlyUrl: ''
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
      'name=' + encodeURIComponent(d.get('name')) + '&email=' + encodeURIComponent(d.get('email')) + '&a1=' + encodeURIComponent(d.get('phone'));
    window.location.href = u;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var d = new FormData(form);
    if (SITE_CONFIG.formEndpoint) {
      status.textContent = 'Sending...';
      fetch(SITE_CONFIG.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); goCalendly(d); })
        .catch(function () { status.innerHTML = 'Something went wrong. Please email us at <a href="mailto:' + SITE_CONFIG.email + '">' + SITE_CONFIG.email + '</a>.'; });
    } else {
      var body = ['Name: ' + d.get('name'), 'Phone: ' + d.get('phone'), 'Email: ' + d.get('email'), 'Plan: ' + (d.get('plan') || '-'), 'Services: ' + (d.get('services') || '-')].join('\n');
      window.location.href = 'mailto:' + SITE_CONFIG.email + '?subject=' + encodeURIComponent('Free profit audit: ' + d.get('name')) + '&body=' + encodeURIComponent(body);
      setTimeout(function () { goCalendly(d); }, 800);
    }
  });
})();

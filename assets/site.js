// Clickjacking protection: never render inside someone else's frame
if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; } }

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
    cta.href = withCampaignTags('contact.html?plan=single&services=' + encodeURIComponent(q));
    cta.textContent = sel.length ? 'Request these services' : 'Pick at least one service';
    alt.hidden = true;
    if (!sel.length) { msgEl.textContent = 'Choose Starter or Full for any service to build your selection.'; return; }
    var plan = null;
    for (var i = 0; i < plans.length; i++) { if (covers(plans[i], sel)) { plan = plans[i]; break; } }
    if (plan && total > plan.price) {
      msgEl.innerHTML = 'Tip: <strong>' + plan.name + '</strong> covers all of this and more for ' + fmt(plan.price) + '/mo. You would save <strong>' + fmt(total - plan.price) + '</strong>.';
      alt.hidden = false; alt.textContent = 'Choose ' + plan.name + ' instead'; alt.href = withCampaignTags('contact.html?plan=' + plan.id);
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

var SITE_CONFIG = {
  calendlyUrl: 'https://calendly.com/growth-meister-ai/30min'
};

// Keep pricing selections visible and pass them to the booking page.
(function () {
  var booking = document.getElementById('profit-review-calendar');
  if (!booking) return;
  var params = new URLSearchParams(window.location.search);
  var names = { seo: 'Local SEO & GEO', video: 'Video content & social ads', influencers: 'Influencer partnerships', delivery: 'Delivery platform management', reviews: 'Reviews & responses', direct: 'Direct ordering website', catering: 'Catering & new channels', analytics: 'Sales & profit analytics', menu: 'Menu engineering & redesign', operations: 'Operations consulting', consulting: 'Strategy & tech consulting' };
  var planNames = { lehrling: 'Lehrling ($599/mo)', geselle: 'Geselle ($1,299/mo)', meister: 'Meister ($2,499/mo)', single: 'Individual services' };
  var plan = params.get('plan') || '';
  var services = (params.get('services') || '').split(',').filter(Boolean).map(function (x) {
    var a = x.split(':'); return (names[a[0]] || a[0]) + ' (' + (a[1] === 'full' ? 'Full' : '$99 starter') + ')';
  }).join('; ');
  var selection = services || (plan !== 'single' && planNames[plan]);
  if (!selection) return;
  var label = document.getElementById('booking-selection');
  label.hidden = false;
  label.textContent = 'Your selection: ' + selection;
  var url = new URL(booking.href);
  url.searchParams.set('a2', selection);
  booking.href = url.href;
})();

// ---------------------------------------------------------------
// STRIPE live checkout links (public by design: anyone may open a checkout page).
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
  }
};
(function () {
  var links = STRIPE_LINKS.live;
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
  document.querySelectorAll('[data-calendly]').forEach(function (a) {
    if (a.id === 'profit-review-calendar') return;
    a.href = SITE_CONFIG.calendlyUrl;
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();

// Carry campaign labels to subsequent pages and Calendly without browser storage.
function withCampaignTags(href) {
  var url = new URL(href, window.location.href);
  var params = new URLSearchParams(window.location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (key) {
    var value = params.get(key);
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  });
  return url.href;
}

document.querySelectorAll('a[href]').forEach(function (link) {
  if (link.getAttribute('href').startsWith('#')) return;
  var url = new URL(link.href);
  var internalPage = url.origin === window.location.origin &&
    (url.pathname.endsWith('.html') || url.pathname.endsWith('/'));
  if (internalPage || link.hasAttribute('data-calendly')) link.href = withCampaignTags(link.href);
});

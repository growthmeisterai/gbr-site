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
var SITE_CONFIG = {
  calendlyUrl: 'https://calendly.com/growth-meister-ai/30min'
};

// Keep pricing selections visible and pass them to the booking page.
(function () {
  var booking = document.getElementById('profit-review-calendar');
  if (!booking) return;
  var params = new URLSearchParams(window.location.search);
  var names = { seo: 'Local SEO & GEO', video: 'Video content & social ads', influencers: 'Influencer partnerships', delivery: 'DoorDash Starter ($99/mo)', reviews: 'Reviews & responses', direct: 'Direct ordering website', catering: 'Catering & new channels', analytics: 'Sales & profit analytics', menu: 'Menu engineering & redesign', operations: 'Operations consulting', consulting: 'Strategy & tech consulting' };
  var planNames = { lehrling: 'Lehrling ($599/mo)', geselle: 'Geselle ($1,299/mo)', meister: 'Meister ($2,499/mo)', single: 'Individual services', 'delivery-full': 'All-Platform Delivery Management ($299/mo)' };
  var plan = params.get('plan') || '';
  var services = (params.get('services') || '').split(',').filter(Boolean).map(function (x) {
    var a = x.split(':');
    var full = a[1] === 'full';
    var name = full && a[0] === 'delivery' ? 'All-Platform Delivery Management' : names[a[0]] || a[0];
    return name + ' (' + (full ? '$299/month full service' : '$99 starter') + ')';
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
    delivery: 'https://buy.stripe.com/7sY7sE1GX4BIgXecfLbo40j',
    'delivery-full': 'https://buy.stripe.com/14AbIUetJ4BIbCUa7Dbo40l',
    lehrling: 'https://buy.stripe.com/9B6eV63P59W29uMbbHbo405',
    geselle: 'https://buy.stripe.com/8x27sEadt7NU8qIfrXbo406',
    meister: 'https://buy.stripe.com/14A8wIbhx3xEfTagw1bo407',
    seo: 'https://buy.stripe.com/14AdR22L10lsbCU7Zvbo408',
    video: 'https://buy.stripe.com/aFadR299p3xEcGYdjPbo409',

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
  var labels = { lehrling: 'the Lehrling plan', geselle: 'the Geselle plan', meister: 'the Meister plan', seo: 'the Local SEO & GEO starter', video: 'the video content starter', delivery: 'DoorDash Starter', 'delivery-full': 'All-Platform Delivery Management', reviews: 'the reviews & responses starter', analytics: 'the profit analytics starter', influencers: 'the influencer partnerships starter', direct: 'the direct ordering website starter', catering: 'the catering starter', menu: 'the menu engineering starter', operations: 'the operations consulting starter', consulting: 'the strategy consulting starter' };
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

// Each service has one cart selection. Stripe Payment Links cover one selection per checkout.
(function () {
  var cart = document.getElementById('starter-cart');
  if (!cart) return;

  var options = Array.from(document.querySelectorAll('[data-cart-service]'), function (link) {
    var service = link.dataset.cartService;
    var tier = link.dataset.cartTier || 'starter';
    var parent = link.closest('article');
    var heading = link.closest('.service-options')?.querySelector('h3') || parent.querySelector('h3');
    var title = heading.textContent;
    if (service !== 'delivery') title += tier === 'full' ? ' — Full Service' : ' — Starter';
    return { link: link, service: service, tier: tier, title: title, price: tier === 'full' ? 299 : 99 };
  });
  var items = document.getElementById('cart-items');
  var empty = document.getElementById('cart-empty');
  var total = document.getElementById('cart-total');
  var note = document.getElementById('cart-note');
  var action = document.getElementById('cart-action');
  var jump = document.getElementById('cart-jump');
  var selected = new Map();
  var storageKey = 'growth-meister-starter-cart';

  function itemId(option) {
    return option.service + ':' + option.tier;
  }

  try {
    var saved = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) {
      saved.forEach(function (id) {
        var key = typeof id === 'string' && !id.includes(':') ? id + ':starter' : id;
        var option = options.find(function (entry) { return itemId(entry) === key; });
        if (option) selected.set(option.service, option);
      });
    }
  } catch {
    // The cart still works for this visit if browser storage is unavailable.
  }

  function blocked(option) {
    return option.tier === 'starter' && selected.get(option.service)?.tier === 'full';
  }

  function updateCart() {
    var list = Array.from(selected.values());
    var count = list.length;
    var amount = '$' + list.reduce(function (sum, option) { return sum + option.price; }, 0).toLocaleString('en-US');
    total.textContent = amount;
    var cartBadge = document.querySelector('.header-cart');
    if (cartBadge) {
      cartBadge.querySelector('.header-cart__count').textContent = count;
      cartBadge.setAttribute('aria-label', 'View cart, ' + count + (count === 1 ? ' item' : ' items'));
    }
    empty.hidden = count > 0;
    note.hidden = action.hidden = jump.hidden = count === 0;
    jump.textContent = 'View cart (' + count + ') · ' + amount + '/mo';
    items.replaceChildren();

    options.forEach(function (option) {
      var chosen = selected.get(option.service) === option;
      var unavailable = blocked(option);
      option.link.setAttribute('aria-pressed', String(chosen));
      option.link.setAttribute('aria-disabled', String(unavailable));
      option.link.textContent = unavailable ? 'Full Service selected' : chosen ? 'Added ✓' : 'Add to cart';
    });
    list.forEach(function (option) {
      var row = document.createElement('li');
      var name = document.createElement('span');
      name.textContent = option.title + ' · $' + option.price + '/mo';
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + option.title);
      remove.addEventListener('click', function () {
        toggle(option);
        (items.querySelector('button') || option.link).focus();
      });
      row.append(name, remove);
      items.append(row);
    });

    var single = count === 1 ? list[0] : null;
    var checkoutKey = single && (single.tier === 'starter' ? single.service : single.service + '-full');
    var checkout = checkoutKey && STRIPE_LINKS.live[checkoutKey];
    if (checkout) {
      action.href = checkout;
      action.textContent = 'Continue to Stripe';
      note.textContent = 'Review your $' + single.price + ' monthly subscription in Stripe.';
    } else if (count > 0) {
      var url = new URL('contact.html', window.location.href);
      url.searchParams.set('plan', 'single');
      url.searchParams.set('services', list.map(itemId).join(','));
      action.href = withCampaignTags(url.href);
      action.textContent = 'Request selected services';
      note.textContent = 'We’ll confirm your selections on a short call and arrange payment.';
    } else {
      action.removeAttribute('href');
    }
  }

  function toggle(option) {
    if (selected.get(option.service) === option) selected.delete(option.service);
    else selected.set(option.service, option);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(Array.from(selected.values(), itemId)));
    } catch {
      // Storage is optional.
    }
    updateCart();
  }

  updateCart();
  options.forEach(function (option) {
    var link = option.link;
    link.setAttribute('role', 'button');
    link.setAttribute('aria-label', link.dataset.cartLabel || 'Add ' + option.title + ' to cart');
    link.addEventListener('keydown', function (event) {
      if (event.key !== ' ') return;
      event.preventDefault();
      link.click();
    });
    link.addEventListener('click', function (event) {
      if (blocked(option)) {
        event.preventDefault();
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      toggle(option);
      event.preventDefault();

      var bounds = cart.getBoundingClientRect();
      if (option.service === 'delivery' && selected.get(option.service) === option &&
          (bounds.top < 0 || bounds.bottom > window.innerHeight)) {
        cart.focus({ preventScroll: true });
        cart.scrollIntoView({ block: 'start' });
      }
    });
  });
  window.addEventListener('pageshow', updateCart);
})();

// Pricing views stay linkable and both sections remain available without JavaScript.
(function () {
  var nav = document.querySelector('#pricing-options nav');
  if (!nav) return;

  var tabs = Array.from(nav.querySelectorAll('a'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.hash.slice(1));
  });

  function show(index) {
    tabs.forEach(function (tab, position) {
      var active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
  }

  function fromHash() {
    if (window.location.hash === '#plans') show(1);
    else if (['', '#calculator', '#delivery-plans', '#starter-cart'].includes(window.location.hash)) show(0);
  }

  function activate(index) {
    show(index);
    history.pushState(null, '', tabs[index].hash);
  }

  nav.setAttribute('role', 'tablist');
  tabs.forEach(function (tab, index) {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activate(index);
    });
    tab.addEventListener('keydown', function (event) {
      var next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activate(next);
      tabs[next].focus();
    });
  });
  show(0);
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();

(function () {
  var cartLink = document.querySelector('.header-cart');
  if (!cartLink) return;
  try {
    var saved = JSON.parse(sessionStorage.getItem('growth-meister-starter-cart') || '[]');
    var count = Array.isArray(saved) ? new Set(saved.filter(function (item) { return typeof item === 'string'; }).map(function (item) { return item.split(':')[0]; })).size : 0;
    cartLink.querySelector('.header-cart__count').textContent = count;
    cartLink.setAttribute('aria-label', 'View cart, ' + count + (count === 1 ? ' item' : ' items'));
  } catch (e) {
    // The cart works without browser storage.
  }
  cartLink.addEventListener('click', function (event) {
    if (!document.getElementById('starter-cart') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    var individual = document.getElementById('individual-tab');
    if (individual && individual.getAttribute('aria-selected') !== 'true') individual.click();
    history.replaceState(null, '', '#starter-cart');
    document.getElementById('starter-cart').scrollIntoView({ block: 'start' });
  });
})();

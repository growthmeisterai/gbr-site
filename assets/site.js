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

  // Contact form: compose an email (no third-party form service, nothing stored)
  var form = document.getElementById('audit-form');
  if (form) {
    var plan = new URLSearchParams(window.location.search).get('plan');
    var sel = document.getElementById('plan');
    if (plan && sel) sel.value = plan;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var services = d.getAll('services').join(', ') || 'Not sure yet';
      var lines = [
        'Name: ' + (d.get('name') || ''),
        'Restaurant: ' + (d.get('restaurant') || ''),
        'City: ' + (d.get('city') || ''),
        'Email: ' + (d.get('email') || ''),
        'Phone: ' + (d.get('phone') || ''),
        'Plan: ' + (sel && sel.value ? sel.options[sel.selectedIndex].text : 'Not sure yet'),
        'Monthly sales (approx.): ' + (d.get('sales') || ''),
        'Delivery platforms: ' + (d.get('platforms') || ''),
        'Interested in: ' + services,
        '',
        'Message:',
        d.get('message') || ''
      ];
      var subject = 'Free profit audit request: ' + (d.get('restaurant') || 'Restaurant');
      window.location.href = 'mailto:growth.meister.ai@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var note = document.getElementById('form-status');
      if (note) note.textContent = 'Your email app should open with the details filled in. If it does not, email us directly at growth.meister.ai@gmail.com.';
    });
  }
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

// Contact form: prefill from ?services=
(function () {
  var form = document.getElementById('audit-form');
  if (!form) return;
  var raw = new URLSearchParams(window.location.search).get('services');
  if (!raw) return;
  var names = { seo: 'Local SEO & GEO', video: 'Video content & social ads', influencers: 'Influencer partnerships', delivery: 'Delivery platform management', reviews: 'Reviews & responses', direct: 'Direct ordering website', catering: 'Catering & new channels', analytics: 'Sales & profit analytics', menu: 'Menu engineering & redesign', operations: 'Operations consulting', consulting: 'Strategy & tech consulting' };
  var lines = raw.split(',').map(function (p) { var a = p.split(':'); return '- ' + (names[a[0]] || a[0]) + ' (' + (a[1] === 'full' ? 'Full service' : '$99 starter') + ')'; });
  var msg = document.getElementById('message');
  if (msg && !msg.value) msg.value = 'I would like to try:\n' + lines.join('\n');
})();

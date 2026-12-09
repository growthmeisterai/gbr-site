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

// Pricing calculator: recommends the cheapest plan that covers the selection
(function () {
  var wrap = document.querySelector('.calc');
  if (!wrap) return;
  var items = wrap.querySelectorAll('.calc__item input');
  var L = wrap.dataset.lehrling.split(','), G = wrap.dataset.geselle.split(',');
  var plans = { lehrling: ['Lehrling', 599, L], geselle: ['Geselle', 1299, G], meister: ['Meister', 2499, null] };
  var totalEl = wrap.querySelector('[data-calc-total]');
  var msgEl = wrap.querySelector('[data-calc-msg]');
  var cta = wrap.querySelector('[data-calc-cta]');
  function fmt(n) { return '$' + n.toLocaleString('en-US'); }
  function covers(list, ids) { return !list || ids.every(function (id) { return list.indexOf(id) > -1; }); }
  function update() {
    var total = 0, ids = [];
    items.forEach(function (i) { if (i.checked) { total += Number(i.value); ids.push(i.dataset.id); } });
    totalEl.textContent = fmt(total);
    if (!ids.length) { msgEl.textContent = 'Select services to see your total.'; cta.textContent = 'See plans'; cta.href = '#'; return; }
    var key = covers(L, ids) ? 'lehrling' : covers(G, ids) ? 'geselle' : 'meister';
    var p = plans[key];
    if (total > p[1]) {
      msgEl.innerHTML = '<strong>' + p[0] + '</strong> covers all of this and more for ' + fmt(p[1]) + '/mo. You save <strong>' + fmt(total - p[1]) + '/mo</strong>.';
      cta.textContent = 'Choose ' + p[0]; cta.href = 'contact.html?plan=' + key;
    } else {
      msgEl.innerHTML = 'Only <strong>' + fmt(p[1] - total) + '/mo more</strong> gets you the full <strong>' + p[0] + '</strong> plan.';
      cta.textContent = 'Get started with these'; cta.href = 'contact.html?plan=single';
    }
  }
  items.forEach(function (i) { i.addEventListener('change', update); });
})();

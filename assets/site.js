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

// Pricing calculator
(function () {
  var items = document.querySelectorAll('.calc__item input');
  if (!items.length) return;
  var BUNDLE = 2499;
  var totalEl = document.querySelector('[data-calc-total]');
  var msgEl = document.querySelector('[data-calc-msg]');
  var cta = document.querySelector('[data-calc-cta]');
  function fmt(n) { return '$' + n.toLocaleString('en-US'); }
  function update() {
    var total = 0, count = 0;
    items.forEach(function (i) { if (i.checked) { total += Number(i.value); count++; } });
    totalEl.textContent = fmt(total);
    if (count === 0) {
      msgEl.textContent = 'Select services to see your total.';
      cta.textContent = 'Get the All-In Bundle'; cta.href = 'contact.html?plan=bundle';
    } else if (total >= BUNDLE) {
      msgEl.innerHTML = 'The All-In Bundle gives you <strong>all 11 services</strong> for ' + fmt(BUNDLE) + '/mo. You save <strong>' + fmt(total - BUNDLE) + '/mo</strong> and get ' + (11 - count) + ' more services free.';
      cta.textContent = 'Switch to the bundle'; cta.href = 'contact.html?plan=bundle';
    } else {
      msgEl.innerHTML = 'Only <strong>' + fmt(BUNDLE - total) + '/mo more</strong> gets you all 11 services with the All-In Bundle.';
      cta.textContent = 'Get started with these'; cta.href = 'contact.html?plan=single';
    }
  }
  items.forEach(function (i) { i.addEventListener('change', update); });
})();

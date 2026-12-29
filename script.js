/* Jeddah Lil Tabreed — progressive enhancement only.
   All content, links and CTAs work without this file. No libraries. */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Sticky header state ---- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu: sync aria-expanded, close on link tap / Escape ---- */
  var toggle = document.getElementById('nav-toggle');
  var navBtn = document.querySelector('.nav-btn');
  var nav = document.querySelector('.main-nav');
  if (toggle && navBtn) {
    navBtn.setAttribute('aria-expanded', 'false');
    navBtn.setAttribute('aria-controls', 'main-nav');
    if (nav) nav.id = 'main-nav';
    toggle.addEventListener('change', function () {
      navBtn.setAttribute('aria-expanded', String(toggle.checked));
      document.body.classList.toggle('menu-open', toggle.checked);
    });
    if (nav) nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { toggle.checked = false; toggle.dispatchEvent(new Event('change')); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.checked) { toggle.checked = false; toggle.dispatchEvent(new Event('change')); }
    });
  }

  /* ---- Open-now indicator (Asia/Riyadh) ----
     Sat-Thu 09:30-23:30, Fri 16:00-23:00 (owner-confirmed Google listing hours) ---- */
  try {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Riyadh', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
    }).formatToParts(new Date());
    var get = function (t) { return parts.find(function (x) { return x.type === t; }).value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    var mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
    var isFri = day === 5;
    var opens = isFri ? 16 * 60 : 9 * 60 + 30;
    var closes = isFri ? 23 * 60 : 23 * 60 + 30;
    var open = mins >= opens && mins < closes;
    var isAr = document.documentElement.lang === 'ar';
    var opensLabel;
    if (mins < opens) {
      opensLabel = isFri ? (isAr ? 'يفتح 4:00 مساءً' : 'opens 4:00 PM')
                         : (isAr ? 'يفتح 9:30 صباحاً' : 'opens 9:30 AM');
    } else if (day === 4) { // Thursday night -> Friday hours
      opensLabel = isAr ? 'يفتح الجمعة 4:00 مساءً' : 'opens Fri 4:00 PM';
    } else {
      opensLabel = isAr ? 'يفتح 9:30 صباحاً' : 'opens 9:30 AM';
    }
    var badge = document.createElement('span');
    badge.className = 'open-badge ' + (open ? 'is-open' : 'is-closed');
    badge.textContent = open ? (isAr ? 'مفتوح الآن' : 'Open now')
                             : ((isAr ? 'مغلق — ' : 'Closed — ') + opensLabel);
    var hoursEl = document.querySelector('.topbar .hours');
    if (hoursEl) hoursEl.appendChild(badge);
  } catch (e) { /* indicator is optional */ }

  /* ---- Current year ---- */
  document.querySelectorAll('.year').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---- Copy-number buttons (contact cards) ---- */
  var isArabic = document.documentElement.lang === 'ar';
  document.querySelectorAll('.contact-card a[href^="tel:"]').forEach(function (link) {
    if (!navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = isArabic ? 'نسخ الرقم' : 'Copy number';
    btn.addEventListener('click', function () {
      var num = link.textContent.replace(/[^\d]/g, '').replace(/^966/, '0');
      navigator.clipboard.writeText(num).then(function () {
        btn.textContent = isArabic ? 'تم النسخ ✓' : 'Copied ✓';
        setTimeout(function () { btn.textContent = isArabic ? 'نسخ الرقم' : 'Copy number'; }, 2000);
      }).catch(function () { /* clipboard unavailable */ });
    });
    link.insertAdjacentElement('afterend', btn);
  });


  /* ---- Scroll reveal ---- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.card, .why-card, .contact-card, .steps li, .trust-grid li, .section h2, .about-img, .hero-img');
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---- WhatsApp booking form ---- */
  var form = document.getElementById('booking-form');
  if (form) {
    var phone = form.querySelector('#bf-phone');
    var error = form.querySelector('.form-error');
    function normalize(raw) {
      var d = String(raw || '').replace(/[^\d]/g, '');
      if (d.indexOf('966') === 0) d = '0' + d.slice(3);
      if (d.indexOf('5') === 0 && d.length === 9) d = '0' + d;
      return d;
    }
    function validPhone(raw) { return /^05\d{8}$/.test(normalize(raw)); }
    if (phone) {
      phone.addEventListener('input', function () {
        phone.setAttribute('aria-invalid', phone.value && !validPhone(phone.value) ? 'true' : 'false');
        if (error && validPhone(phone.value)) error.hidden = true;
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#bf-name').value.trim();
      var appliance = form.querySelector('#bf-appliance').value;
      var service = form.querySelector('#bf-service').value;
      var details = form.querySelector('#bf-details').value.trim();
      if (!name || !validPhone(phone.value)) {
        if (error) error.hidden = false;
        (name ? phone : form.querySelector('#bf-name')).focus();
        return;
      }
      var ar = document.documentElement.lang === 'ar';
      var lines = ar
        ? ['مرحباً جدة للتبريد، أنا ' + name + '.',
           'الجهاز: ' + appliance,
           'الخدمة: ' + service,
           details ? 'الحي / تفاصيل المشكلة: ' + details : '',
           'رقم جوالي: ' + normalize(phone.value)]
        : ['Hello Jeddah Lil Tabreed, I am ' + name + '.',
           'Appliance: ' + appliance,
           'Service needed: ' + service,
           details ? 'District / problem: ' + details : '',
           'My mobile: ' + normalize(phone.value)];
      var url = 'https://wa.me/966567916694?text=' + encodeURIComponent(lines.filter(Boolean).join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }
})();

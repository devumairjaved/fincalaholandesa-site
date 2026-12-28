(function () {
  'use strict';
  var doc = document;

  var year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Hairline under the sticky header once the page moves
  var header = doc.querySelector('.header');
  var onScroll = function () { if (header) header.classList.toggle('is-stuck', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Coffee filter chips
  var chips = doc.querySelectorAll('.chip');
  var cards = doc.querySelectorAll('.products .p-card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        var tags = (card.getAttribute('data-tags') || '').split(' ');
        card.hidden = !(f === 'all' || tags.indexOf(f) > -1);
      });
    });
  });

  // One accordion step open at a time
  var steps = doc.querySelectorAll('.steps details');
  steps.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      steps.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  if ('IntersectionObserver' in window) {
    // Gentle reveal
    var targets = doc.querySelectorAll('.sec-head, .cat, .p-card, .g-card, .story-photo, .story-text, .b2b, .proof li, .visit > *, .taste');
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });

    // Active state for the header nav and the phone tab bar
    var links = doc.querySelectorAll('.nav a, .tabbar a[href^="#"]');
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = '#' + e.target.id;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['top', 'shop', 'story', 'wholesale', 'gear', 'visit'].forEach(function (id) {
      var el = doc.getElementById(id); if (el) so.observe(el);
    });
  }

  // Newsletter: hands off to the mail app until an email provider is connected
  var form = doc.getElementById('newsletter');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.querySelector('.news-msg');
      if (!input.checkValidity()) { msg.textContent = 'Please enter a valid email address.'; return; }
      window.location.href = 'mailto:info@fincalaholandesa.com?subject=' + encodeURIComponent('Newsletter signup') +
        '&body=' + encodeURIComponent('Please add me to the Finca La Holandesa newsletter: ' + input.value);
      msg.textContent = 'Thank you. Your email app will open to confirm.';
      form.reset();
    });
  }
})();

(function () {
  'use strict';

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Soft shadow on the sticky nav when scrolled
  var nav = document.querySelector('.nav-wrap');
  var onScroll = function () {
    if (nav) nav.style.boxShadow = window.scrollY > 10 ? '0 10px 30px -20px rgba(31,19,13,.5)' : 'none';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Gentle fade-in on entry
  var targets = document.querySelectorAll('.cat, .product, .equip, .svc, .b2b-dark, .cert, .masonry img, .product-mini, .promo, .story-img, .sus, .contact');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  // Tab bar: highlight the section in view
  var tabs = document.querySelectorAll('.tabbar a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tabs.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s); });
  }

  // Newsletter: opens the mail app (no backend yet)
  var form = document.getElementById('newsletter');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.querySelector('.form-msg');
      if (!input.value || !input.checkValidity()) {
        msg.textContent = 'Please enter a valid email address.';
        return;
      }
      var subject = encodeURIComponent('Newsletter signup');
      var body = encodeURIComponent('Please add me to the Finca La Holandesa newsletter: ' + input.value);
      window.location.href = 'mailto:info@fincalaholandesa.com?subject=' + subject + '&body=' + body;
      msg.textContent = 'Thank you! Your email app will open to confirm.';
      form.reset();
    });
  }
})();

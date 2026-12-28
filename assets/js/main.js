(function () {
  'use strict';

  // Current year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Header shadow on scroll
  var top = document.querySelector('.topbar');
  var onScroll = function () {
    if (top) top.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal sections as they enter the viewport
  var targets = document.querySelectorAll('.section .container, .tile, .product, .b2b-card, .card-dark, .cert');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  // Mobile tab bar: highlight the section in view
  var tabs = document.querySelectorAll('.tabbar a[href^="#"]');
  var sections = Array.prototype.map.call(tabs, function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tabs.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s && s.id) so.observe(s); });
  }

  // Newsletter (front-end only; wire to your email provider when ready)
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

/* The Skin Method — minimal vanilla JS
   - Mobile nav toggle
   - Closes mobile nav when a link is clicked
   - Placeholder (non-submitting) enquiry form feedback
   - Footer year
   No frameworks, no build step, no external dependencies. */

document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu after tapping a nav link (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Enquiry form: visual-only placeholder, no real submission/backend yet.
  var form = document.getElementById('enquiry-form');
  var status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = 'This is a placeholder form — it is not yet connected to a booking system, so nothing has actually been sent. Wire this up to a real form backend or booking platform before launch.';
      status.classList.add('is-visible');
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});

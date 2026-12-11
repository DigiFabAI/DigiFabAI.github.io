/* Shared script for the Home, For Professionals, About, Courses and Contact pages.
   The For Organizations page keeps the original script in organizations.js. */
(function () {
  if (window.lucide) { window.lucide.createIcons(); }

  window.toggleMobileMenu = function () {
    var nav = document.getElementById('mobileNav');
    if (nav) { nav.classList.toggle('open'); }
  };
  window.closeMobileMenu = function () {
    var nav = document.getElementById('mobileNav');
    if (nav) { nav.classList.remove('open'); }
  };

  // Scroll reveal for sections carried over from the original page.
  var revealEls = document.querySelectorAll('.reveal, .reveal-children');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  function track(name, params) {
    if (typeof window.gtag === 'function') { window.gtag('event', name, params || {}); }
  }

  // Click tracking for the two site-wide calls to action.
  document.querySelectorAll('[data-track]').forEach(function (el) {
    el.addEventListener('click', function () {
      track(el.getAttribute('data-track'), { page: location.pathname });
    });
  });

  // Forms marked data-ajax submit in place and show a confirmation.
  // If the request fails, the form falls back to a normal submission.
  document.querySelectorAll('form[data-ajax]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!window.fetch || !window.FormData) { return; }
      event.preventDefault();
      var button = form.querySelector('button[type="submit"]');
      var label = button ? button.textContent : '';
      if (button) { button.disabled = true; button.textContent = 'Sending…'; }
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (!response.ok) { throw new Error('Form error'); }
        var ok = document.getElementById(form.getAttribute('data-ok'));
        form.hidden = true;
        if (ok) { ok.hidden = false; ok.focus(); }
        track(form.getAttribute('data-event') || 'form_submit', { page: location.pathname });
      }).catch(function () {
        if (button) { button.disabled = false; button.textContent = label; }
        form.removeAttribute('data-ajax');
        form.submit();
      });
    });
  });
})();

// Boogie Nights – small site behaviours: mobile menu, review rotator, form checks, footer year.
(function () {
  // Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.innerHTML = open ? '<i class="ti ti-x" aria-hidden="true"></i>' : '<i class="ti ti-menu-2" aria-hidden="true"></i>';
    });
  }

  // Image placeholders: if a photo fails to load, remove it so the labelled placeholder shows
  document.querySelectorAll('.media img').forEach(function (img) {
    img.addEventListener('error', function () { img.remove(); });
  });

  // Review rotators
  document.querySelectorAll('.reviews-rotator').forEach(function (rot) {
    var items = rot.querySelectorAll('.rv');
    if (items.length < 2) { if (items[0]) items[0].classList.add('active'); return; }
    var dots = document.createElement('div');
    dots.className = 'dots';
    var i = 0, timer;
    function show(n) {
      items[i].classList.remove('active'); dots.children[i].classList.remove('active');
      i = n;
      items[i].classList.add('active'); dots.children[i].classList.add('active');
    }
    items.forEach(function (_, n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show review ' + (n + 1));
      b.addEventListener('click', function () { show(n); restart(); });
      dots.appendChild(b);
    });
    rot.appendChild(dots);
    items[0].classList.add('active'); dots.children[0].classList.add('active');
    function restart() { clearInterval(timer); timer = setInterval(function () { show((i + 1) % items.length); }, 7000); }
    restart();
  });

  // "Other" event type: show the extra box only when Other is chosen
  document.querySelectorAll('[data-other-toggle]').forEach(function (sel) {
    var wrap = document.getElementById(sel.getAttribute('data-other-toggle'));
    if (!wrap) return;
    var box = wrap.querySelector('textarea, input');
    function sync() {
      var show = sel.value === 'Other';
      wrap.hidden = !show;
      if (box) { if (show) box.setAttribute('required', ''); else { box.removeAttribute('required'); wrap.classList.remove('invalid'); } }
    }
    sel.addEventListener('change', sync);
    sync();
  });

  // Forms: simple required-field checks. Connect the form to a form service (see README) to receive enquiries.
  document.querySelectorAll('form[data-check]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var wrap = field.closest('.field');
        var valid = field.value.trim() !== '' && (field.type !== 'email' || /.+@.+\..+/.test(field.value));
        if (wrap) wrap.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { e.preventDefault(); return; }
      if (form.getAttribute('action') === '#') {
        e.preventDefault();
        var msg = form.parentNode.querySelector('.form-success');
        if (form.hasAttribute('data-hide-on-success')) {
          form.hidden = true;
          var intro = form.parentNode.querySelector('.center');
          if (intro) intro.hidden = true;
        }
        if (msg) { msg.classList.add('show'); msg.focus && msg.focus(); }
        form.reset();
      }
    });
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        var wrap = field.closest('.field');
        if (wrap) wrap.classList.remove('invalid');
      });
    });
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// preselect event type from links like index.html?type=Birthday%20party#enquire
(function(){var t=new URLSearchParams(location.search).get('type');var sel=document.getElementById('h-type');if(!t||!sel)return;for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===t||sel.options[i].text===t){sel.selectedIndex=i;sel.dispatchEvent(new Event('change'));break;}}})();

// Venue logos in the "Trusted by" strip: show the logo once its file loads; otherwise keep the venue name
(function(){document.querySelectorAll('.trust-logo').forEach(function(img){
  function ok(){ img.hidden=false; var n=img.nextElementSibling; if(n) n.hidden=true; }
  function fail(){ img.remove(); }
  if (img.complete && img.naturalWidth) ok(); else { img.addEventListener('load', ok); img.addEventListener('error', fail); }
  img.removeAttribute('loading');
});})();

// "Trusted by" strip: once logos have loaded (or fallen back to names), copy the list so it can scroll in a seamless loop
window.addEventListener('load', function () {
  var wrap = document.querySelector('.trust-marquee'); if (!wrap) return;
  var list = wrap.querySelector('.trust-list'); if (!list) return;
  var originals = Array.prototype.slice.call(list.children);
  var setWidth = list.scrollWidth || 1;
  var sets = 2 * Math.max(1, Math.ceil(wrap.clientWidth / setWidth)); // enough copies to fill any screen, always an even number
  for (var k = 1; k < sets; k++) {
    originals.forEach(function (li) { var copy = li.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); list.appendChild(copy); });
  }
  list.style.animationDuration = (16 * sets) + 's'; // same speed however many copies
  wrap.classList.add('is-moving');
});

// Subtle scroll animation: sections' headings and cards fade up as they come into view.
// Content is only hidden once this script runs, so nothing disappears if JavaScript is off.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var selectors = ['main .section h2', 'main .section .lead', '.path', '.why-card', '.review-card-v2', '.steps-visual .step', '.gallery-grid .media', '.pkg', '.venue', '.addon', '.tile', '.ptile', '.faq details', '.cta-slim .container'];
  var items = document.querySelectorAll(selectors.join(','));
  var seen = new Map();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) {
    if (el.closest('.hero, .theme-hero, .page-head')) return; // the top of each page shows straight away
    var parent = el.parentElement, n = seen.get(parent) || 0; seen.set(parent, n + 1);
    el.style.setProperty('--reveal-delay', Math.min(n, 4) * 0.08 + 's'); // gentle stagger within a row
    el.classList.add('reveal');
    io.observe(el);
  });
})();

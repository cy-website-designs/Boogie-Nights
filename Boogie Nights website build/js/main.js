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

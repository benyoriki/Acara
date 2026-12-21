/* ============ BJSM 2027 ============ */
(function () {
  'use strict';

  /* ---------- CONFIG: isi saat data resmi tersedia. Kosong = bagian disembunyikan ---------- */
  var CONFIG = {
    ticketUrl: '',        // mis. 'https://...'  → tombol GET TICKETS muncul
    ticketInfo: '',       // mis. 'Presale Rp ...' → tampil di Event Information
    eventTime: '',        // mis. 'Pintu dibuka 18.00 WIB'
    mapsEmbed: '',        // URL embed Google Maps (setelah lokasi terverifikasi)
    address: 'Blessing KTV Lounge\'s, Blok C No.10, Cijujung, Kec. Sukaraja, Kabupaten Bogor, Jawa Barat 16710',
    contacts: {
      instagram: '',      // mis. 'https://instagram.com/...'
      tiktok: '',
      whatsapp: '',       // mis. 'https://wa.me/62...'
      email: '',          // mis. 'halo@contoh.com'
      organizer: ''       // nama organizer
    }
  };

  var doc = document;
  doc.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  var nav = doc.getElementById('nav');
  var toggle = doc.getElementById('toggle');
  var menu = doc.getElementById('menu');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    doc.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* active link */
  var links = [].slice.call(menu.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'about', 'lineup', 'experience', 'gallery', 'location', 'contact'].forEach(function (id) {
      var s = doc.getElementById(id); if (s) secObs.observe(s);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var rev = [].slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rev.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; ro.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Light parallax (desktop + motion allowed) ---------- */
  var depthEls = [].slice.call(doc.querySelectorAll('[data-depth]'));
  var canParallax = !reduce && window.matchMedia('(min-width: 900px)').matches;
  if (canParallax && depthEls.length) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.3) {
          depthEls.forEach(function (el) {
            el.style.transform = 'translate3d(0,' + (y * parseFloat(el.dataset.depth)).toFixed(1) + 'px,0)';
          });
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Image placeholders → real images (otomatis jika file ada) ----------
     Taruh foto di:
       assets/artists/radit-echoman.webp, king-mas-mus.webp, dub-kubetu.webp,
                      steppa-gyal.webp, westboys.webp, discopper.webp, andreas-chrs.webp
       assets/gallery/01.webp … 06.webp   (dokumentasi resmi acara ini)
       assets/images/about-1.webp, about-2.webp, experience.webp
     Tidak perlu mengubah HTML/CSS. Jika file tidak ada, placeholder tetap tampil. */
  function tryImage(el, url) {
    if (!el) return;
    var img = new Image();
    img.onload = function () {
      el.style.backgroundImage = 'url("' + url + '")';
      el.classList.add('has-img');
      el.dataset.src = url;
    };
    img.src = url; // 404 diabaikan secara senyap
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  var artistSlugs = ['radit-echoman', 'king-mas-mus', 'dub-kubetu', 'steppa-gyal', 'westboys', 'discopper', 'andreas-chrs'];
  tryImage(doc.querySelector('.feature .ph'), 'assets/artists/' + artistSlugs[0] + '.webp');
  [].slice.call(doc.querySelectorAll('.artist .ph')).forEach(function (el, i) {
    tryImage(el, 'assets/artists/' + artistSlugs[i + 1] + '.webp');
  });
  var gal = [].slice.call(doc.querySelectorAll('.m .ph'));
  gal.forEach(function (el, i) { tryImage(el, 'assets/gallery/0' + (i + 1) + '.webp'); });
  tryImage(doc.querySelector('.about__visual .ph--tall'), 'assets/images/about-1.webp');
  tryImage(doc.querySelector('.about__visual .ph--small'), 'assets/images/about-2.webp');
  tryImage(doc.querySelector('.exp__bg .ph'), 'assets/images/experience.webp');

  /* ---------- Lightbox ---------- */
  var lb = doc.getElementById('lb'), lbImg = doc.getElementById('lbImg'), lbCap = doc.getElementById('lbCap');
  var items = [].slice.call(doc.querySelectorAll('#masonry .m'));
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var ph = items[cur].querySelector('.ph');
    lbImg.className = 'lb__img ph' + (ph.classList.contains('has-img') ? ' has-img' : '');
    lbImg.style.backgroundImage = ph.style.backgroundImage || '';
    lbImg.setAttribute('data-label', items[cur].dataset.label || '');
    lbCap.textContent = items[cur].dataset.label || '';
  }
  function openLb(i) { lastFocus = doc.activeElement; show(i); lb.hidden = false; doc.body.style.overflow = 'hidden'; doc.getElementById('lbClose').focus(); }
  function closeLb() { lb.hidden = true; doc.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  items.forEach(function (b, i) { b.addEventListener('click', function () { openLb(i); }); b.setAttribute('aria-label', 'Buka ' + (b.dataset.label || 'gambar')); });
  doc.getElementById('lbClose').addEventListener('click', closeLb);
  doc.getElementById('lbPrev').addEventListener('click', function () { show(cur - 1); });
  doc.getElementById('lbNext').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  doc.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------- Data opsional (tiket, jam, peta, kontak) ---------- */
  var tBtn = doc.getElementById('ticketBtn');
  if (CONFIG.ticketUrl) { tBtn.href = CONFIG.ticketUrl; tBtn.target = '_blank'; tBtn.rel = 'noopener'; tBtn.hidden = false; }
  if (CONFIG.eventTime) { doc.getElementById('timeVal').textContent = CONFIG.eventTime; doc.getElementById('timeRow').hidden = false; }
  if (CONFIG.ticketInfo) { doc.getElementById('priceVal').textContent = CONFIG.ticketInfo; doc.getElementById('priceRow').hidden = false; }

  doc.getElementById('mapsBtn').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(CONFIG.address);
  if (CONFIG.mapsEmbed) {
    var box = doc.getElementById('mapBox');
    var f = doc.createElement('iframe');
    f.src = CONFIG.mapsEmbed; f.loading = 'lazy'; f.title = 'Peta lokasi Blessing KTV Lounge\'s';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.appendChild(f); box.hidden = false;
  }

  var labels = { instagram: 'Instagram', tiktok: 'TikTok', whatsapp: 'WhatsApp', email: 'Email' };
  var any = false;
  [].slice.call(doc.querySelectorAll('#contactList li')).forEach(function (li) {
    var k = li.dataset.key, v = CONFIG.contacts[k];
    if (!v) return;
    any = true;
    if (k === 'organizer') {
      li.textContent = 'Organizer: ' + v;
      li.style.cssText = 'display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border:1px solid var(--gold);border-radius:999px;font-size:12px;letter-spacing:.18em;text-transform:uppercase';
    } else {
      var a = doc.createElement('a');
      a.textContent = labels[k];
      a.href = k === 'email' ? 'mailto:' + v : v;
      if (k !== 'email') { a.target = '_blank'; a.rel = 'noopener'; }
      li.appendChild(a);
    }
    li.hidden = false;
  });
  if (any) doc.getElementById('contactSoon').hidden = true;
})();

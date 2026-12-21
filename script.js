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

  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tema (Light / Dark) ---------- */
  var KEY = 'bjsm-theme';
  var themeBtn = doc.getElementById('themeBtn');
  var metaTheme = doc.querySelector('meta[name="theme-color"]');
  function stored() { try { var v = localStorage.getItem(KEY); return (v === 'light' || v === 'dark') ? v : null; } catch (e) { return null; } }
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap');
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#120F0C' : '#FFD21F');
  }
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (!reduce) { root.classList.add('theme-anim'); setTimeout(function () { root.classList.remove('theme-anim'); }, 650); }
    applyTheme(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onSys = function (e) { if (!stored()) applyTheme(e.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys);
  }

  /* ---------- PWA: service worker + tombol instal ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  var installBtns = [doc.getElementById('installBtn'), doc.getElementById('installMenuBtn')];
  var iosTip = doc.getElementById('iosTip');
  var deferredPrompt = null;
  var isStandalone = function () { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; };
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function showInstall(v) { installBtns.forEach(function (b) { if (b) b.hidden = !v; }); }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e;
    if (!isStandalone()) showInstall(true);
  });
  window.addEventListener('appinstalled', function () { deferredPrompt = null; showInstall(false); if (iosTip) iosTip.hidden = true; });
  if (isIOS && !isStandalone()) showInstall(true);
  installBtns.forEach(function (b) {
    if (!b) return;
    b.addEventListener('click', function () {
      var mn = doc.getElementById('menu'); if (mn) { mn.classList.remove('open'); doc.body.style.overflow = ''; var tg = doc.getElementById('toggle'); if (tg) { tg.setAttribute('aria-expanded', 'false'); tg.setAttribute('aria-label', 'Buka menu'); } }
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () { deferredPrompt = null; showInstall(false); });
      } else if (iosTip) { iosTip.hidden = false; }
    });
  });
  var tipX = doc.getElementById('iosTipClose');
  if (tipX) tipX.addEventListener('click', function () { iosTip.hidden = true; });

  /* ---------- Nav ---------- */
  var toggle = doc.getElementById('toggle');
  var menu = doc.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    doc.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });

  var links = [].slice.call(menu.querySelectorAll('a:not(.dl)'));
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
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
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    rev.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; ro.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Lightbox ---------- */
  var lb = doc.getElementById('lb'), lbImg = doc.getElementById('lbImg'), lbCap = doc.getElementById('lbCap');
  var items = [].slice.call(doc.querySelectorAll('#masonry .m'));
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var img = items[cur].querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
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
      li.style.cssText = 'display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border:2px solid var(--yellow);border-radius:999px;font-size:13px;letter-spacing:.18em;text-transform:uppercase';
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

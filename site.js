// Language toggle, sticky-header border, ability filter, gallery lightbox.
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.dataset.lang = l; root.lang = l === 'en' ? 'en' : 'zh-CN';
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var lang = document.querySelector('.lang');
  if (lang) lang.addEventListener('click', function () { setLang(root.dataset.lang === 'en' ? 'zh' : 'en'); updateState(); });

  var top = document.querySelector('.top');
  function onScroll() { if (top) top.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ability filter (home page only)
  var caps = document.querySelectorAll('.cap');
  var rows = document.querySelectorAll('.work-row');
  var state = document.getElementById('fs');
  var clear = document.getElementById('clear');
  var current = null;
  var names = {};
  caps.forEach(function (c) {
    names[c.dataset.cap] = {
      zh: c.querySelector('.cap-h .zh').textContent,
      en: c.querySelector('.cap-h .en').textContent
    };
  });
  function updateState() {
    if (!state) return;
    var n = 0;
    rows.forEach(function (r) { if (!r.hidden) n++; });
    var en = root.dataset.lang === 'en';
    if (!current) state.textContent = en ? 'Showing all ' + n + ' projects' : '显示全部 ' + n + ' 个作品';
    else state.textContent = en ? n + ' projects showing ' + names[current].en : '体现「' + names[current].zh + '」的 ' + n + ' 个作品';
    if (clear) clear.hidden = !current;
  }
  function apply(cap, scroll) {
    current = cap;
    caps.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.cap === cap)); });
    rows.forEach(function (r) { r.hidden = !!cap && r.dataset.caps.split(' ').indexOf(cap) < 0; });
    updateState();
    if (scroll) {
      var w = document.getElementById('work');
      if (w) w.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  caps.forEach(function (c) {
    c.addEventListener('click', function () { apply(current === c.dataset.cap ? null : c.dataset.cap, true); });
  });
  document.querySelectorAll('.work-row .tags li').forEach(function (t) {
    t.addEventListener('click', function () { apply(t.dataset.cap, true); });
  });
  if (clear) clear.addEventListener('click', function () { apply(null, false); });
  updateState();

  // demo / photo switch
  document.querySelectorAll('.stage').forEach(function (st) {
    var bs = st.querySelectorAll('.seg button'), d = st.querySelector('.stage-demo'), ph = st.querySelector('.stage-photo'), tip = st.querySelector('.stage-tip');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        var photo = b.dataset.v === 'photo';
        bs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        d.hidden = photo; ph.hidden = !photo; if (tip) tip.style.visibility = photo ? 'hidden' : '';
      });
    });
  });

  // lightbox
  var lb = document.querySelector('.lb');
  if (!lb) return;
  var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p');
  function close() { lb.hidden = true; lbImg.removeAttribute('src'); }
  document.querySelectorAll('.gal figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var im = fig.querySelector('img');
      var cap = fig.querySelector('figcaption ' + (root.dataset.lang === 'en' ? '.en' : '.zh'));
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
      lbCap.textContent = cap ? cap.textContent : '';
      lb.hidden = false;
    });
  });
  lb.addEventListener('click', function (ev) { if (ev.target !== lbImg) close(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !lb.hidden) close(); });
})();

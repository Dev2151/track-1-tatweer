document.querySelectorAll('[data-download]').forEach(function (button) {
  button.addEventListener('click', function () {
    var clone = document.documentElement.cloneNode(true);
    clone.querySelectorAll('script[src], iframe, link[href^="http"]').forEach(function (node) { node.remove(); });
    var links = [].slice.call(clone.querySelectorAll('link[href^="assets/"]'));

    function saveAll() {
      var doc = '<!DOCTYPE html>\n' + clone.outerHTML;
      var blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'ShaBot-Proposal.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    }

    if (!window.fetch || !links.length) { saveAll(); return; }

    Promise.all(links.map(function (link) {
      return fetch(link.getAttribute('href')).then(function (r) { return r.text(); }).catch(function () { return ''; });
    })).then(function (sheets) {
      links.forEach(function (link, i) {
        if (!sheets[i]) { link.remove(); return; }
        var style = document.createElement('style');
        style.textContent = sheets[i];
        link.replaceWith(style);
      });
      saveAll();
    });
  });
});

// One screen per section. A section taller than the screen scrolls inside its own frame.
function markTallSections() {
  var sections = document.querySelectorAll('body > section');
  var i;
  for (i = 0; i < sections.length; i++) sections[i].classList.remove('tall');
  for (i = 0; i < sections.length; i++) {
    if (sections[i].scrollHeight > window.innerHeight + 4) sections[i].classList.add('tall');
  }
}
window.addEventListener('resize', markTallSections);
// Fonts and late images change the height of a section after the first pass.
window.addEventListener('load', markTallSections);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(markTallSections);
markTallSections();

/* Scroll lock: a tall section scrolls inside itself first, and when you come
   back up the page enters that section from its bottom, so you scroll it again.
   The page moves one section per gesture, so a fast flick cannot skip one. */
(function () {
  var pageLockUntil = 0; // a page move is running
  var absorbUntil = 0;   // the inner scroll just hit its end; keep the page still
  var acc = 0, accAt = 0;

  var all = function () {
    return Array.prototype.slice.call(document.querySelectorAll('body > section'));
  };
  function pad() {
    var bar = document.querySelector('.topbar');
    return bar ? bar.offsetHeight : 0;
  }
  function syncPad() {
    var top = pad();
    document.documentElement.style.scrollPaddingTop = '0px';
    all().forEach(function (el) { el.style.scrollMarginTop = top + 'px'; });
    // The first snap can land under the header before the margin is set.
    if (window.scrollY < top + 8) window.scrollTo(0, 0);
  }
  function current(list) {
    var top = pad(), best = -1, bestD = 1e9;
    for (var i = 0; i < list.length; i++) {
      var t = list[i].getBoundingClientRect().top;
      var d = Math.min(Math.abs(t - top), Math.abs(t));
      if (d < bestD) { bestD = d; best = i; }
    }
    return bestD < 8 ? best : -1;
  }
  function scrollInner(el, delta) {
    var before = el.scrollTop;
    el.scrollTop = Math.max(0, Math.min(el.scrollHeight, before + delta));
    var atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    var atTop = el.scrollTop <= 2;
    if ((delta > 0 && atEnd) || (delta < 0 && atTop)) absorbUntil = performance.now() + 320;
    return el.scrollTop !== before;
  }
  // Move the page one section. Going up, a tall section is entered at its bottom.
  function pageStep(dir) {
    var list = all(), index = current(list);
    if (index < 0) return false;
    var target = list[index + dir];
    if (!target) return false;
    pageLockUntil = performance.now() + 600;
    // Going up, a tall section is entered at its bottom.
    if (dir < 0 && target.classList.contains('tall')) target.scrollTop = target.scrollHeight;
    window.scrollTo({ top: Math.max(0, target.offsetTop - pad()), behavior: 'smooth' });
    return true;
  }

  syncPad();
  window.addEventListener('resize', syncPad);
  window.addEventListener('load', syncPad);

  window.addEventListener('wheel', function (event) {
    if (event.ctrlKey) return;
    var list = all(), index = current(list);
    if (index < 0) return;
    var step = event.deltaY;
    if (event.deltaMode === 1) step *= 16;
    if (!step) return;
    var cur = list[index], now = performance.now();
    var tall = cur.classList.contains('tall');

    if (now < absorbUntil) { event.preventDefault(); return; }

    if (step < 0) {
      if (now < pageLockUntil) { event.preventDefault(); return; }
      if (tall && cur.scrollTop > 2) {
        event.preventDefault();
        scrollInner(cur, step);
        return;
      }
      event.preventDefault();
      if (now - accAt > 250) acc = 0;
      accAt = now;
      acc += step;
      if (Math.abs(acc) < 40) return;
      acc = 0;
      pageStep(-1);
      return;
    }

    if (tall) {
      var atEnd = cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 2;
      if (!atEnd) {
        event.preventDefault();
        scrollInner(cur, step);
        return;
      }
    }
    if (now < pageLockUntil) { event.preventDefault(); return; }
    event.preventDefault();
    if (now - accAt > 250) acc = 0;
    accAt = now;
    acc += step;
    if (Math.abs(acc) < 40) return;
    acc = 0;
    pageStep(1);
  }, { passive: false });

  // The keyboard moves a tall section the same way the wheel does.
  window.addEventListener('keydown', function (event) {
    var dir = { ArrowDown: 1, PageDown: 1, ' ': 1, Spacebar: 1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (!dir || event.ctrlKey || event.metaKey || event.altKey) return;
    var target = event.target;
    var tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
    var list = all(), index = current(list);
    if (index < 0) return;
    var cur = list[index];
    if (cur.classList.contains('tall')) {
      var atEnd = dir > 0
        ? cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 2
        : cur.scrollTop <= 2;
      if (!atEnd) {
        event.preventDefault();
        scrollInner(cur, dir * cur.clientHeight * 0.85);
        return;
      }
    }
    if (performance.now() < pageLockUntil) { event.preventDefault(); return; }
    if (pageStep(dir)) event.preventDefault();
  }, { passive: false });
})();

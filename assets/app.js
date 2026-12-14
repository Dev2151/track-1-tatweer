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
markTallSections();

/* Scroll lock: a tall section scrolls inside itself first, and when you come
   back up the page enters that section from its bottom, so you scroll it again. */
(function () {
  var lockUntil = 0;
  var all = function () {
    return Array.prototype.slice.call(document.querySelectorAll('body > section'));
  };
  window.addEventListener('wheel', function (event) {
    if (event.ctrlKey) return;
    var list = all();
    var index = -1, i;
    for (i = 0; i < list.length; i++) {
      if (Math.abs(list[i].getBoundingClientRect().top) < 4) { index = i; break; }
    }
    if (index < 0) return;
    var step = event.deltaY;
    if (event.deltaMode === 1) step *= 16;
    if (!step) return;
    var cur = list[index];
    var now = performance.now();

    if (step < 0) {
      if (now < lockUntil) { event.preventDefault(); return; }
      if (cur.classList.contains('tall') && cur.scrollTop > 2) {
        event.preventDefault();
        cur.scrollTop = Math.max(0, cur.scrollTop + step);
        return;
      }
      var prev = list[index - 1];
      if (!prev || !prev.classList.contains('tall')) return;
      event.preventDefault();
      lockUntil = now + 900;
      prev.scrollTop = prev.scrollHeight;
      window.scrollTo({
        top: Math.max(0, prev.offsetTop + prev.clientHeight - window.innerHeight),
        behavior: 'smooth'
      });
      return;
    }

    if (cur.classList.contains('tall')) {
      var atEnd = cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 2;
      if (!atEnd) {
        event.preventDefault();
        cur.scrollTop = Math.min(cur.scrollHeight, cur.scrollTop + step);
      }
    }
  }, { passive: false });
})();

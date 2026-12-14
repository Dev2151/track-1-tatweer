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

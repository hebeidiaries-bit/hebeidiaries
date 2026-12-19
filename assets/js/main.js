
document.addEventListener('DOMContentLoaded', function () {
  var t = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (t && links) t.addEventListener('click', function () { links.classList.toggle('open'); });

  var modal = document.getElementById('pay-modal');
  document.querySelectorAll('[data-pay]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var name = btn.getAttribute('data-pay');
      var el = document.getElementById('pay-modal-item');
      if (el && name) el.textContent = name;
      if (modal) modal.classList.add('open');
    });
  });
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('open'); });
    var c = modal.querySelector('.modal-close');
    if (c) c.addEventListener('click', function () { modal.classList.remove('open'); });
  }

  // keep UTM parameters when moving between internal pages
  try {
    var q = window.location.search;
    if (q && q.indexOf('utm_') !== -1) sessionStorage.setItem('hd_utm', q);
    var saved = sessionStorage.getItem('hd_utm');
    if (saved) {
      document.querySelectorAll('a[data-internal]').forEach(function (a) {
        var href = a.getAttribute('href');
        if (href && href.indexOf('http') !== 0 && href.indexOf('#') !== 0 && href.indexOf('?') === -1) {
          a.setAttribute('href', href + saved);
        }
      });
    }
  } catch (err) {}
});

(function () {
  var EMAIL = document.getElementById('mail').textContent.trim();
  var copyNote = document.getElementById('copy-note');
  var formNote = document.getElementById('form-note');
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Live proof: measured load time of this page
  window.addEventListener('load', function () {
    setTimeout(function () {
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      var ms = nav ? nav.loadEventEnd : performance.now();
      if (ms > 0) document.getElementById('speed').textContent = (ms / 1000).toFixed(2) + ' s';
    }, 0);
  });

  function fallbackCopy() {
    var t = document.createElement('textarea');
    t.value = EMAIL; t.setAttribute('readonly', '');
    t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t);
    return ok;
  }

  document.getElementById('copy').addEventListener('click', function () {
    function done(ok) { copyNote.textContent = ok ? 'Email copied.' : 'Copy failed. Please select the address and copy it.'; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(fallbackCopy()); });
    } else { done(fallbackCopy()); }
  });

  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), contact = f.contact.value.trim(), msg = f.message.value.trim();
    if (!name || !contact || !msg) { formNote.textContent = 'Please fill in all three fields.'; return; }
    var body = 'Name: ' + name + '\nContact: ' + contact + '\n\n' + msg;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Website enquiry from ' + name) + '&body=' + encodeURIComponent(body);
    formNote.textContent = 'Opening your email app to send the message.';
  });
})();

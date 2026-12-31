(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  var ref = q.get('reference') || q.get('trxref') || '';
  if (!/^[A-Za-z0-9._=-]{6,100}$/.test(ref)) return;
  var msg = 'Hello VWELDCORE, I have paid for a consultation. My payment reference is: ' + ref;
  var url = 'https://wa.me/2349068771239?text=' + encodeURIComponent(msg);
  document.getElementById('ref').textContent = ref;
  document.getElementById('ref-line').hidden = false;
  document.getElementById('send').href = url;
  setTimeout(function () { location.href = url; }, 2500);
})();

/* Paste each Paystack payment page link between the quotes. Empty = WhatsApp booking. */
(function () {
  'use strict';
  var PAY = {
    ice: '',
    coldsmall: '',
    coldbig: '',
    foodline: ''
  };
  var OK = /^https:\/\/(paystack\.com|paystack\.shop)\/(pay\/)?[A-Za-z0-9_-]+$/;
  document.querySelectorAll('[data-pkg]').forEach(function (a) {
    var link = PAY[a.getAttribute('data-pkg')];
    var name = a.getAttribute('data-name');
    if (link && OK.test(link)) {
      a.href = link;
      a.textContent = 'Pay with Paystack';
    } else {
      a.href = 'https://wa.me/2349068771239?text=' + encodeURIComponent('Hello VWELDCORE, I want to book: ' + name);
    }
  });
})();

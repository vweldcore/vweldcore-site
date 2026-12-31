/* Paste each Paystack payment page link between the quotes. Empty = WhatsApp booking. */
(function () {
  'use strict';
  var PAY = {
    ice: 'https://paystack.shop/pay/9tz7p95klg',
    coldsmall: 'https://paystack.shop/pay/8yh-zw4w3h',
    coldbig: 'https://paystack.shop/pay/way1l1qmb6',
    foodline: 'https://paystack.shop/pay/1w4g920ve3'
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

document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-pkg]');
  if (!a || typeof window.gtag !== 'function') return;
  var kind = a.href.indexOf('paystack') > -1 ? 'pay_click_' : 'book_click_';
  window.gtag('event', kind + a.getAttribute('data-pkg'));
});

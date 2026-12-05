/* VWELDCORE shared front-end: menu, email links, Spec Builder, quote form */
(function () {
  'use strict';
  var WA = '2349068771239';
  var EMAIL = 'sales' + '@' + 'vweldcore.com.ng';
  var $ = function (id) { return document.getElementById(id); };

  var burger = document.querySelector('.burger');
  var nav = $('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.textContent = 'Menu';
      }
    });
  }
  var drops = document.querySelectorAll('.drop');
  document.addEventListener('click', function (e) {
    drops.forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') drops.forEach(function (d) { d.open = false; });
  });

  document.querySelectorAll('[data-email]').forEach(function (a) {
    a.href = 'mailto:' + EMAIL;
    a.textContent = EMAIL;
  });

  /* Spec Builder (home page) -> quote page */
  if ($('c-type')) {
    var num = function (id) {
      var el = $(id);
      var v = parseFloat(el.value);
      if (!isFinite(v)) return 0;
      return Math.min(Math.max(v, +el.min), +el.max);
    };
    var spec = {};
    var update = function () {
      var t = $('c-type').value;
      var isIce = t === 'ice', isTank = t === 'tank', isRoom = !isIce && !isTank;
      document.querySelectorAll('[data-for]').forEach(function (el) {
        el.hidden = el.getAttribute('data-for') !== (isRoom ? 'room' : t);
      });
      var name = $('c-type').options[$('c-type').selectedIndex].text;
      var steel = $('c-steel').value;
      var rows, product;
      if (isRoom) {
        var l = num('c-len'), w = num('c-wid'), h = num('c-hgt');
        var vol = l * w * h;
        var panel = { chiller: '75mm to 100mm high-density PU', freezer: '100mm to 120mm high-density PU', blast: '150mm PU with heated door frame' }[t];
        product = t === 'chiller' ? 'walk-in-chiller' : t === 'blast' ? 'blast-freezer' : 'cold-room';
        rows = [
          ['Size', l + 'm x ' + w + 'm x ' + h + 'm'],
          ['Internal volume', vol.toFixed(1) + ' m³ (' + Math.round(vol * 35.3147).toLocaleString('en-NG') + ' ft³)'],
          ['Floor area', (l * w).toFixed(1) + ' m²'],
          ['Insulation', panel],
          ['Finish', steel],
          ['Door and floor', $('c-door').value]
        ];
      } else if (isIce) {
        product = 'ice-block-machine';
        rows = [['Capacity', $('c-ice').value], ['Build', 'Insulated brine tank, galvanised or SS304 moulds'], ['Power', '3-phase 380V to 415V, 50Hz'], ['Finish', steel]];
      } else {
        product = 'stainless';
        rows = [['Tank capacity', Math.round(num('c-litres')).toLocaleString('en-NG') + ' litres'], ['Material', steel], ['Wall thickness', 'Confirmed in BOQ']];
      }
      spec = { product: product, text: ['Spec Builder: ' + name].concat(rows.map(function (r) { return r[0] + ': ' + r[1]; })).join('\n') };
      var out = $('c-out');
      out.textContent = '';
      rows.forEach(function (r) {
        var d = document.createElement('div'), s = document.createElement('span'), b = document.createElement('b');
        s.textContent = r[0]; b.textContent = r[1]; d.appendChild(s); d.appendChild(b); out.appendChild(d);
      });
    };
    document.querySelectorAll('.cfg input,.cfg select').forEach(function (el) {
      el.addEventListener('input', update);
      el.addEventListener('change', update);
    });
    $('c-send').addEventListener('click', function () {
      update();
      location.href = '/quote.html?product=' + spec.product + '&spec=' + encodeURIComponent(spec.text);
    });
    update();
  }

  /* Quote form */
  var form = $('qf');
  if (form) {
    var q = new URLSearchParams(location.search);
    var product = q.get('product');
    if (product && Array.prototype.some.call($('r').options, function (o) { return o.value === product; })) $('r').value = product;
    var carried = (q.get('spec') || '').slice(0, 900);
    if (carried) { $('d').value = carried; $('spec-note').hidden = false; }
    var city = (q.get('city') || '').slice(0, 60);
    if (city) $('loc').value = city;

    var text = function () {
      var v = function (id) { return $(id).value.trim(); };
      var lines = ['VWELDCORE QUOTE REQUEST', 'Product: ' + $('r').options[$('r').selectedIndex].text, 'Name: ' + v('n'), 'Phone: ' + v('p'), 'Location: ' + v('loc')];
      if (v('c')) lines.push('Company: ' + v('c'));
      if (v('e')) lines.push('Email: ' + v('e'));
      if (v('d')) lines.push('Details:\n' + v('d'));
      return lines.join('\n');
    };
    var valid = function () {
      ['n', 'p', 'loc'].forEach(function (id) {
        var el = $(id), v = el.value.trim(), msg = '';
        if (!v) msg = 'Please fill in this field.';
        else if (id === 'p' && (!/^[+\d\s()-]+$/.test(v) || v.replace(/\D/g, '').length < 10)) msg = 'Enter a phone number with at least 10 digits.';
        el.setCustomValidity(msg);
      });
      return form.reportValidity();
    };
    ['n', 'p', 'loc'].forEach(function (id) { $(id).addEventListener('input', function () { this.setCustomValidity(''); }); });
    var confirmSend = function (channel, url) {
      $('done-channel').textContent = channel;
      $('done-link').href = url;
      $('done').hidden = false;
      $('done').scrollIntoView({ block: 'nearest' });
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text());
      confirmSend('WhatsApp', url);
      location.href = url;
    });
    $('by-email').addEventListener('click', function () {
      if (!valid()) return;
      var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote request: ' + $('r').options[$('r').selectedIndex].text) + '&body=' + encodeURIComponent(text());
      confirmSend('your email app', url);
      location.href = url;
    });
    $('copy').addEventListener('click', function () {
      var b = this;
      if (!navigator.clipboard) { b.textContent = 'Copy not supported here'; return; }
      navigator.clipboard.writeText(text()).then(function () { b.textContent = 'Copied'; }, function () { b.textContent = 'Copy failed'; });
    });
  }
})();

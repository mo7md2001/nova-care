/* NOVA CARE — shared store tools.
   Loaded by every page: adds a WhatsApp + phone route to the whole store, and
   on collection pages a search, price filter and sort over the product grid. */
(function () {
  'use strict';
  var AR = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  var L = function (en, ar) { return AR ? ar : en; };
  var WA = 'https://wa.me/201063705088';
  var TEL = 'tel:+201063705088';

  function digits(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  function priceOf(card) {
    var el = card.querySelector('.price-sale') || card.querySelector('.price-regular') || card.querySelector('.price-wrap');
    if (!el) return 0;
    var n = parseFloat(digits(el.textContent).replace(/[^0-9.]/g, ''));
    return isNaN(n) ? 0 : n;
  }
  function norm(s) {
    return digits(String(s || '')).toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '').replace(/\u0629/g, '\u0647')
      .replace(/\u0649/g, '\u064A').replace(/[\u0625\u0623\u0622]/g, '\u0627')
      .replace(/\s+/g, ' ').trim();
  }
  var CUR = null;
  function currency() {
    if (CUR !== null) return CUR;
    var el = document.querySelector('.price-regular, .price-sale, .price-compare');
    var t = el ? el.textContent : '';
    var m = t.match(/[^\d\s.,\u0660-\u0669\u06F0-\u06F9]+/g);
    CUR = m && m.length ? m.join('').trim() : '';
    return CUR;
  }
  function money(n) {
    var v = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var c = currency();
    if (!c) return v;
    return /^[^\w\u0600-\u06FF]/.test(c) ? c + v : v + ' ' + c;
  }

  /* ---------- contact route on every page ----------
     The number reaches the developer who built this demo, not the shop in the
     design. The label and the note say so, so nobody mistakes it for the
     store's own line or sends real customer details through it. */
  function contact() {
    if (document.getElementById('ncContact')) return;
    var wrap = document.createElement('div');
    wrap.id = 'ncContact';
    wrap.setAttribute('style', 'position:fixed;inset-inline-end:12px;bottom:12px;z-index:9998;display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:min(92vw,320px)');
    var noteId = 'ncContactNote';
    var dismissed = false;
    try { dismissed = sessionStorage.getItem(noteId) === '1'; } catch (e) {}
    wrap.innerHTML =
      '<div id="ncNote" style="' + (dismissed ? 'display:none;' : '') + 'position:relative;background:#1c1c1c;color:#fff;padding:10px 30px 10px 12px;border-radius:12px;font:500 12px/1.5 system-ui,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.22);text-align:start">' +
      L('Sample site with made-up data, built as a portfolio demo. This number reaches the developer who built it, not a real shop - please do not send orders, bookings or personal details through it.',
        'موقع تجريبي ببيانات وهمية، معمول كديمو في البورتفوليو. الرقم ده بيوصل للمطوّر اللي عمله، مش لمتجر حقيقي — من فضلك متبعتش أوردرات أو حجوزات أو بيانات شخصية من خلاله.') +
      '<button type="button" id="ncNoteX" aria-label="' + L('Close', 'إغلاق') + '" style="position:absolute;top:4px;inset-inline-end:6px;background:none;border:0;color:#fff;font-size:16px;line-height:1;cursor:pointer;opacity:.8">&times;</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<a href="' + WA + '" target="_blank" rel="noopener" aria-label="' + L('Ask about this demo on WhatsApp', 'اسأل عن الديمو على واتساب') + '" ' +
      'style="display:inline-flex;align-items:center;gap:7px;padding:11px 15px;border-radius:999px;background:#25D366;color:#fff;font:600 13px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.18)">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-9.5 16.6L1 23l5.6-1.5A11 11 0 1 0 12 1Zm0 20.4a9.4 9.4 0 0 1-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.3A9.4 9.4 0 1 1 12 21.4Zm5.4-7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.4 8.4 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4A3.6 3.6 0 0 0 5.9 9c0 1.3.9 2.6 1 2.8a13 13 0 0 0 5.1 4.5c1.9.7 2.3.6 2.7.6a2.9 2.9 0 0 0 2-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.4Z"/></svg>' +
      L('Ask about this demo', 'اسأل عن الديمو') + '</a>' +
      '<a href="' + TEL + '" dir="ltr" aria-label="' + L('Call the developer about this demo', 'كلّم مطوّر الديمو') + '" ' +
      'style="display:inline-flex;flex-direction:column;align-items:center;gap:1px;padding:9px 14px;border-radius:999px;background:#1c1c1c;color:#fff;font:600 13px/1.1 system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.18)">' +
      '<span>+20 106 370 5088</span>' +
      '<span style="font-size:9.5px;font-weight:500;opacity:.75">' + L('demo developer', 'مطوّر الديمو') + '</span></a>' +
      '</div>';
    document.body.appendChild(wrap);
    var x = document.getElementById('ncNoteX');
    if (x) x.addEventListener('click', function () {
      var n = document.getElementById('ncNote');
      if (n) n.style.display = 'none';
      try { sessionStorage.setItem(noteId, '1'); } catch (e) {}
    });
  }

  /* ---------- collection: search, price filter, sort ---------- */
  function collection() {
    var grid = document.querySelector('.product-grid');
    if (!grid || document.getElementById('ncTools')) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.product-card'));
    if (!cards.length) return;
    var prices = cards.map(priceOf).filter(function (n) { return n > 0; });
    if (!prices.length) return;
    var lo = Math.floor(Math.min.apply(null, prices) / 50) * 50;
    var hi = Math.ceil(Math.max.apply(null, prices) / 50) * 50;
    var step = Math.max(50, Math.round((hi - lo) / 20 / 50) * 50);

    var bar = document.createElement('div');
    bar.id = 'ncTools';
    bar.setAttribute('style', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 14px;align-items:center;margin:0 0 18px;padding:14px 16px;border:1px solid rgba(0,0,0,.12);border-radius:14px;background:rgba(255,255,255,.7);max-width:100%;box-sizing:border-box');
    bar.innerHTML =
      '<input id="ncSearch" type="search" placeholder="' + L('Search in this collection', 'ابحث داخل القسم ده') + '" aria-label="' + L('Search', 'بحث') + '" ' +
      'style="grid-column:1/-1;width:100%;box-sizing:border-box;padding:11px 14px;border:1px solid rgba(0,0,0,.16);border-radius:999px;font:inherit;font-size:16px;background:#fff;color:inherit">' +
      '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px;min-width:0">' +
      '<label for="ncPrice" style="font:600 13px/1.3 system-ui,sans-serif;opacity:.75;white-space:nowrap">' + L('Max price', 'السعر لحد') + '</label>' +
      '<input id="ncPrice" type="range" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + hi + '" ' +
      'style="flex:1 1 auto;min-width:0;accent-color:#1c1c1c">' +
      '<output id="ncPriceOut" style="font:700 14px/1 system-ui,sans-serif;min-width:6ch;text-align:end">' + money(hi) + '</output>' +
      '</div>' +
      '<select id="ncSort" aria-label="' + L('Sort', 'ترتيب') + '" ' +
      'style="width:100%;box-sizing:border-box;padding:11px 14px;border:1px solid rgba(0,0,0,.16);border-radius:999px;font:inherit;font-size:16px;background:#fff;color:inherit">' +
      '<option value="featured">' + L('Featured', 'المميز') + '</option>' +
      '<option value="low">' + L('Price: low to high', 'السعر: الأقل أولاً') + '</option>' +
      '<option value="high">' + L('Price: high to low', 'السعر: الأعلى أولاً') + '</option>' +
      '<option value="name">' + L('Name A-Z', 'الاسم أ-ي') + '</option>' +
      '</select>' +
      '<span id="ncCount" style="font:600 13px/1 system-ui,sans-serif;opacity:.7"></span>';
    grid.parentNode.insertBefore(bar, grid);

    var search = bar.querySelector('#ncSearch');
    var price = bar.querySelector('#ncPrice');
    var out = bar.querySelector('#ncPriceOut');
    var sort = bar.querySelector('#ncSort');
    var count = bar.querySelector('#ncCount');
    var original = cards.slice();

    function titleOf(c) { var t = c.querySelector('.product-card__title'); return t ? t.textContent : ''; }

    function apply() {
      var q = norm(search.value);
      var max = Number(price.value);
      out.textContent = money(max);
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (!q || norm(titleOf(c)).indexOf(q) > -1) && priceOf(c) <= max;
        c.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      count.textContent = shown + ' ' + L(shown === 1 ? 'product' : 'products', 'منتج');
      var order = cards.slice().sort(function (a, b) {
        if (sort.value === 'low') return priceOf(a) - priceOf(b);
        if (sort.value === 'high') return priceOf(b) - priceOf(a);
        if (sort.value === 'name') return titleOf(a).localeCompare(titleOf(b));
        return original.indexOf(a) - original.indexOf(b);
      });
      order.forEach(function (c) { grid.appendChild(c); });
    }
    search.addEventListener('input', apply);
    price.addEventListener('input', apply);
    sort.addEventListener('change', apply);
    apply();
  }

  function boot() { try { contact(); collection(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* wallet.html — показывает то, что лежит в localStorage.
   Ключи пишет index.html: acc_<сеть>, <сеть>_addr, wallet_prices. */
(function(){
'use strict';
var host = document.getElementById('r');
if (!host) return;

function esc(s){
  return String(s).replace(/[&<>"]/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
  });
}

var KEY = /^(acc_[a-z0-9]+|[a-z0-9]+_addr|wallet_prices)$/i;
var rows = [];
try {
  for (var i = 0; i < localStorage.length; i++){
    var k = localStorage.key(i);
    if (!k || !KEY.test(k)) continue;
    rows.push([k, localStorage.getItem(k) || '']);
  }
} catch (e) {}

rows.sort(function(a, b){ return a[0] < b[0] ? -1 : (a[0] > b[0] ? 1 : 0); });

var html = '', prices = '';
if (!rows.length){
  html = '<span style="color:#7a7d84">в localStorage пусто — открой ' +
    '<a href="./index.html">index.html</a>, он запишет адреса и курсы</span>';
} else {
  html = '<table style="border-collapse:collapse;font:13px/1.6 system-ui,sans-serif">';
  for (var j = 0; j < rows.length; j++){
    var key = rows[j][0], val = rows[j][1];
    if (key === 'wallet_prices'){
      try {
        var p = (JSON.parse(val) || {}).p || {}, parts = [], id;
        for (id in p) if (typeof p[id] === 'number') parts.push(id + ' = $' + p[id]);
        prices = parts.join(' · ');
      } catch (e2){ prices = val; }
      continue;
    }
    html += '<tr><td style="padding:2px 12px 2px 0;color:#8a8d95">' + esc(key) + '</td>' +
      '<td style="font-family:ui-monospace,Consolas,monospace">' + esc(val) + '</td></tr>';
  }
  html += '</table>';
  if (prices) html += '<p style="color:#7a7d84;margin:8px 0 0">курсы: ' + esc(prices) + '</p>';
}

host.innerHTML = html;
})();

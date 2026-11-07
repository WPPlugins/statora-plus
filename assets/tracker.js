(function () {
  if (!window.StatoraPlusData || !StatoraPlusData.productId) return;
  // Let the server-side 20-minute cookie enforce the cooldown. A sessionStorage
  // guard would suppress all repeat views for the entire browser tab session.
  var data = new URLSearchParams();
  data.set('action', 'statpl_record_view');
  data.set('nonce', StatoraPlusData.nonce);
  data.set('productId', String(StatoraPlusData.productId));
  fetch(StatoraPlusData.ajaxUrl, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, body: data.toString(), keepalive: true })
    .then(function (r) { return r.json(); })
    .then(function () {})
    .catch(function () {});
})();

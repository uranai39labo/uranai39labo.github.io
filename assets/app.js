// タイムスタンプで埋め込み動画を移動／復習チェックをこの端末に保存
(function () {
  var player = document.getElementById('player');
  if (player) {
    var base = player.src.split('?')[0];
    document.querySelectorAll('.ts a[data-sec], .qa-jump[data-sec]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var src = a.dataset.video ? base.replace(/[^/]+$/, a.dataset.video) : base;
        player.src = src + '?rel=0&autoplay=1&start=' + a.dataset.sec;
        player.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  document.querySelectorAll('.check input[data-key]').forEach(function (box) {
    var key = 'nk-check-' + box.dataset.key;
    try { box.checked = localStorage.getItem(key) === '1'; } catch (e) {}
    box.addEventListener('change', function () {
      try { localStorage.setItem(key, box.checked ? '1' : '0'); } catch (e) {}
    });
  });

})();

// 依頼文のコピー
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const el = document.getElementById(b.dataset.copy);
  const label = b.textContent;
  try { await navigator.clipboard.writeText(el.textContent); b.textContent = 'コピーしました'; }
  catch { getSelection().selectAllChildren(el); b.textContent = '選択しました。長押しでコピーしてください'; }
  setTimeout(() => { b.textContent = label; }, 2500);
}));

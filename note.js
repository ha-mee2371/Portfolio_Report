/* =========================================================
   STUDY NOTES の記事用：「× CLOSE」ボタン
   別タブで開いたときは、そのタブを閉じる。
   閉じられないとき（検索などから直接来たとき）は、
   PORTFOLIO COZY DINER の STUDY NOTES へ移動する。
   ========================================================= */
document.addEventListener('click', function (e) {
  var link = e.target.closest('.close-link');
  if (!link) return;
  e.preventDefault();
  window.close();
  setTimeout(function () {
    if (!window.closed) location.href = link.href;
  }, 200);
});

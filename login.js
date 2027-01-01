// 로그인 화면에서 받은 값을 게임으로 넘기고 바로 지움. 어디에도 저장하거나 보내지 않음
(function () {
  var q = location.search.length > 1 ? location.search : location.hash.length > 1 ? '?' + location.hash.slice(1) : '', go = document.getElementById('go'), t = document.getElementById('t'), site = null;
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  if (!/[?&](code|id_token|error)=/.test(q) || /[#;<>"]/.test(q) || q.length > 8000) { t.textContent = '게임에서 로그인을 눌러 주세요.'; return; }
  // 이 브라우저의 사이트에서 시작한 로그인이면 사이트로, 아니면 앱으로
  try { site = JSON.parse(localStorage.getItem('sagyeLogin') || 'null'); } catch (e) {}
  var here = site && Date.now() - site.t < 9e5;
  go.href = here ? 'index.html#login=' + encodeURIComponent(q)
    : /Android/.test(navigator.userAgent) ? 'intent://login' + q + '#Intent;scheme=com.sagyeyoran.game;package=com.sagyeyoran.game;end'
    : 'index.html';
  if (!here) t.textContent = '게임이 저절로 열리지 않으면 아래 버튼을 눌러 주세요.';
  location.replace(go.href);
})();

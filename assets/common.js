/* 인테리어 계산소 — 모든 페이지 공통 스크립트 (테마 전환 등) */
(function () {
  var KEY = 'calc-theme';
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function isDark() {
    return root.getAttribute('data-theme') === 'dark';
  }

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7z"/></svg>';

  function paint() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var dark = isDark();
    btn.innerHTML = dark ? SUN : MOON;
    btn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
    btn.setAttribute('title', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  // 저장된 설정이 없으면 시스템 설정을 따르고, 바뀌면 따라간다.
  if (!stored()) {
    root.setAttribute('data-auto', '1');
    root.setAttribute('data-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  document.addEventListener('DOMContentLoaded', function () {
    paint();
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        root.removeAttribute('data-auto');
        try { localStorage.setItem(KEY, next); } catch (e) {}
        paint();
      });
    }
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    // 헤더 그룹 메뉴: 하나를 열면 다른 것은 닫고, 바깥을 누르거나 ESC를 누르면 닫는다.
    var groups = Array.prototype.slice.call(document.querySelectorAll('.nav-group'));
    function closeAll(except) {
      groups.forEach(function (g) { if (g !== except) g.removeAttribute('open'); });
    }
    groups.forEach(function (g) {
      g.addEventListener('toggle', function () { if (g.open) closeAll(g); });
    });
    document.addEventListener('click', function (e) {
      groups.forEach(function (g) {
        if (g.open && !g.contains(e.target)) g.removeAttribute('open');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') closeAll(null);
    });
    // 메뉴 안의 링크로 이동한 뒤 브라우저 뒤로가기로 돌아왔을 때 열린 채 남지 않게 한다.
    window.addEventListener('pageshow', function () { closeAll(null); });
  });

  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var onChange = function (e) {
    if (root.getAttribute('data-auto') === '1') {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      paint();
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();

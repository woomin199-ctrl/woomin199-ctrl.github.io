/* 집계산기 — 공통 스크립트: 테마, 모바일 메뉴, 금액 서식 */
(function () {
  var KEY = 'zip-theme';
  var root = document.documentElement;
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7z"/></svg>';

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function isDark() { return root.getAttribute('data-theme') === 'dark'; }
  function paint() {
    var btn = document.getElementById('themeToggle');
    if (btn) {
      var dark = isDark();
      btn.innerHTML = dark ? SUN : MOON;
      btn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
      btn.setAttribute('title', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
  }
  if (!stored()) {
    root.setAttribute('data-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-auto', '1');
  }

  document.addEventListener('DOMContentLoaded', function () {
    paint();
    var t = document.getElementById('themeToggle');
    if (t) t.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      root.removeAttribute('data-auto');
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paint();
    });

    var nt = document.getElementById('navToggle'), nav = document.getElementById('nav');
    if (nt && nav) nt.addEventListener('click', function () {
      var open = nav.getAttribute('data-open') === '1';
      nav.setAttribute('data-open', open ? '0' : '1');
      nt.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      if (root.getAttribute('data-auto') === '1') { root.setAttribute('data-theme', e.matches ? 'dark' : 'light'); paint(); }
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  });
})();

/* 금액·숫자 서식 유틸 (각 계산기에서 공용) */
function zipNum(v) {
  if (!isFinite(v)) return '0';
  return Math.round(v).toLocaleString('ko-KR');
}
function zipWon(v) { return zipNum(v) + '원'; }
function zipEok(v) {
  var won = Math.round(v);
  var eok = Math.floor(won / 100000000);
  var man = Math.round((won % 100000000) / 10000);
  if (eok > 0 && man >= 10000) { eok += 1; man -= 10000; }
  if (eok > 0 && man > 0) return eok + '억 ' + zipNum(man) + '만 원';
  if (eok > 0) return eok + '억 원';
  return zipNum(won / 10000) + '만 원';
}
function zipPct(v, digits) {
  var d = digits == null ? 2 : digits;
  return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d) + '%';
}
function zipInputMoney(v) {
  var n = Number(String(v).replace(/[^0-9.]/g, ''));
  return isFinite(n) ? n : 0;
}

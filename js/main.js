/* ==========================================================
   整体院 ゆうなぎ  LP の動き
   ・今日の受付時間を表示し、受付時間の表で今日の列に色を付ける
   ・スクロールで要素をふわっと表示
   ・ヘッダーの背景 / スマホ固定ボタンの表示切り替え
   （よくある質問の開閉は HTML の details 要素だけで動きます）
   ========================================================== */
(function () {
  'use strict';

  // JS が動いていることを CSS に伝える
  document.documentElement.classList.remove('no-js');

  /* ---------- 今日の受付時間 ---------- */
  // 曜日ごとの受付時間（0 = 日曜）。null は定休日
  var hours = {
    0: { open: '10:00', close: '18:00', last: '17:00' },
    1: { open: '12:00', close: '21:00', last: '20:00' },
    2: { open: '12:00', close: '21:00', last: '20:00' },
    3: null,
    4: { open: '12:00', close: '21:00', last: '20:00' },
    5: { open: '12:00', close: '21:00', last: '20:00' },
    6: { open: '10:00', close: '18:00', last: '17:00' }
  };
  var dayNames = ['日', '月', '火', '水', '木', '金', '土'];
  var today = new Date().getDay();
  var todayLabel = document.querySelector('[data-today]');

  if (todayLabel) {
    var h = hours[today];
    if (h) {
      todayLabel.textContent = '今日（' + dayNames[today] + '）は ' + h.open + '〜' + h.close + '／最終受付 ' + h.last;
    } else {
      todayLabel.textContent = '今日（' + dayNames[today] + '）は定休日です。ネット予約は受け付けています';
      todayLabel.classList.add('is-closed');
    }
    todayLabel.hidden = false;
  }

  document.querySelectorAll('.schedule__table [data-day="' + today + '"]').forEach(function (cell) {
    cell.classList.add('is-today');
  });

  /* ---------- スクロールでふわっと表示 ---------- */
  var fadeItems = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    fadeItems.forEach(function (item) {
      fadeObserver.observe(item);
    });
  } else {
    fadeItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ---------- ヘッダーの背景・スマホ固定ボタン ---------- */
  var header = document.querySelector('.header');
  var fixedCta = document.querySelector('.fixed-cta');
  var hero = document.querySelector('.hero');
  var reserve = document.getElementById('reserve');
  var ticking = false;

  function updateOnScroll() {
    var scrollY = window.pageYOffset;
    var heroBottom = hero.offsetTop + hero.offsetHeight;

    // 紺のファーストビューを抜けたら、ヘッダーを砂色に切り替える
    header.classList.toggle('is-scrolled', scrollY > heroBottom - header.offsetHeight);

    // ファーストビューを過ぎたら表示、予約セクションが見えている間は隠す
    var reserveRect = reserve.getBoundingClientRect();
    var reserveVisible = reserveRect.top < window.innerHeight && reserveRect.bottom > 0;
    fixedCta.classList.toggle('is-show', scrollY > heroBottom - window.innerHeight * 0.5 && !reserveVisible);

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  updateOnScroll();
})();

/* 本站自己的一点点交互，替换主题里依赖 jQuery + Slideout CDN 的那部分
 * （国内访问不了那些 CDN，导致手机端汉堡菜单点了没反应）
 *
 * 1. 移动端抽屉菜单
 * 2. 回到顶部按钮
 * 3. 代码块「复制」按钮
 */
(function () {
  'use strict';

  /* ---------- 1. 移动端抽屉菜单 ---------- */
  var navbar = document.getElementById('mobile-navbar');
  var icon = document.querySelector('.mobile-navbar-icon');
  var panel = document.getElementById('mobile-panel');
  var menu = document.getElementById('mobile-menu');
  var PADDING = 180;
  var opened = false;

  function setMenu(state) {
    opened = state;
    var root = document.documentElement;
    if (state) {
      root.classList.add('slideout-open');
    } else {
      root.classList.remove('slideout-open');
    }
    if (navbar) {
      navbar.classList.toggle('fixed-open', state);
    }
    if (panel) {
      panel.style.transform = state
        ? 'translate3d(' + PADDING + 'px, 0, 0)'
        : 'translate3d(0, 0, 0)';
    }
    if (icon) {
      icon.classList.toggle('icon-click', state);
      icon.classList.toggle('icon-out', !state);
    }
  }

  if (icon && panel && menu) {
    // 自己给面板最少的定位，不套主题的 .slideout-panel（那会强制白底，盖掉樱花背景）
    panel.style.position = 'relative';
    panel.style.zIndex = '1';
    panel.style.transition = 'transform 300ms ease';

    icon.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setMenu(!opened);
    });

    // 点内容区收起
    panel.addEventListener('click', function () {
      if (opened) setMenu(false);
    });

    // Esc 收起
    document.addEventListener('keydown', function (e) {
      if (opened && (e.key === 'Escape' || e.key === 'Esc')) setMenu(false);
    });

    // 菜单里点了链接就收起
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    // 转屏幕时复位，避免横屏后还歪着
    window.addEventListener('resize', function () {
      if (opened && window.innerWidth > 768) setMenu(false);
    });
  }

  /* ---------- 2. 回到顶部 ---------- */
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    var syncBackToTop = function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 100);
    };
    window.addEventListener('scroll', syncBackToTop, { passive: true });
    syncBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 3. 代码块复制 ---------- */
  document.querySelectorAll('div.highlight').forEach(function (block) {
    var code = block.querySelector('td.lntd:last-child pre code') ||
               block.querySelector('pre code');
    if (!code) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.textContent = '复制';

    var resetTimer = null;
    button.addEventListener('click', function () {
      var text = (code.innerText || code.textContent || '').replace(/\n+$/, '');
      var done = function () {
        button.textContent = '已复制';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { button.textContent = '复制'; }, 1200);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        done();
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });

    block.appendChild(button);
  });
})();

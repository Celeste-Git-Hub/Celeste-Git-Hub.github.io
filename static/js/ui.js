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
  var icon = document.querySelector('.mobile-navbar-icon');
  var menu = document.getElementById('mobile-menu');
  var opened = false;

  // 兜底：清掉旧版本可能残留在页面上的位移，避免标题被顶出屏幕
  var stalePanel = document.getElementById('mobile-panel');
  if (stalePanel) {
    stalePanel.style.transform = '';
    stalePanel.style.transition = '';
  }
  var staleNavbar = document.getElementById('mobile-navbar');
  if (staleNavbar) {
    staleNavbar.classList.remove('fixed-open');
  }

  function setMenu(state) {
    opened = state;
    document.documentElement.classList.toggle('slideout-open', state);
    if (icon) {
      icon.classList.toggle('icon-click', state);
      icon.classList.toggle('icon-out', !state);
    }
  }

  if (icon && menu) {
    // 全屏菜单，右上角放一个关闭按钮
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mobile-menu-close';
    closeBtn.setAttribute('aria-label', '关闭菜单');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', function () { setMenu(false); });
    menu.appendChild(closeBtn);

    icon.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setMenu(!opened);
    });

    // 菜单里点了链接就收起
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    // Esc 收起
    document.addEventListener('keydown', function (e) {
      if (opened && (e.key === 'Escape' || e.key === 'Esc')) setMenu(false);
    });

    // 横屏时复位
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

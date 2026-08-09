/**
 * 传统 H5：动态弹窗点击 .ymq_modal__close 时暂停 YouTube 视频
 * 直接 <script src="..."> 引入即可，无需构建、无依赖
 */
(function () {
  function closest(el, selector) {
    if (!el) return null;
    if (el.closest) return el.closest(selector);
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(selector) : el.msMatchesSelector && el.msMatchesSelector(selector)) {
        return el;
      }
      el = el.parentElement || el.parentNode;
    }
    return null;
  }

  function pauseYoutube(iframe) {
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
        '*'
      );
    } catch (e) {}
  }

  document.addEventListener(
    'click',
    function (e) {
      var target = e.target || e.srcElement;
      var closeBtn = closest(target, '.ymq_modal__close');
      if (!closeBtn) return;

      var modal = closest(closeBtn, '.ymqmodal-slide') || closest(closeBtn, '.ymq_modal__container');
      if (!modal) return;

      var iframes = modal.querySelectorAll('#video-wrap iframe, .ymq_modal__content iframe');
      for (var i = 0; i < iframes.length; i++) {
        pauseYoutube(iframes[i]);
      }
    },
    true
  );
})();

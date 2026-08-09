/**
 * 动态生成的 YMQ 弹窗：点击 .ymq_modal__close 关闭时暂停其中的 YouTube 视频。
 * 事件委托，无需在插入 DOM 后重新绑定。
 */
(function () {
  'use strict';

  function pauseYoutubeIframe(iframe) {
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
      var closeBtn = e.target.closest && e.target.closest('.ymq_modal__close');
      if (!closeBtn) return;

      var modal = closeBtn.closest('.ymqmodal-slide') || closeBtn.closest('.ymq_modal__container');
      if (!modal) return;

      var iframes = modal.querySelectorAll(
        '#video-wrap iframe, .ymq_modal__content iframe, iframe[src*="youtube"]'
      );
      for (var i = 0; i < iframes.length; i++) {
        pauseYoutubeIframe(iframes[i]);
      }
    },
    true
  );
})();

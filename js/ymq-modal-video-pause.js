/**
 * 动态生成的 YMQ 弹窗关闭时暂停其中的视频（YouTube / HTML5）。
 * 使用事件委托，无需在每次插入 DOM 后重新绑定。
 */
(function (global) {
  'use strict';

  var CLOSE_SELECTOR = '.ymq_modal__close, [data-ymqmodal-close]';
  var MODAL_SELECTOR = '.ymqmodal-slide, .ymq_modal__container';
  var VIDEO_WRAP_SELECTOR = '#video-wrap, .ymq_modal__content';
  var bound = false;

  function closest(el, selector) {
    if (!el || el.nodeType !== 1) return null;
    if (typeof el.closest === 'function') return el.closest(selector);
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(selector)) return el;
      el = el.parentElement;
    }
    return null;
  }

  function findModalRoot(fromEl) {
    return (
      closest(fromEl, '.ymqmodal-slide') ||
      closest(fromEl, '.ymq_modal__overlay') ||
      closest(fromEl, '.ymq_modal__container')
    );
  }

  function pauseYoutubeIframe(iframe) {
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({
          event: 'command',
          func: 'pauseVideo',
          args: [],
        }),
        '*'
      );
    } catch (e) {
      // cross-origin / 未就绪时忽略
    }
  }

  function pauseHtml5Video(video) {
    if (!video) return;
    try {
      video.pause();
    } catch (e) {
      // ignore
    }
  }

  /**
   * 暂停指定弹窗内的所有视频；未传 root 时处理页面上已打开的弹窗。
   */
  function pauseVideosInModal(root) {
    var scopes = [];

    if (root) {
      scopes.push(root);
    } else {
      var openModals = document.querySelectorAll(
        '.ymqmodal-slide.ymq-modal-open, .ymqmodal-slide[aria-hidden="false"]'
      );
      if (openModals.length) {
        for (var i = 0; i < openModals.length; i++) scopes.push(openModals[i]);
      } else {
        scopes.push(document);
      }
    }

    for (var s = 0; s < scopes.length; s++) {
      var scope = scopes[s];
      var iframes = scope.querySelectorAll(
        VIDEO_WRAP_SELECTOR + ' iframe, .ymq_modal__content iframe, iframe[src*="youtube.com"], iframe[src*="youtu.be"]'
      );
      for (var f = 0; f < iframes.length; f++) {
        pauseYoutubeIframe(iframes[f]);
      }

      var videos = scope.querySelectorAll('video');
      for (var v = 0; v < videos.length; v++) {
        pauseHtml5Video(videos[v]);
      }
    }
  }

  function isCloseTrigger(target) {
    if (!target || target.nodeType !== 1) return false;

    // 关闭按钮：点击按钮或其子节点均视为关闭
    if (closest(target, '.ymq_modal__close')) return true;

    // 遮罩：仅点击遮罩自身（空白处）才关闭，避免点到容器内容时误触发
    if (
      target.hasAttribute &&
      target.hasAttribute('data-ymqmodal-close') &&
      target.classList &&
      target.classList.contains('ymq_modal__overlay')
    ) {
      return true;
    }

    // 其它带 data-ymqmodal-close 的控件（非遮罩）
    if (
      target.hasAttribute &&
      target.hasAttribute('data-ymqmodal-close') &&
      !(target.classList && target.classList.contains('ymq_modal__overlay'))
    ) {
      return true;
    }

    return false;
  }

  function onDocumentClick(event) {
    var target = event.target;
    if (!isCloseTrigger(target)) return;

    var modalRoot = findModalRoot(target);
    // 关闭瞬间仍可访问弹窗内 iframe，先暂停再让原有关闭逻辑继续
    pauseVideosInModal(modalRoot);
  }

  /**
   * 监听弹窗 class / aria-hidden 变化，覆盖非点击关闭（Esc 等）
   */
  function observeModalClose() {
    if (typeof MutationObserver === 'undefined') return;

    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var mutation = mutations[i];
        if (mutation.type !== 'attributes') continue;
        var el = mutation.target;
        if (!el || !el.classList) continue;
        if (!el.classList.contains('ymqmodal-slide') && !closest(el, MODAL_SELECTOR)) {
          continue;
        }

        var closedByClass =
          mutation.attributeName === 'class' &&
          !el.classList.contains('ymq-modal-open');
        var closedByAria =
          mutation.attributeName === 'aria-hidden' &&
          el.getAttribute('aria-hidden') === 'true';

        if (closedByClass || closedByAria) {
          pauseVideosInModal(el);
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'aria-hidden'],
      subtree: true,
    });

    return observer;
  }

  function bind() {
    if (bound || typeof document === 'undefined') return;
    bound = true;
    document.addEventListener('click', onDocumentClick, true);
    observeModalClose();
  }

  function unbind() {
    if (!bound) return;
    document.removeEventListener('click', onDocumentClick, true);
    bound = false;
  }

  var api = {
    bind: bind,
    unbind: unbind,
    pauseVideosInModal: pauseVideosInModal,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.YmqModalVideoPause = api;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bind);
    } else {
      bind();
    }
  }
})(typeof window !== 'undefined' ? window : this);

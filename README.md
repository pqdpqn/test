# YMQ Modal 关闭时暂停视频（传统 H5）

纯原生 JS，无依赖、无构建。监听动态生成的 `.ymq_modal__close` 点击，关闭时暂停弹窗内 YouTube 视频。

## 用法

引入样式（视频占满 modal 宽，高度 16:9 自适应）与脚本：

```html
<link rel="stylesheet" href="css/ymq-modal-video.css" />
<script src="js/ymq-modal-video-pause.js"></script>
```

### 视频铺满样式

```css
.ymq_modal__content { padding: 0; }

#video-wrap {
  position: relative;
  width: 100%;
  height: 0;
  padding-top: 56.25%; /* 16:9 */
  overflow: hidden;
}

#video-wrap iframe {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
```

或直接内联：

```html
<script>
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

  document.addEventListener('click', function (e) {
    var closeBtn = closest(e.target || e.srcElement, '.ymq_modal__close');
    if (!closeBtn) return;
    var modal = closest(closeBtn, '.ymqmodal-slide') || closest(closeBtn, '.ymq_modal__container');
    if (!modal) return;
    var iframes = modal.querySelectorAll('#video-wrap iframe, .ymq_modal__content iframe');
    for (var i = 0; i < iframes.length; i++) pauseYoutube(iframes[i]);
  }, true);
})();
</script>
```

动态插入弹窗后**不用**再绑定。

## 要求

- iframe 带 `enablejsapi=1`，例如：
  `https://www.youtube.com/embed/VIDEO_ID?enablejsapi=1`
- 关闭按钮 class：`.ymq_modal__close`

## Demo

浏览器直接打开 `demo/index.html`。

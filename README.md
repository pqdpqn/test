# YMQ Modal 关闭时暂停视频

监听动态生成的 `.ymq_modal__close`（及 `[data-ymqmodal-close]`）点击，在弹窗关闭时暂停其中的 YouTube 视频。

## 用法

在页面中引入：

```html
<script src="js/ymq-modal-video-pause.js"></script>
```

脚本通过**事件委托**自动绑定，动态插入弹窗后无需再手动绑定。

## 要求

- YouTube iframe 需带 `enablejsapi=1`，例如：
  `https://www.youtube.com/embed/VIDEO_ID?enablejsapi=1`
- 关闭按钮使用 `.ymq_modal__close` 或 `data-ymqmodal-close`

## Demo

打开 `demo/index.html` 查看效果。

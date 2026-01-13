# Shopify Polaris Web Components（`<s-*>`）接入示例（从 Bootstrap 迁移）

你提到的 **`shopify polaris-web-components`**，在 Shopify 生态里通常指的是 **Checkout / Customer Account 等 UI Extensions 运行时提供的 Polaris Web Components**（以 `<s-stack>`, `<s-button>`, `<s-text-field>` 等自定义元素形式出现）。

它和 “Admin Embedded App 里用的 Polaris” 不是同一套东西：

- **Admin Embedded App（后台嵌入应用页面）**：主流是 `@shopify/polaris`（React 组件库），不是 `<s-*>` web components。
- **UI Extensions（结账页、订单状态页、客户账户等扩展）**：使用 `@shopify/ui-extensions` 提供的 **Polaris Web Components（`<s-*>`）**。

本仓库给你一个最小可用的 **Polaris Web Components（`<s-*>`）示例扩展**，路径在：

- `extensions/polaris-web-components-demo`

## 你能直接怎么用

### 前置条件

- 你需要有一个 **Shopify App 工程**（通常由 Shopify CLI 创建），并且有 `extensions/` 目录。
- 你要开发的是 **Checkout UI extension**（或其他 UI extension）。普通网页里无法直接渲染 `<s-*>`，因为它们依赖 Shopify 的 extension runtime。

### 把本示例接到你的现有项目里

1. 把本仓库的 `extensions/polaris-web-components-demo` 整个目录复制到你现有 Shopify app 的 `extensions/` 下。
2. 在你的 Shopify app 根目录执行依赖安装（示例用 npm）：

```bash
npm install
```

3. 用 Shopify CLI 启动开发（在你的 Shopify app 根目录执行）：

```bash
shopify app dev
```

4. 在 Shopify 后台把扩展加到 checkout（或对应的扩展投放位置），你会看到本示例渲染的 `<s-*>` 表单。

## 从 Bootstrap 迁移到 Polaris Web Components 的思路

Bootstrap 的典型写法：

- 通过 `class="row col form-control btn btn-primary"` 这类 class 组合完成布局与样式

在 Polaris Web Components（UI extension）里：

- 用 `<s-stack>` / `<s-inline-stack>` 做布局（替代 `row/col/gap`）
- 用 `<s-text-field>` / `<s-text-area>` 做输入（替代 `form-control`）
- 用 `<s-button>` 做按钮（替代 `btn btn-primary`）
- 用 `<s-banner>` 展示提示（替代 `alert alert-info`）

你需要做的不是“把 Bootstrap 的 class 贴到 `<s-*>` 上”，而是把页面结构改成 **由 `<s-*>` 组件表达意图**。

## 常见坑（很重要）

- `<s-*>` **不是** 通用 Web Components 库，不能拿来直接替换你 Admin app 的 Bootstrap 页面。
- 如果你要改的是 Admin app UI：请用 `@shopify/polaris`（React）或基于它的框架模板来迁移。
- 如果你要改的是 Checkout/Customer Account/Thank you 等扩展 UI：才是用本仓库这种 `<s-*>` 方式。


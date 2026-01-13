## 这个示例是什么

这是一个 **Checkout UI extension** 示例，展示如何用 Shopify 的 **Polaris Web Components**（也就是 `<s-*>` 自定义元素）替代 Bootstrap 里常见的表单/布局写法。

它依赖 `@shopify/ui-extensions` 提供的运行时环境，所以：

- 只能在 Shopify UI Extensions 场景（例如 checkout）里运行
- 不能直接丢进你的 Admin app（传统 Bootstrap 页面）里当成普通 Web Components 使用

## 目录结构

- `shopify.extension.toml`：扩展配置（包含 target）
- `src/Checkout.jsx`：扩展入口与 UI
- `locales/en.default.json`：文案

## Bootstrap → `<s-*>` 迁移对照（常用）

- **布局**
  - `row/col/g-*/gap-*` → `<s-stack>` / `<s-inline-stack>`
- **表单**
  - `form-control` → `<s-text-field>` / `<s-text-area>`
  - `form-check` → `<s-checkbox>`
- **按钮**
  - `btn btn-primary` → `<s-button variant="primary">`
- **提示**
  - `alert alert-info` → `<s-banner tone="info">`


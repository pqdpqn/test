import '@shopify/ui-extensions';

// 让 TS 知道全局 `shopify` 的类型来自当前 extension target API。
// 这个声明文件不会影响运行时，只用于编辑器/类型检查体验。
//
// @ts-ignore
declare module './src/Checkout.jsx' {
  const shopify: import('@shopify/ui-extensions/purchase.checkout.block.render').Api;
  const globalThis: { shopify: typeof shopify };
}


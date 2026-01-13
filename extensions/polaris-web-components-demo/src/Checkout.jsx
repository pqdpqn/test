import '@shopify/ui-extensions/preact';
import {useMetafield} from '@shopify/ui-extensions/checkout/preact';
import {render} from 'preact';
import {useMemo, useState} from 'preact/hooks';

// 1) 导出 extension 入口（Shopify 会加载该模块并执行默认导出）
export default function entry() {
  render(<Extension />, document.body);
}

function Extension() {
  const {
    applyMetafieldChange,
    i18n: {translate},
  } = shopify;

  // 2) 定义一个你自己的 metafield（生产环境请替换成你 app 的真实 namespace）
  const metafieldNamespace = 'demo';
  const metafieldKey = 'notes';

  // 3) 读取 checkout metafield 的当前值
  const notesMetafield = useMetafield({
    namespace: metafieldNamespace,
    key: metafieldKey,
  });

  const initialNotes = useMemo(() => notesMetafield?.value ?? '', [notesMetafield?.value]);
  const [enabled, setEnabled] = useState(Boolean(initialNotes));
  const [notes, setNotes] = useState(initialNotes);

  return (
    <s-stack gap="base">
      <s-text variant="headingLg">{translate('title')}</s-text>
      <s-text tone="subdued">{translate('subtitle')}</s-text>

      <s-divider />

      <s-checkbox checked={enabled} onChange={() => setEnabled((v) => !v)} label={translate('toggleLabel')} />

      {enabled ? (
        <s-stack gap="base">
          <s-text-area
            label={translate('notesLabel')}
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            onBlur={() => {
              applyMetafieldChange({
                type: 'updateMetafield',
                namespace: metafieldNamespace,
                key: metafieldKey,
                valueType: 'string',
                value: notes,
              });
            }}
          />
          <s-text tone="subdued">{translate('notesHelp')}</s-text>
        </s-stack>
      ) : null}

      <s-banner tone="info">
        <s-text>
          提示：这些 <s-code>&lt;s-*&gt;</s-code> 组件只在 Shopify UI Extensions 运行时可用，不是普通网页可直接使用的通用 Web
          Components。
        </s-text>
      </s-banner>
    </s-stack>
  );
}


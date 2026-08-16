/**
 * 英寸选项 → 英尺计价 / 重量（半磅对齐）逻辑
 *
 * 背景：计算与写入以 g 为单位，店铺运费按 lb 区间匹配
 *（如 0–19.999、20–20.999、30–30.999）。g↔lb 浮点换算
 * 可能得到 19.9997 这类落在区间缝隙的值，导致无可用运输规则。
 */

// Shopify 常用换算：1 lb = 453.59237 g（比 453.592 更接近系统回算）
const GRAMS_PER_LB = 453.59237;

/**
 * 将克重调整到最近的 0.5 lb，并返回「结账回算 lb 时安全」的克重。
 * 【修改】避免直接 `lb * 453.592` 后因浮点回算略小于目标半磅（如 19.9997）。
 */
function adjustWeightToClosestHalfPound(weightInGrams) {
    const weightInPounds = weightInGrams / GRAMS_PER_LB;
    // 四舍五入到最近半磅（0.5 lb）
    const adjustedWeightInPounds = Math.round(weightInPounds * 2) / 2;

    // 【修改】按目标半磅转克后向上取整到整数克，保证 g→lb 回算 >= 目标半磅，
    // 从而落在运费区间下沿（如 20）之上，而不是 19.9997 这类缝隙值
    let adjustedGrams = Math.ceil(adjustedWeightInPounds * GRAMS_PER_LB);

    // 【修改】二次兜底：若回算 lb 仍因浮点略低于目标半磅，再加 1 克
    if (adjustedGrams / GRAMS_PER_LB < adjustedWeightInPounds) {
        adjustedGrams += 1;
    }

    return adjustedGrams;
}

setTimeout(() => {
    document.querySelectorAll('.ymq_inches input').forEach(input => {
        input.dataset.single_price = input.getAttribute('ymq-option-price') || 0;
        input.setAttribute('ymq-option-price', 0);

        const box = input.closest('.ymq-options-box');

        if (box && !box.querySelector('.ymq_yincun_show')) {
            box.insertAdjacentHTML('beforeend', `<div class="ymq_yincun_show"></div>`);
        }

        const showEl = box?.querySelector('.ymq_yincun_show');

        input.addEventListener('input', function () {
            const value = Number(input.value || 0);

            const ymq_yincun = Math.ceil(value / 12);
            const singlePrice = Number(input.dataset.single_price || 0);
            let ymq_price = singlePrice * ymq_yincun;

            const baseWeight = ymq_option.product.variants[0].weight;
            let ymq_weight = (ymq_yincun - 1) * baseWeight;

            if (ymq_weight > 0) {
                ymq_weight = adjustWeightToClosestHalfPound(ymq_weight);
                // 【修改】不再使用 toFixed(2)：向下截断小数克会导致回算 lb 略小于目标半磅
                // （例如 20lb 对应克重被截成更小值后回算成 19.9997，落在运费区间缝隙）
                // 直接写入整数克（adjustWeightToClosestHalfPound 已保证安全）
                input.setAttribute('ymq-option-weight', String(ymq_weight));
            } else {
                input.setAttribute('ymq-option-weight', 0);
            }
            let p_price = 0;
            try {
                p_price = Number(document.querySelector(`ymq-option`)._getBlockConfig().variant.price) / 100;
            } catch (error) {

            }
            console.log(p_price, 1111)
            input.setAttribute('ymq-option-price', (ymq_price - p_price).toFixed(2));

            if (showEl) {
                showEl.textContent = ymq_yincun > 0 ? `${ymq_yincun} feet` : '';
            }
        });

        // 初始化触发
        input.dispatchEvent(new Event('input'));
    });
}, 100);

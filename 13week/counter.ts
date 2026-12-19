// ============================================
// カウンターアプリ（TypeScript版）
// 生徒向けスケルトン
// ============================================

// 課題: 以下のTODOを埋めてカウンターアプリを完成させてください

// ============================================
// 1. 状態の型定義
// ============================================

// TODO: CounterState interface を定義してください
// プロパティ: count (number), min (number), max (number)
// interface CounterState {
// }

// TODO: 状態を初期化してください
// const state: CounterState = {
//     count: 0,
//     min: -10,
//     max: 100
// };

// 仮の状態（型定義ができたら上のコードに置き換える）
let count = 0;
const min = -10;
const max = 100;

// ============================================
// 2. DOM要素の取得
// ============================================

// TODO: 型アサーション (as) を使って適切な型を指定してください
const countDisplay = document.getElementById("count");  // as HTMLElement
const incrementBtn = document.getElementById("incrementBtn");  // as HTMLButtonElement
const decrementBtn = document.getElementById("decrementBtn");  // as HTMLButtonElement
const resetBtn = document.getElementById("resetBtn");  // as HTMLButtonElement

// ============================================
// 3. 表示更新関数
// ============================================

// TODO: 戻り値の型を追加し、機能を実装してください
function updateDisplay() {
    // カウントを表示に反映
    if (countDisplay) {
        countDisplay.innerText = String(count);

        // TODO: 色の変更
        // - 正の数: 青 (blue)
        // - 負の数: 赤 (red)
        // - ゼロ: 黒 (black)
    }
}

// ============================================
// 4. カウント操作関数
// ============================================

// TODO: 型を追加し、最大値チェックを実装してください
function increment() {
    // count が max より小さい場合のみ増やす
    count++;
    updateDisplay();
}

// TODO: 型を追加し、最小値チェックを実装してください
function decrement() {
    // count が min より大きい場合のみ減らす
    count--;
    updateDisplay();
}

// TODO: 型を追加してください
function reset() {
    count = 0;
    updateDisplay();
}

// ============================================
// 5. イベントリスナーの登録
// ============================================

// TODO: nullチェックを追加してください
if (incrementBtn) {
    incrementBtn.addEventListener("click", increment);
}

if (decrementBtn) {
    decrementBtn.addEventListener("click", decrement);
}

if (resetBtn) {
    resetBtn.addEventListener("click", reset);
}

// 初期表示
updateDisplay();

console.log("カウンターアプリが起動しました");

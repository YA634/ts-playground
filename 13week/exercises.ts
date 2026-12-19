// ============================================
// 第13週：ジェネリクス・より実践的な型
// 演習ファイル（生徒向け）
// ============================================
{
// ============================================
// 課題1：ジェネリクス関数の基本
// ============================================

// 1-1. 配列の最初の要素を返す関数
// ヒント: function first<T>(arr: T[]): T | undefined
// ここにコードを書いてください
function first<T>(arr: T[]): T|undefined {
    return arr[0];
}

// 1-2. 配列の最後の要素を返す関数
// ここにコードを書いてください
function last<T>(arr: T[]): T|undefined {
    return arr[arr.length - 1];
}

// 1-3. 配列が空かどうかを判定する関数
// ここにコードを書いてください
function isEmpty<T>(arr: T[]): boolean {
    return arr.length === 0;
}

// テスト
console.log("=== ジェネリクス関数 ===");
const numbers = [10, 20, 30, 40, 50];
const names = ["太郎", "花子", "次郎"];

console.log("first(numbers):", first(numbers));
console.log("first(names):", first(names));
console.log("last(numbers):", last(numbers));
console.log("isEmpty([]):", isEmpty([]));
console.log("isEmpty(numbers):", isEmpty(numbers));

// ============================================
// 課題2：条件検索関数
// ============================================

// 2-1. 条件に合う最初の要素を返す関数
// ヒント: function find<T>(arr: T[], predicate: (item: T) => boolean): T | undefined
// ここにコードを書いてください
function find<T>(arr: T[], predicate: (item: T) => boolean): T | undefined{
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

// テスト
console.log("\n=== 条件検索 ===");
console.log("25より大きい最初の数:", find(numbers, (n) => n > 25));
console.log("'花'を含む名前:", find(names, (name) => name.includes("花")));

// ============================================
// 課題3：ジェネリック interface
// ============================================

// 3-1. Box interface を定義
// ヒント: interface Box<T> { value: T; }
// ここにコードを書いてください
interface Box<T> {
    value:T
}

// 3-2. 使用例
const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hello" };

console.log("\n=== Box interface ===");
console.log("numberBox:", numberBox);
console.log("stringBox:", stringBox);

// ============================================
// 課題4：APIレスポンスの型
// ============================================

// 4-1. ApiResponse 型を定義
// 成功時: { success: true; data: T }
// 失敗時: { success: false; error: string }
// ここにコードを書いてください
type ApiResponse<T> = {
    success:boolean;
    data?:T;
    error?:string;
}


// 4-2. User interface
interface User {
    id: number;
    name: string;
    age: number;
}

// 4-3. レスポンスを処理する関数
// ここにコードを書いてください
function handleResponse<T>(response: ApiResponse<T>): void {
    if (response.success) {
        // success が true なら data を表示
        console.log(response.data)
    } else {
        // success が false なら error を表示
        console.log(response.error)
    }
}

// テスト
console.log("\n=== APIレスポンス ===");
const successResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "太郎", age: 20 }
};
const errorResponse: ApiResponse<User> = {
    success: false,
    error: "ユーザーが見つかりません"
};
handleResponse(successResponse);
handleResponse(errorResponse);

// ============================================
// 課題5：カウンターアプリ（DOM操作）
// ============================================
{
    // 注意: この部分はHTMLファイルと一緒に使います
    // HTMLファイル (index.html) を別途作成してください

    // 5-1. CounterState interface を定義
    // ここにコードを書いてください
    interface CounterState {
        count: number;
        min: number;
        max: number;
    }

    // 5-2. 状態の初期化
    const state: CounterState = {
        count: 0,
        min: -10,
        max: 100
    };

    // 5-3. DOM要素の取得（型アサーションを使う）
    const countDisplay = document.getElementById("count") as HTMLElement;
    const incrementBtn = document.getElementById("incrementBtn") as HTMLButtonElement;
    const decrementBtn = document.getElementById("decrementBtn") as HTMLButtonElement;
    const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;

    // 5-4. 表示更新関数
    // ここにコードを書いてください
    function updateDisplay(): void {
        // カウントを表示
        countDisplay.innerHTML
        // 正なら青、負なら赤、ゼロなら黒
    }

    // 5-5. 各ボタンのイベントリスナー
    // ここにコードを書いてください
    // incrementBtn.addEventListener("click", () => { ... });
    // decrementBtn.addEventListener("click", () => { ... });
    // resetBtn.addEventListener("click", () => { ... });
}
// ============================================
// 課題6：localStorage ラッパー関数
// ============================================

// 6-1. データを保存する関数
// ヒント: JSON.stringify で文字列に変換
// ここにコードを書いてください
function save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

// 6-2. データを読み込む関数
// ヒント: JSON.parse で元に戻す
// ここにコードを書いてください
function load<T>(key: string): T|null {
    const item = localStorage.getItem(key);
    if (item === null) {
        return null;
    } else {
        return JSON.parse(item);
    }
}

// テスト（ブラウザで実行する場合）
save("testCount", 42);
const loaded = load<number>("testCount");
console.log("loaded:", loaded);

// ============================================
// 課題7：複数の型パラメータ（発展）
// ============================================

// 7-1. ペアを作る関数
// ヒント: function pair<T, U>(first: T, second: U): [T, U]
// ここにコードを書いてください
function pair<T,U>(first: T, second: U): [T,U] {
    return [first, second];
}

// 7-2. 使用例
console.log("\n=== 複数の型パラメータ ===");
console.log(pair("name", 42));
console.log(pair(true, [1, 2, 3]));

// ============================================
// 課題8：myMap 関数の実装
// ============================================

// 8-1. ジェネリクスを使った myMap 関数を実装しよう
// ヒント: function myMap<T, U>(arr: T[], fn: (item: T) => U): U[]
// ここにコードを書いてください
function myMap(arr: any[], fn: (item: any) => any): any[] {
    return [];
}

// テスト
console.log("\n=== myMap 関数 ===");
const nums = [1, 2, 3, 4, 5];
// 8-2. 数値を2倍にした配列を作成しよう
// ここにコードを書いてください

// 8-3. 数値を文字列に変換した配列を作成しよう
// ここにコードを書いてください

// ============================================
// 課題9：myFilter 関数の実装
// ============================================

// 9-1. ジェネリクスを使った myFilter 関数を実装しよう
// ヒント: function myFilter<T>(arr: T[], predicate: (item: T) => boolean): T[]
// ここにコードを書いてください
function myFilter(arr: any[], predicate: (item: any) => boolean): any[] {
    return [];
}

// テスト
console.log("\n=== myFilter 関数 ===");
// 9-2. 偶数だけの配列を作成しよう
// ここにコードを書いてください

// 9-3. 20歳以上のユーザーだけを抽出しよう（User interface を使う）
// ここにコードを書いてください

// ============================================
// 課題10：配列ユーティリティの総合活用（発展）
// ============================================

// 10-1. 配列を逆順にするジェネリクス関数を実装しよう
// ヒント: function reverse<T>(arr: T[]): T[]
// ここにコードを書いてください
function reverse(arr: any[]): any[] {
    return [];
}

// テスト
console.log("\n=== 配列ユーティリティの総合活用 ===");
const words = ["apple", "banana", "cherry", "date"];

// 10-2. reverse で逆順にした配列を表示しよう
// ここにコードを書いてください

// 10-3. first と last を使って先頭・末尾の要素を表示しよう
// ここにコードを書いてください

// 10-4. find で "b" から始まる文字列を探そう
// ここにコードを書いてください

console.log("\n=== 演習完了 ===");
}
{
    // 回答
    // ============================================
// 第13週：ジェネリクス・より実践的な型
// 解答ファイル（講師向け）
// ============================================

// ============================================
// 課題1：ジェネリクス関数の基本
// ============================================

// 1-1. 配列の最初の要素を返す関数
function first<T>(arr: T[]): T | undefined {
    return arr[0];
}

// 1-2. 配列の最後の要素を返す関数
function last<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

// 1-3. 配列が空かどうかを判定する関数
function isEmpty<T>(arr: T[]): boolean {
    return arr.length === 0;
}

// テスト
console.log("=== ジェネリクス関数 ===");
const numbers = [10, 20, 30, 40, 50];
const names = ["太郎", "花子", "次郎"];

console.log("first(numbers):", first(numbers));
// 出力: first(numbers): 10
console.log("first(names):", first(names));
// 出力: first(names): 太郎
console.log("last(numbers):", last(numbers));
// 出力: last(numbers): 50
console.log("isEmpty([]):", isEmpty([]));
// 出力: isEmpty([]): true
console.log("isEmpty(numbers):", isEmpty(numbers));
// 出力: isEmpty(numbers): false

// ============================================
// 課題2：条件検索関数
// ============================================

// 2-1. 条件に合う最初の要素を返す関数
function find<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

// テスト
console.log("\n=== 条件検索 ===");
console.log("25より大きい最初の数:", find(numbers, (n) => n > 25));
// 出力: 25より大きい最初の数: 30
console.log("'花'を含む名前:", find(names, (name) => name.includes("花")));
// 出力: '花'を含む名前: 花子

// 追加の例
interface User {
    id: number;
    name: string;
    age: number;
}

const users: User[] = [
    { id: 1, name: "太郎", age: 20 },
    { id: 2, name: "花子", age: 22 },
    { id: 3, name: "次郎", age: 19 }
];

const adult = find(users, (user) => user.age >= 20);
console.log("20歳以上の最初のユーザー:", adult);
// 出力: 20歳以上の最初のユーザー: { id: 1, name: '太郎', age: 20 }

// ============================================
// 課題3：ジェネリック interface
// ============================================

// 3-1. Box interface を定義
interface Box<T> {
    value: T;
}

// 3-2. 使用例
const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hello" };
const userBox: Box<User> = { value: { id: 1, name: "太郎", age: 20 } };

console.log("\n=== Box interface ===");
console.log("numberBox:", numberBox);
// 出力: numberBox: { value: 42 }
console.log("stringBox:", stringBox);
// 出力: stringBox: { value: 'hello' }
console.log("userBox:", userBox);
// 出力: userBox: { value: { id: 1, name: '太郎', age: 20 } }

// ============================================
// 課題4：APIレスポンスの型
// ============================================

// 4-1. ApiResponse 型を定義
type ApiResponse<T> =
    | { success: true; data: T }
    | { success: false; error: string };

// 4-3. レスポンスを処理する関数
function handleResponse<T>(response: ApiResponse<T>): void {
    if (response.success) {
        console.log("成功:", response.data);
    } else {
        console.log("失敗:", response.error);
    }
}

// テスト
console.log("\n=== APIレスポンス ===");
const successResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "太郎", age: 20 }
};
const errorResponse: ApiResponse<User> = {
    success: false,
    error: "ユーザーが見つかりません"
};

handleResponse(successResponse);
// 出力: 成功: { id: 1, name: '太郎', age: 20 }
handleResponse(errorResponse);
// 出力: 失敗: ユーザーが見つかりません

// ============================================
// 課題6：localStorage ラッパー関数
// ============================================

// 6-1. データを保存する関数
function save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

// 6-2. データを読み込む関数
function load<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    if (item === null) return null;
    return JSON.parse(item) as T;
}

// テスト（ブラウザで実行する場合のみ動作）
console.log("\n=== localStorage ラッパー ===");
console.log("save/load 関数が定義されました");
// 実行例:
// save("testUser", { name: "太郎", age: 20 });
// const loaded = load<User>("testUser");
// console.log("loaded:", loaded);

// ============================================
// 課題7：複数の型パラメータ
// ============================================

// 7-1. ペアを作る関数
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

// 7-2. 使用例
console.log("\n=== 複数の型パラメータ ===");
const pair1 = pair("name", 42);
console.log("pair('name', 42):", pair1);
// 出力: pair('name', 42): [ 'name', 42 ]

const pair2 = pair(true, [1, 2, 3]);
console.log("pair(true, [1,2,3]):", pair2);
// 出力: pair(true, [1,2,3]): [ true, [ 1, 2, 3 ] ]

// 型を確認
// pair1 は [string, number] 型
// pair2 は [boolean, number[]] 型

// ============================================
// 補足：より高度なジェネリクス
// ============================================

console.log("\n=== 補足：高度なジェネリクス ===");

// map関数の実装
function myMap<T, U>(arr: T[], fn: (item: T) => U): U[] {
    const result: U[] = [];
    arr.forEach((item) => {
        result.push(fn(item));
    });
    return result;
}

const doubled = myMap(numbers, (n) => n * 2);
console.log("doubled:", doubled);
// 出力: doubled: [ 20, 40, 60, 80, 100 ]

const lengths = myMap(names, (name) => name.length);
console.log("lengths:", lengths);
// 出力: lengths: [ 2, 2, 2 ]

// filter関数の実装
function myFilter<T>(arr: T[], predicate: (item: T) => boolean): T[] {
    const result: T[] = [];
    arr.forEach((item) => {
        if (predicate(item)) {
            result.push(item);
        }
    });
    return result;
}

const evenNumbers = myFilter(numbers, (n) => n % 2 === 0);
console.log("evenNumbers:", evenNumbers);
// 出力: evenNumbers: [ 10, 20, 30, 40, 50 ]

const adults = myFilter(users, (user) => user.age >= 20);
console.log("adults:", adults);
// 出力: adults: [ { id: 1, name: '太郎', age: 20 }, { id: 2, name: '花子', age: 22 } ]

// ============================================
// 課題8：myMap 関数の実装
// ============================================

console.log("\n=== 課題8：myMap 関数 ===");

function myMap<T, U>(arr: T[], fn: (item: T) => U): U[] {
    const result: U[] = [];
    arr.forEach((item) => {
        result.push(fn(item));
    });
    return result;
}

const nums = [1, 2, 3, 4, 5];

const doubled = myMap(nums, (n) => n * 2);
console.log("doubled:", doubled);
// 出力: doubled: [ 2, 4, 6, 8, 10 ]

const asStrings = myMap(nums, (n) => n.toString());
console.log("asStrings:", asStrings);
// 出力: asStrings: [ '1', '2', '3', '4', '5' ]

// ============================================
// 課題9：myFilter 関数の実装
// ============================================

console.log("\n=== 課題9：myFilter 関数 ===");

function myFilter<T>(arr: T[], predicate: (item: T) => boolean): T[] {
    const result: T[] = [];
    arr.forEach((item) => {
        if (predicate(item)) {
            result.push(item);
        }
    });
    return result;
}

const evenNums = myFilter(nums, (n) => n % 2 === 0);
console.log("偶数:", evenNums);
// 出力: 偶数: [ 2, 4 ]

const usersForFilter: User[] = [
    { id: 1, name: "太郎", age: 20 },
    { id: 2, name: "花子", age: 22 },
    { id: 3, name: "次郎", age: 19 }
];

const adults = myFilter(usersForFilter, (user) => user.age >= 20);
console.log("20歳以上:");
adults.forEach((u) => console.log(" ", u.name));
// 出力:
// 20歳以上:
//   太郎
//   花子

// ============================================
// 課題10：配列ユーティリティの総合活用（発展）
// ============================================

console.log("\n=== 課題10：配列ユーティリティの総合活用 ===");

function reverse<T>(arr: T[]): T[] {
    const result: T[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }
    return result;
}

const words = ["apple", "banana", "cherry", "date"];

const reversed = reverse(words);
console.log("reversed:", reversed);
// 出力: reversed: [ 'date', 'cherry', 'banana', 'apple' ]

console.log("first:", first(words));
// 出力: first: apple

console.log("last:", last(words));
// 出力: last: date

const bWord = find(words, (w) => w.startsWith("b"));
console.log("b で始まる単語:", bWord);
// 出力: b で始まる単語: banana

console.log("\n=== 演習完了 ===");
}
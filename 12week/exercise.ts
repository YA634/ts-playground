// ============================================
// 第12週：ユニオン型・リテラル型・型エイリアス
// 演習ファイル（生徒向け）
// ============================================

// ============================================
// 課題1：ユニオン型の基本
// ============================================
{
// 1-1. string | number のユニオン型
// ID は文字列でも数値でもよい
// ここにコードを書いてください
type ID = string|number; // 型を修正してください

// 1-2. IDを出力する関数
// ヒント: typeof で型を判定する
// ここにコードを書いてください
function printId(id: ID): void {
    // string の場合は大文字で表示
    // number の場合は #00042 のような形式で表示
    if (typeof id==="string") {
      console.log("ID:"+id.toUpperCase)
    } else {
      console.log("ID:"+"#"+id)
      // console.log("ID:"+"#"+id.padstart(5,0))
    }
    console.log("ID:", id);
}

// テスト
console.log("=== ユニオン型の基本 ===");
printId("abc123");
printId(42);

// ============================================
// 課題2：リテラル型でステータス管理
// ============================================

// 2-1. ユーザーステータスをリテラル型で定義
// "active", "inactive", "pending" の3種類
// ここにコードを書いてください
type UserStatus = "active"|"inactive"|"pending"; // 型を修正してください

// 2-2. User interface を定義
// ヒント: id, name, age, status を持つ
// ここにコードを書いてください
interface User {
    id: number;
    name: string;
    age: number;
    status:UserStatus;
    // status を追加してください
}

// 2-3. ステータスに応じたメッセージを返す関数
// ここにコードを書いてください
function getStatusMessage(user: User): string {
  if (user.status==="active") {
    return "○○さんは有効なユーザーです";
  } else if (user.status==="inactive") {
    return "○○さんは無効化されています";
  } else {
    return "○○さんは承認待ちです";
    // active: "○○さんは有効なユーザーです"
    // inactive: "○○さんは無効化されています"
    // pending: "○○さんは承認待ちです"
  }
}

// 2-4. ステータスを更新する関数
// ここにコードを書いてください
function updateStatus(user: User, newStatus: UserStatus): User {
    // 新しいステータスを持つUserを返す
    // user.status = newStatus;
    // return user;

    return {...user,status:newStatus};
}

// テスト
console.log("\n=== リテラル型でステータス管理 ===");
const user1: User = { id: 1, name: "太郎", age: 20, status: "active" };
console.log(getStatusMessage(user1));
const user2 = updateStatus(user1, "inactive");
console.log(getStatusMessage(user2));

// ============================================
// 課題3：年齢判定関数（リテラル型の戻り値）
// ============================================

// 3-1. 年齢カテゴリをリテラル型で定義
// "成人", "未成年", "不明" の3種類
// ここにコードを書いてください
type AgeCategory = "成人"|"未成年"| "不明"; // 型を修正してください

// 3-2. 年齢判定関数
// 引数は number | null（年齢が不明な場合はnull）
// ここにコードを書いてください
function checkAge(age: number|null): AgeCategory {
  if (age===null) {
    return "不明";
  } else if (age>=20) {
    return "成人";
  } else {
    return "未成年";
  }
    // null の場合: "不明"
    // 20歳以上: "成人"
    // 20歳未満: "未成年"
    return "成人";
}

// テスト
console.log("\n=== 年齢判定 ===");
console.log("20歳:", checkAge(20));
console.log("15歳:", checkAge(15));
console.log("不明:", checkAge(null));

// ============================================
// 課題4：詳細な年齢判定（発展）
// ============================================

// 4-1. 詳細な年齢カテゴリ
// "child"(13未満), "teen"(13-19), "adult"(20-64), "senior"(65以上), "unknown"
// ここにコードを書いてください
type DetailedAgeCategory = "child"|"teen"|"adult"| "senior"|"unknown"; // 型を修正してください

// 4-2. 詳細な年齢判定関数
// ここにコードを書いてください
function checkDetailedAge(age: number | null): DetailedAgeCategory {
  if (age===null) {
    return "unknown";
  } else if (age<13) {
    return "child";
  } else if (age<=19) {
    return "teen";
  } else if (age<=64) {
    return "adult";
  } else {
    return "senior";
  }
}

// テスト
console.log("\n=== 詳細な年齢判定 ===");
console.log("10歳:", checkDetailedAge(10));
console.log("15歳:", checkDetailedAge(15));
console.log("30歳:", checkDetailedAge(30));
console.log("70歳:", checkDetailedAge(70));
console.log("不明:", checkDetailedAge(null));

// ============================================
// 課題5：商品カテゴリ管理
// ============================================

// 5-1. 商品カテゴリをリテラル型で定義
// "food", "electronics", "clothing", "other" の4種類
// ここにコードを書いてください
type ProductCategory = "food"| "electronics"| "clothing"|"other"; // 型を修正してください

// 5-2. Product interface を定義
// ここにコードを書いてください
interface Product {
    id: number;
    name: string;
    price: number;
    category:ProductCategory;
    // category を追加してください
}

// 5-3. カテゴリでフィルタリングする関数
// ここにコードを書いてください
function filterByCategory(products: Product[], category: ProductCategory): Product[] {
  products.forEach((product) => {})
    return [];
}

// 5-4. カテゴリごとの商品数を表示する関数
// ここにコードを書いてください
function countByCategory(products: Product[]): void {
    // 各カテゴリの商品数を表示
}

// テスト
console.log("\n=== 商品カテゴリ管理 ===");
// const products: Product[] = [
//     { id: 1, name: "りんご", price: 100, category: "food" },
//     { id: 2, name: "スマホ", price: 50000, category: "electronics" },
//     { id: 3, name: "Tシャツ", price: 2000, category: "clothing" },
//     { id: 4, name: "パン", price: 150, category: "food" },
//     { id: 5, name: "イヤホン", price: 3000, category: "electronics" }
// ];

// const foodProducts = filterByCategory(products, "food");
// console.log("食品:", foodProducts);
// countByCategory(products);

// ============================================
// 課題6：typeof による型ガード
// ============================================

// 6-1. 値を整形する関数
// string: 大文字に変換
// number: 小数点以下2桁で表示
// boolean: "はい" または "いいえ" に変換
// ここにコードを書いてください
type FormatableValue = string | number | boolean;

function formatValue(value: FormatableValue): string {
    // typeof で型を判定して処理を分岐
    return String(value);
}

// テスト
console.log("\n=== typeof による型ガード ===");
console.log(formatValue("hello"));     // "HELLO"
console.log(formatValue(3.14159));     // "3.14"
console.log(formatValue(true));        // "はい"
console.log(formatValue(false));       // "いいえ"

// ============================================
// 課題7：型エイリアスの活用（発展）
// ============================================

// 7-1. APIレスポンスの型を定義
// 成功時: { success: true, data: T }
// 失敗時: { success: false, error: string }
// ここにコードを書いてください
// type ApiResponse<T> = ...;

// 7-2. レスポンスを処理する関数
// ここにコードを書いてください
// function handleUserResponse(response: ApiResponse<User>): void {
//     if (response.success) {
//         console.log("ユーザー:", response.data.name);
//     } else {
//         console.log("エラー:", response.error);
//     }
// }

// テスト
console.log("\n=== APIレスポンス ===");
// const successResponse: ApiResponse<User> = {
//     success: true,
//     data: { id: 1, name: "太郎", age: 20, status: "active" }
// };
// const errorResponse: ApiResponse<User> = {
//     success: false,
//     error: "ユーザーが見つかりません"
// };
// handleUserResponse(successResponse);
// handleUserResponse(errorResponse);

// ============================================
// 課題8：交差型の活用
// ============================================

// 8-1. Name interface と Age interface を定義しよう
// ここにコードを書いてください
// interface Name {
//     firstName: string;
//     lastName: string;
// }
// interface Age {
//     age: number;
// }

// 8-2. Name & Age の交差型 Person を定義しよう
// ここにコードを書いてください
// type Person = Name & Age;

// 8-3. Person 型の変数を作成して表示しよう
// ここにコードを書いてください

console.log("\n=== 交差型 ===");
// ここにコードを書いてください

// ============================================
// 課題9：in による型ガード
// ============================================

// 9-1. Circle interface と Rectangle interface を定義しよう
// ヒント: Circle は radius: number, Rectangle は width, height: number を持つ
// ここにコードを書いてください
// interface Circle {
//     radius: number;
// }
// interface Rectangle {
//     width: number;
//     height: number;
// }

// 9-2. 面積を計算する関数（in で型ガード）
// ヒント: "radius" in shape で Circle か判定
// ここにコードを書いてください
// function getArea(shape: Circle | Rectangle): number {
//
// }

// テスト
console.log("\n=== in による型ガード ===");
// const circle: Circle = { radius: 5 };
// const rect: Rectangle = { width: 4, height: 3 };
// console.log("円の面積:", getArea(circle));      // 約78.54
// console.log("長方形の面積:", getArea(rect));    // 12

// ============================================
// 課題10：型エイリアスの複合活用（発展）
// ============================================

// 10-1. テーマをリテラル型で定義しよう
// "light" | "dark" の2種類
// ここにコードを書いてください
// type Theme = ...;

// 10-2. AppSettings 型を定義しよう
// language: string, theme: Theme, fontSize: number を持つ
// ここにコードを書いてください
// type AppSettings = { ... };

// 10-3. デフォルト設定を返す関数を実装しよう
// ここにコードを書いてください
// function getDefaultSettings(): AppSettings {
//
// }

// 10-4. テーマを変更する関数を実装しよう
// ここにコードを書いてください
// function changeTheme(settings: AppSettings, theme: Theme): AppSettings {
//
// }

// テスト
console.log("\n=== 型エイリアスの複合活用 ===");
// const settings = getDefaultSettings();
// console.log("デフォルト設定:", settings);
// const darkSettings = changeTheme(settings, "dark");
// console.log("テーマ変更後:", darkSettings);

console.log("\n=== 演習完了 ===");

}
{// ============================================
// 第12週：ユニオン型・リテラル型・型エイリアス
// 解答ファイル（講師向け）
// ============================================

// ============================================
// 課題1：ユニオン型の基本
// ============================================

// 1-1. string | number のユニオン型
type ID = string | number;

// 1-2. IDを出力する関数
function printId(id: ID): void {
    if (typeof id === "string") {
        // string の場合は大文字で表示
        console.log("ID:", id.toUpperCase());
    } else {
        // number の場合は #00042 のような形式で表示
        console.log("ID: #" + id.toString().padStart(5, "0"));
    }
}

// テスト
console.log("=== ユニオン型の基本 ===");
printId("abc123");
// 出力: ID: ABC123
printId(42);
// 出力: ID: #00042

// ============================================
// 課題2：リテラル型でステータス管理
// ============================================

// 2-1. ユーザーステータスをリテラル型で定義
type UserStatus = "active" | "inactive" | "pending";

// 2-2. User interface を定義
interface User {
    id: number;
    name: string;
    age: number;
    status: UserStatus;
}

// 2-3. ステータスに応じたメッセージを返す関数
function getStatusMessage(user: User): string {
    if (user.status === "active") {
        return user.name + "さんは有効なユーザーです";
    } else if (user.status === "inactive") {
        return user.name + "さんは無効化されています";
    } else {
        return user.name + "さんは承認待ちです";
    }
}

// 2-4. ステータスを更新する関数
function updateStatus(user: User, newStatus: UserStatus): User {
    return { ...user, status: newStatus };
}

// テスト
console.log("\n=== リテラル型でステータス管理 ===");
const user1: User = { id: 1, name: "太郎", age: 20, status: "active" };
console.log(getStatusMessage(user1));
// 出力: 太郎さんは有効なユーザーです

const user2 = updateStatus(user1, "inactive");
console.log(getStatusMessage(user2));
// 出力: 太郎さんは無効化されています

const user3 = updateStatus(user1, "pending");
console.log(getStatusMessage(user3));
// 出力: 太郎さんは承認待ちです

// ============================================
// 課題3：年齢判定関数（リテラル型の戻り値）
// ============================================

// 3-1. 年齢カテゴリをリテラル型で定義
type AgeCategory = "成人" | "未成年" | "不明";

// 3-2. 年齢判定関数
function checkAge(age: number | null): AgeCategory {
    if (age === null) {
        return "不明";
    }
    if (age >= 20) {
        return "成人";
    }
    return "未成年";
}

// テスト
console.log("\n=== 年齢判定 ===");
console.log("20歳:", checkAge(20));
// 出力: 20歳: 成人
console.log("15歳:", checkAge(15));
// 出力: 15歳: 未成年
console.log("不明:", checkAge(null));
// 出力: 不明: 不明

// ============================================
// 課題4：詳細な年齢判定（発展）
// ============================================

// 4-1. 詳細な年齢カテゴリ
type DetailedAgeCategory = "child" | "teen" | "adult" | "senior" | "unknown";

// 4-2. 詳細な年齢判定関数
function checkDetailedAge(age: number | null): DetailedAgeCategory {
    if (age === null) return "unknown";
    if (age < 13) return "child";
    if (age < 20) return "teen";
    if (age < 65) return "adult";
    return "senior";
}

// テスト
console.log("\n=== 詳細な年齢判定 ===");
console.log("10歳:", checkDetailedAge(10));
// 出力: 10歳: child
console.log("15歳:", checkDetailedAge(15));
// 出力: 15歳: teen
console.log("30歳:", checkDetailedAge(30));
// 出力: 30歳: adult
console.log("70歳:", checkDetailedAge(70));
// 出力: 70歳: senior
console.log("不明:", checkDetailedAge(null));
// 出力: 不明: unknown

// ============================================
// 課題5：商品カテゴリ管理
// ============================================

// 5-1. 商品カテゴリをリテラル型で定義
type ProductCategory = "food" | "electronics" | "clothing" | "other";

// 5-2. Product interface を定義
interface Product {
    id: number;
    name: string;
    price: number;
    category: ProductCategory;
}

// 5-3. カテゴリでフィルタリングする関数
function filterByCategory(products: Product[], category: ProductCategory): Product[] {
    const result: Product[] = [];
    products.forEach((product) => {
        if (product.category === category) {
            result.push(product);
        }
    });
    return result;
}

// 5-4. カテゴリごとの商品数を表示する関数
function countByCategory(products: Product[]): void {
    const categories: ProductCategory[] = ["food", "electronics", "clothing", "other"];

    categories.forEach((category) => {
        const count = filterByCategory(products, category).length;
        console.log(category + ": " + count + "件");
    });
}

// テスト
console.log("\n=== 商品カテゴリ管理 ===");
const products: Product[] = [
    { id: 1, name: "りんご", price: 100, category: "food" },
    { id: 2, name: "スマホ", price: 50000, category: "electronics" },
    { id: 3, name: "Tシャツ", price: 2000, category: "clothing" },
    { id: 4, name: "パン", price: 150, category: "food" },
    { id: 5, name: "イヤホン", price: 3000, category: "electronics" }
];

const foodProducts = filterByCategory(products, "food");
console.log("食品:");
foodProducts.forEach((p) => console.log("  " + p.name));
// 出力:
// 食品:
//   りんご
//   パン

console.log("\nカテゴリ別商品数:");
countByCategory(products);
// 出力:
// food: 2件
// electronics: 2件
// clothing: 1件
// other: 0件

// ============================================
// 課題6：typeof による型ガード
// ============================================

// 6-1. 値を整形する関数
type FormatableValue = string | number | boolean;

function formatValue(value: FormatableValue): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else if (typeof value === "number") {
        return value.toFixed(2);
    } else {
        // boolean
        return value ? "はい" : "いいえ";
    }
}

// テスト
console.log("\n=== typeof による型ガード ===");
console.log(formatValue("hello"));
// 出力: HELLO
console.log(formatValue(3.14159));
// 出力: 3.14
console.log(formatValue(true));
// 出力: はい
console.log(formatValue(false));
// 出力: いいえ

// ============================================
// 課題7：型エイリアスの活用（発展）
// ============================================

// 7-1. APIレスポンスの型を定義
type ApiResponse<T> =
    | { success: true; data: T }
    | { success: false; error: string };

// 7-2. レスポンスを処理する関数
function handleUserResponse(response: ApiResponse<User>): void {
    if (response.success) {
        console.log("ユーザー:", response.data.name);
        console.log("ステータス:", response.data.status);
    } else {
        console.log("エラー:", response.error);
    }
}

// テスト
console.log("\n=== APIレスポンス ===");
const successResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "太郎", age: 20, status: "active" }
};
const errorResponse: ApiResponse<User> = {
    success: false,
    error: "ユーザーが見つかりません"
};

handleUserResponse(successResponse);
// 出力:
// ユーザー: 太郎
// ステータス: active

handleUserResponse(errorResponse);
// 出力:
// エラー: ユーザーが見つかりません

console.log("\n=== 演習完了 ===");

// ============================================
// 補足：交差型（&）
// ============================================

console.log("\n=== 補足：交差型 ===");

interface Name {
    firstName: string;
    lastName: string;
}

interface Contact {
    email: string;
    phone?: string;
}

// 交差型で両方のプロパティを持つ型を作る
type Person = Name & Contact;

const person: Person = {
    firstName: "太郎",
    lastName: "山田",
    email: "taro@example.com"
};

console.log(person.firstName + " " + person.lastName);
console.log("Email:", person.email);
// 出力:
// 太郎 山田
// Email: taro@example.com

// ============================================
// 補足：in による型ガード
// ============================================

console.log("\n=== 補足：in による型ガード ===");

interface Dog {
    name: string;
    bark(): void;
}

interface Cat {
    name: string;
    meow(): void;
}

type Pet = Dog | Cat;

function makeSound(pet: Pet): void {
    console.log(pet.name + ":");
    if ("bark" in pet) {
        pet.bark();
    } else {
        pet.meow();
    }
}

const dog: Dog = {
    name: "ポチ",
    bark() { console.log("ワンワン！"); }
};

const cat: Cat = {
    name: "タマ",
    meow() { console.log("ニャー！"); }
};

makeSound(dog);
// 出力:
// ポチ:
// ワンワン！

makeSound(cat);
// 出力:
// タマ:
// ニャー！

// ============================================
// 課題8：交差型の活用
// ============================================

console.log("\n=== 課題8：交差型 ===");

interface Name {
    firstName: string;
    lastName: string;
}

interface Age {
    age: number;
}

type Person = Name & Age;

const person8: Person = {
    firstName: "太郎",
    lastName: "山田",
    age: 28
};

console.log(person8.lastName + " " + person8.firstName + "（" + person8.age + "歳）");
// 出力: 山田 太郎（28歳）

// ============================================
// 課題9：in による型ガード
// ============================================

console.log("\n=== 課題9：in による型ガード ===");

interface Circle {
    radius: number;
}

interface Rectangle {
    width: number;
    height: number;
}

function getArea(shape: Circle | Rectangle): number {
    if ("radius" in shape) {
        return Math.PI * shape.radius * shape.radius;
    } else {
        return shape.width * shape.height;
    }
}

const circle: Circle = { radius: 5 };
const rect: Rectangle = { width: 4, height: 3 };

console.log("円の面積:", getArea(circle).toFixed(2));
// 出力: 円の面積: 78.54

console.log("長方形の面積:", getArea(rect));
// 出力: 長方形の面積: 12

// ============================================
// 課題10：型エイリアスの複合活用（発展）
// ============================================

console.log("\n=== 課題10：型エイリアスの複合活用 ===");

type Theme = "light" | "dark";

type AppSettings = {
    language: string;
    theme: Theme;
    fontSize: number;
};

function getDefaultSettings(): AppSettings {
    return {
        language: "ja",
        theme: "light",
        fontSize: 14
    };
}

function changeTheme(settings: AppSettings, theme: Theme): AppSettings {
    return { ...settings, theme };
}

const defaultSettings = getDefaultSettings();
console.log("デフォルト設定:", defaultSettings);
// 出力: デフォルト設定: { language: 'ja', theme: 'light', fontSize: 14 }

const darkSettings = changeTheme(defaultSettings, "dark");
console.log("テーマ変更後:", darkSettings);
// 出力: テーマ変更後: { language: 'ja', theme: 'dark', fontSize: 14 }
}
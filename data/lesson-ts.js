// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f4-1a', `TypeScriptは、JavaScriptに**型**を足した言語です。型は、箱に貼る「ここには数だけを入れます」という札です。違うものを入れようとすると、動かす前に教えてくれます。

\`\`\`
const title: string = "海の本";
const pages: number = 120;
const sold: boolean = false;
\`\`\`

名前のあとに \`: 型\` と書きます。型の名前は小文字です。

## 配列
中身の型に \`[]\` をつけます。
\`\`\`
const scores: number[] = [80, 95];
const flags: boolean[] = [true, false];
\`\`\`
\`Array<number>\` という書き方も、\`number[]\` と同じ意味です。

## オブジェクト
キーごとに型を書きます。
\`\`\`
const cat: { name: string; weight: number } = {
  name: "たま",
  weight: 4.2,
};
cat.weight = 4.5;     // OK
cat.weight = "重い";   // エラー:number に文字列は入らない
cat.color = "白";      // エラー:型に color がない
\`\`\`

! \`"4.5"\` は見た目が数でも、引用符があるので string です。number の場所には入りません。

? 「買い物の合計金額」と「会員かどうか」。それぞれの型は?
= 合計金額は \`number\`、会員かどうかは \`boolean\` です。

* \`名前: 型\` の形
* 配列は \`型[]\`
* 引用符があれば string`);
lesson('f4-1b', `## 型推論
最初に入れた値を見て、TypeScriptが型を**自動で判断**してくれます。

\`\`\`
let city = "京都";     // string と判断
city = "奈良";         // OK
city = 5;             // エラー
\`\`\`

型を書かなくても、チェックは働いています。書くのは、値からわからない所、おもに**関数の引数**です。

\`\`\`
function tax(price) { … }          // price の型がわからない
function tax(price: number) { … }  // 書いて伝える
\`\`\`

## any=札をはがす
\`any\` は「何でもよい。調べなくてよい」という型です。便利に見えますが、チェックが止まります。

\`\`\`
let x: any = 10;
x.toUpperCase();   // エラーが出ない。でも実行すると止まる
\`\`\`

これでは、TypeScriptを使う意味がなくなってしまいます。

## unknown=中身不明の箱
本当に型がわからないときは \`unknown\` を使います。こちらは「**確かめるまで使わせない**」型です。

\`\`\`
let y: unknown = "abc";
y.toUpperCase();                          // エラー
if (typeof y === "string") y.toUpperCase(); // 確かめたのでOK
\`\`\`

! エラーを消すために any にすると、問題は消えずに**隠れる**だけです。

? \`const list = [1, 2, 3];\` の list は、どんな型だと判断される?
= \`number[]\` です。あとで \`list.push("4")\` と書くとエラーになります。

* 値からわかるなら、型は書かなくてよい
* any はチェックなし、unknown は確かめてから使う`);
lesson('f4-2a', `何度も使う形には、名前をつけます。

\`\`\`
type Book = {
  title: string;
  memo?: string;     // なくてもよい
};
const a: Book = { title: "空の本" };   // memo なしでOK
\`\`\`

## オプショナル(?)
\`?\` をつけた項目は、**なくてもよい**という意味です。ないかもしれないので、使うときの型は \`string | undefined\` になります。

\`\`\`
a.memo.length;     // エラー:undefined かもしれない
a.memo?.length;    // OK:なければ undefined になる
\`\`\`

## ユニオン型(|)
\`|\` は「**または**」です。決めた文字だけを許すこともできます。

\`\`\`
type Size = "S" | "M" | "L";
let mine: Size = "M";   // OK
mine = "XL";            // エラー

type Id = string | number;
\`\`\`

打ちまちがいに気づけるうえ、エディタが候補を出してくれます。

## type と interface
\`\`\`
interface Shop { name: string; }
type Shop2 = { name: string; };
\`\`\`

オブジェクトの形は、どちらでも書けます。違いは、\`type\` ならユニオン型など、**オブジェクト以外にも**名前をつけられることです。

! \`memo?: string\` は「空文字でもよい」ではなく、「項目そのものがなくてもよい」です。

? 信号の色を表す型 \`Light\` を作るなら?
= \`type Light = "red" | "yellow" | "green";\` です。string より、まちがいに気づけます。

* \`?\` は「なくてもよい」
* \`|\` は「または」。type で名前をつける`);
lesson('f4-2b', `関数では、**入口(引数)**と**出口(戻り値)**に型をつけます。

\`\`\`
function repeat(word: string, times: number): string {
  return word.repeat(times);
}
\`\`\`

- \`(word: string, times: number)\`:入口の型
- \`): string\`:出口の型。カッコのすぐ後ろに書く

出口の型は省いても判断してくれます。書いておくと、「文字列を返すはずが、数を返していた」というまちがいを、関数の中で教えてくれます。

アロー関数でも同じ場所です。
\`\`\`
const half = (n: number): number => n / 2;
\`\`\`

## 何も返さないとき
表示や保存をするだけで、返す値がない関数は \`void\` です。
\`\`\`
function ring(): void {
  console.log("りんりん");
}
\`\`\`

## なくてもよい引数
\`\`\`
function order(item: string, note?: string) {
  note.length;               // エラー:undefined かもしれない
  if (note) {
    note.length;             // OK。ここでは必ず string
  }
}
\`\`\`

\`if\` で確かめると、その中では型が狭まります。これを**型の絞り込み**と言います。TypeScriptが、コードの流れを読んでくれています。

! \`null\` は「値がないという値」、\`void\` は「返す値がない」です。別のものです。

? 商品名の配列を受け取り、個数を返す関数の型は?
= \`function count(items: string[]): number\` です。入口が \`string[]\`、出口が \`number\` です。

* 出口の型は \`)\` の後ろ
* 返さないなら void
* \`if\` で確かめると、型が絞り込まれる`);
lesson('f4-2c', `**ジェネリクス**は、「型をあとから決められる」仕組みです。

配列の最後を返す関数を考えます。数の配列でも、文字の配列でも使いたいとき、\`any\` にすると、何が返るかわからなくなります。

\`\`\`
function last<T>(items: T[]): T {
  return items[items.length - 1];
}

const n = last([10, 20]);        // n は number
const s = last(["a", "b"]);      // s は string
\`\`\`

\`T\` は**型のための仮の名前**です。使うときに、渡したものから決まります。「入れたものと同じ型が出てくる」というつながりを表せます。

名前は T でなくてもかまいませんが、1文字がよく使われます。

## 型にも使える
\`\`\`
type Result<T> = { ok: boolean; data: T };

const r1: Result<number>   = { ok: true, data: 5 };
const r2: Result<string[]> = { ok: true, data: ["a"] };
\`\`\`

\`< >\` に入れた型が、T の場所にそのまま入ります。r2.data は \`string[]\` です。

Reactの \`useState<number>(0)\` や、配列の \`Array<string>\` も同じ仕組みです。

! \`<T>\` は、HTMLのタグとは関係ありません。「型の引数」と読みます。

? 上の \`Result\` を使って、「商品(Item)1つ」が入る結果の型は?
= \`Result<Item>\` です。data の型が Item になります。

* T は、使うときに決まる型の仮の名前
* \`型<中身の型>\` で、中身を指定する`);
lesson('f4-2d', `APIから届くデータに型をつけると、画面を作るときに候補が出て、打ちまちがいも見つかります。

## まず1つ分、それから一覧
\`\`\`
// 返事: { "id": 3, "title": "散歩" }
type Todo = { id: number; title: string };

const one: Todo = await resOne.json();     // 1つのとき
const all: Todo[] = await resAll.json();   // 一覧のとき
\`\`\`

返事が \`[ ]\` で始まっていれば配列なので、\`[]\` をつけます。\`{ "items": [ … ] }\` のように包まれていることもあるので、**実際の返事**を見て決めます。

\`\`\`
type TodoList = { items: Todo[]; total: number };
\`\`\`

## 型は約束。検査ではない
ここが大事です。型は、実行するときには**消えてなくなります**。APIが違う形を返しても、\`const one: Todo = …\` の行は何も言いません。

\`\`\`
// 実際には { "id": 3, "name": "散歩" } が届いた
console.log(one.title);              // undefined
console.log(one.title.length);       // ここで初めて止まる
\`\`\`

荷札に「りんご」と書いても、箱の中身がみかんなら、みかんのままです。

確実にしたいときは、**Zod** などのライブラリで、届いた中身を実行中に調べます。

! 画面に undefined と出たら、型の定義より先に、Network タブで本物の返事を見ます。

? 返事が \`{ "user": { "id": 1, "name": "はな" } }\` のとき、型は?
= \`type Res = { user: { id: number; name: string } };\` です。外側の \`user\` も忘れずに書きます。

* 一覧なら \`型[]\`
* 型は約束。届いた中身までは調べない`);

// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f4-1a', `JavaScriptでは、数の入るはずの変数に文字を入れても、何も言われません。動かして初めて「あれ?」となります。TypeScript は、書いている途中で「そこは数のはずですよ」と教えてくれます。JavaScriptの知識は、そのまま全部使えます。

TypeScriptは、JavaScriptに**型**を足した言語です。型は、箱に貼る「ここには数だけを入れます」という札です。違うものを入れようとすると、動かす前に教えてくれます。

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

## 1つずつ読む
~ const title :: title という変数を作る。ここまでは JavaScript と同じ
~ : string :: 「入るのは文字列です」という札。ここが TypeScript
~ = "海の本" :: 中身

## 試す準備
一番簡単なのは、公式サイトの「TypeScript Playground」(\`typescriptlang.org/play\`)です。ブラウザだけで試せます。
自分のPCなら、\`npm create vite@latest\` で \`TypeScript\` を選びます。ファイルの名前は \`.js\` ではなく \`.ts\` です。

## 動くまでの流れ
\`\`\`
main.ts(書く)→ 型のチェック → 型を消す → main.js(動く)
\`\`\`

ブラウザは TypeScript を読めないので、型を消した JavaScript に変えてから動かします。

## エラーを読む
\`\`\`
const pages: number = "120";
\`\`\`
\`\`\`
Type 'string' is not assignable to type 'number'.
\`\`\`

~ Type 'string' :: 文字列という型は
~ is not assignable to :: 〜に入れることができません
~ type 'number' :: 数という型に

「入れようとしたもの」が先、「入れる場所」があとです。この形のエラーが、一番よく出ます。

## オブジェクトの配列
\`\`\`
const cats: { name: string; age: number }[] = [
  { name: "たま", age: 3 },
  { name: "みけ", age: 5 },
];
\`\`\`
最後の \`[]\` が「〜の配列」です。長いので、次のレッスンで名前をつけます。

## やってみよう
1. Playground で、上の \`title\`、\`pages\`、\`sold\` を打つ
2. \`pages\` に文字を入れて、出たエラーを日本語にしてみる
3. 好きな食べ物の配列を、\`string[]\` で作る

## 実務ではここまで見る
型は「合っていれば何でもよい」ではなく、**意味を伝える**ために書きます。
- 変えてほしくない配列は \`readonly string[]\`。中で \`push\` や \`sort\` をすると、エラーで教えてくれる
- \`object\` や \`{}\`、\`Function\` は広すぎる。中身の形を書く
- 日付は、JSONで届くときは \`string\`。\`Date\` と書いても、自動では変わらない

\`\`\`
function total(items: readonly { price: number }[]): number {
  return items.reduce((s, i) => s + i.price, 0);
}
\`\`\`
~ readonly … [] :: この関数の中では、受け取った配列を変えないという約束

\`npx tsc --noEmit\` を CI で動かします。Vite は型を**調べずに**変換するだけなので、型エラーがあっても画面は動いてしまうからです。

! \`"4.5"\` は見た目が数でも、引用符があるので string です。number の場所には入りません。

? 「買い物の合計金額」と「会員かどうか」。それぞれの型は?
= 合計金額は \`number\`、会員かどうかは \`boolean\` です。

* \`名前: 型\` の形
* 配列は \`型[]\`
* 引用符があれば string`);
lesson('f4-1b', `「全部の変数に型を書くのは大変そう」と思ったかもしれません。実は、ほとんどは書かなくて大丈夫です。TypeScriptが、中身を見てわかってくれるからです。

## 型推論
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

## 判断された型を見る
VS Code や Playground で、変数の名前にマウスを乗せると、型が出ます。
\`\`\`
let city: string
\`\`\`
「書いていないのに、string だとわかっている」と確かめられます。迷ったら、まずマウスを乗せてみましょう。

## 書くところ、書かないところ
\`\`\`
const name = "はな";                  // 書かない
const list = [1, 2, 3];              // 書かない
const box: string[] = [];            // 書く。空では、わからない
function add(a: number, b: number) { // 引数は書く
  return a + b;                      // 戻り値は、わかってくれる
}
\`\`\`

空の配列や、あとで中身が決まるものは、書いて教えます。

## any が広がる例
\`\`\`
const data: any = { price: "300" };
const total = data.price + 100;   // total も any になる
console.log(total);               // "300100"
\`\`\`

any に触れたものも any になり、まちがいがどんどん見えなくなります。

## unknown を1つずつ読む
~ let y: unknown = "abc"; :: 中身はわからない、という札をつける
~ y.toUpperCase() :: 確かめていないので、使わせてもらえない
~ typeof y === "string" :: 文字列かどうか、確かめる
~ (その後の) y.toUpperCase() :: 文字列だとわかったので、使える

空港の荷物検査と同じで、確かめたものだけが先へ進めます。

## const と let の違い
\`const color = "red";\` の型は、ただの string ではなく \`"red"\` になります。もう変わらないと決まっているからです。次のユニオン型で、この考え方が出てきます。

## やってみよう
1. いろいろな変数に、マウスを乗せて型を見る
2. \`let x: any\` と \`let y: unknown\` で、同じことをしてエラーの違いを見る

## 実務ではここまで見る
\`any\` は、自分で書かなくても入りこみます。入口を知っておきましょう。
- \`JSON.parse(…)\` の結果
- \`await res.json()\` の結果
- 型のない、古いライブラリ

受け取る所で \`unknown\` にすると、調べるまで使えなくなります。
\`\`\`
const data: unknown = await res.json();
const user = UserSchema.parse(data);   // Zod で確かめて、初めて User になる
\`\`\`
\`catch (e)\` の \`e\` も、\`strict\` では unknown です。\`e instanceof Error ? e.message : String(e)\` のように確かめて使います。

どうしても型がわからない一時しのぎには、\`any\` ではなく \`// @ts-expect-error 理由\` を使います。直ったら「もう要らない」と教えてくれるからです。

! エラーを消すために any にすると、問題は消えずに**隠れる**だけです。

? \`const list = [1, 2, 3];\` の list は、どんな型だと判断される?
= \`number[]\` です。あとで \`list.push("4")\` と書くとエラーになります。

* 値からわかるなら、型は書かなくてよい
* any はチェックなし、unknown は確かめてから使う`);
lesson('f4-2a', `同じ形のオブジェクトの型を、何度も書くのは大変です。変数に名前をつけたのと同じように、**型にも名前**をつけられます。

何度も使う形には、名前をつけます。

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

## 1つずつ読む
~ type Book = { … }; :: Book という名前の型を作る。頭は大文字にする
~ title: string; :: title は文字列で、必ずいる
~ memo?: string; :: memo は、あってもなくてもよい
~ const a: Book = :: a は Book の形です、と札をつける

\`type\` は型の設計図です。実際のデータは、\`const a\` のほうにあります。

## 使う所が増えるほど便利
\`\`\`
const shelf: Book[] = [];

function show(book: Book) {
  console.log(book.title);
}
\`\`\`

Book に項目を足せば、足りない所を TypeScript が全部教えてくれます。

## ユニオン型と if
\`\`\`
function toText(id: string | number) {
  if (typeof id === "string") {
    return id.toUpperCase();   // ここでは string
  }
  return id.toFixed(0);        // ここでは number
}
\`\`\`

どちらかわからないときは、確かめてから使います。

## 実際によくある形:状態を表す
\`\`\`
type Status = "loading" | "error" | "success";

const label = {
  loading: "読み込み中",
  error: "失敗しました",
  success: "完了",
};
function show(status: Status) {
  return label[status];
}
\`\`\`

\`show("sucess")\` のような打ちまちがいも、すぐ赤い線が出ます。

## 型を組み合わせる
\`\`\`
type Animal = { name: string };
type Dog = Animal & { walk: boolean };
\`\`\`
\`&\` は「両方」です。Dog には name も walk も必要です。\`|\` の「または」と対にして覚えましょう。

## どちらを使えばいい?
迷ったら \`type\` でそろえて大丈夫です。すでにあるコードが \`interface\` なら、それに合わせます。

## やってみよう
1. 映画の型 \`Movie\` を作る(題名は必須、感想はなくてもよい)
2. 曜日のユニオン型を作り、ないものを入れてエラーを見る

## 実務ではここまで見る
\`?\` と \`| null\` と \`| undefined\` は、意味を分けて使います。
\`\`\`
type Profile = {
  nickname?: string;          // 送らなくてもよい
  deletedAt: string | null;   // 必ずあるが、「ない」を null で表す
};
\`\`\`
「なくてもよい」を増やすと、使う側の確認も増えます。\`?\` をつける前に、「どんなときに、ないのか」を聞きます。

ユニオン型の文字は、つづりのまちがいを止めてくれます。
\`\`\`
type Role = "member" | "admin";
if (user.role === "admn") { … }   // エラー:重なりがない
\`\`\`
チームでは、\`type\` と \`interface\` のどちらを主に使うかを決めておくだけで十分です。

! \`memo?: string\` は「空文字でもよい」ではなく、「項目そのものがなくてもよい」です。

? 信号の色を表す型 \`Light\` を作るなら?
= \`type Light = "red" | "yellow" | "green";\` です。string より、まちがいに気づけます。

* \`?\` は「なくてもよい」
* \`|\` は「または」。type で名前をつける`);
lesson('f4-2b', `関数は、データの通り道です。入口と出口に型があると、「何を渡せばよいか」「何が返ってくるか」が、中を読まなくてもわかります。説明書がついているようなものです。

関数では、**入口(引数)**と**出口(戻り値)**に型をつけます。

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

## 1つずつ読む
~ function repeat( :: repeat という関数
~ word: string, :: 1つ目に渡すのは、文字列
~ times: number :: 2つ目に渡すのは、数
~ ): string :: 返ってくるのは、文字列
~ word.repeat(times) :: word を times 回くり返した文字列を作る

\`repeat("ワン", 3)\` は「ワンワンワン」です。

## まちがえると
\`\`\`
repeat("ワン");         // 引数が足りない
repeat(3, "ワン");      // 順番が逆
const n: number = repeat("ワン", 3); // 文字列を、数に入れようとした
\`\`\`

3つとも、動かす前に教えてくれます。

## オブジェクトを受け取る
\`\`\`
type User = { name: string; age: number };

function hello({ name, age }: User): string {
  return \`\${name}さん(\${age}歳)\`;
}
\`\`\`

\`{ name, age }\` が分割代入、そのあとの \`: User\` が全体の型です。Reactの部品で、毎回使う形です。

## 最初の値をつける
\`\`\`
function greet(name: string, mark = "!") {
  return name + mark;
}
greet("はな");        // はな!
greet("はな", "?");   // はな?
\`\`\`

\`= "!"\` と書くと、渡されなかったときの値になります。型も自動で string とわかります。

## 関数を受け取る関数
\`\`\`
function onSave(callback: (id: number) => void) {
  callback(7);
}
\`\`\`

\`(id: number) => void\` は、「数を1つ受け取り、何も返さない関数」という型です。長く見えますが、\`=>\` の左が入口、右が出口です。

## async 関数の出口
\`\`\`
async function load(): Promise<string> { return "OK"; }
\`\`\`
async の関数は引換券を返すので、\`Promise<中身の型>\` と書きます。

## やってみよう
1. 値段と個数を渡すと、合計を返す関数を型つきで書く
2. 出口の型を、わざと \`string\` にして、どこにエラーが出るか見る

## 実務ではここまで見る
書く場所の目安です。
- 引数:必ず書く
- 返り値:**ほかのファイルから使う関数**には書く。中を直したとき、返す形が変わったことに、その場で気づける
- 小さなアロー関数:推論に任せる

\`\`\`
export async function findUser(id: number): Promise<User | null> { … }
\`\`\`
「いないことがある」が、型に出ています。使う側は、必ず null を考えることになります。

true / false の引数が並ぶときは、オブジェクトで受け取ります。同じ型の引数が並ぶとき(\`transfer(from: number, to: number)\`)も、**順番のまちがい**を型は止められないので、\`{ from, to }\` にします。

! \`null\` は「値がないという値」、\`void\` は「返す値がない」です。別のものです。

? 商品名の配列を受け取り、個数を返す関数の型は?
= \`function count(items: string[]): number\` です。入口が \`string[]\`、出口が \`number\` です。

* 出口の型は \`)\` の後ろ
* 返さないなら void
* \`if\` で確かめると、型が絞り込まれる`);
lesson('f4-2c', `名前だけ聞くと難しそうですが、\`Array<string>\`(文字列の配列)のように、実はもう使っています。「**何の**配列か」を、あとから指定できる。それがジェネリクスです。最初は「読める」を目標にしましょう。

**ジェネリクス**は、「型をあとから決められる」仕組みです。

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

## なぜ必要?
同じことをする関数を、型ごとに書くとこうなります。
\`\`\`
function lastNumber(items: number[]): number { … }
function lastString(items: string[]): string { … }
\`\`\`

中身はまったく同じです。違うのは型だけ。そこで、違う所を \`T\` という**穴**にします。

## 1つずつ読む
~ function last<T> :: 「T という名前の、まだ決まっていない型を使います」
~ (items: T[]) :: T の配列を受け取り
~ : T :: T を1つ返す

使うと、穴が埋まります。
\`\`\`
last([10, 20])   → T は number → 返るのは number
last(["a", "b"]) → T は string → 返るのは string
\`\`\`

普通の引数が「値」を受け取るように、\`<T>\` は「型」を受け取ります。

## 自分で指定する
\`\`\`
const list = useState<string[]>([]);
\`\`\`
空の配列からは中身の型がわからないので、\`<string[]>\` と書いて教えます。

## すでに用意されているもの
- \`Array<number>\`:数の配列
- \`Promise<User>\`:User が届く引換券
- \`Record<string, number>\`:キーが文字列、値が数のオブジェクト
- \`Partial<Book>\`:Book の全部の項目を、なくてもよい形にしたもの

\`< >\` を見たら「**〜の**」と読んでみてください。「User の Promise」のように、すんなり読めます。

## 条件をつける
\`\`\`
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
\`\`\`
\`extends\` は「少なくとも、これを持っているもの」です。length があるものだけを受け取れます。

## やってみよう
1. 配列の先頭を返す \`first\` を、\`<T>\` を使って書く
2. 数の配列と文字列の配列を渡し、返ってきた値にマウスを乗せて、型を見る

## 実務ではここまで見る
ジェネリクスは、「入口と出口の型がつながっている」ときに使います。
\`\`\`
// いらない例:T が1回しか出てこない
function show<T>(v: T): void { console.log(v); }   // unknown でよい

// 合う例:渡したものの型が、そのまま返る
function byId<T extends { id: number }>(items: T[]): Map<number, T> {
  return new Map(items.map(i => [i.id, i]));
}
\`\`\`
~ T extends { id: number } :: 「id という数を持つものなら、何でも」
~ Map<number, T> :: 番号から、元と同じ型のものが引ける

最初から一般の形にせず、**同じものを3回書いたら**考える、くらいで十分です。

! \`<T>\` は、HTMLのタグとは関係ありません。「型の引数」と読みます。

? 上の \`Result\` を使って、「商品(Item)1つ」が入る結果の型は?
= \`Result<Item>\` です。data の型が Item になります。

* T は、使うときに決まる型の仮の名前
* \`型<中身の型>\` で、中身を指定する`);
lesson('f4-2d', `外から届くデータは、TypeScriptには中身が見えません。自分で「こういう形で来ます」と教える必要があります。どうやって型を作るのか、手順で見ていきましょう。

APIから届くデータに型をつけると、画面を作るときに候補が出て、打ちまちがいも見つかります。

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

## 型を作る手順
1. ブラウザでAPIのURLを開くか、Network の Response で、**本物の返事**を見る
2. \`[\` で始まるか、\`{\` で始まるかを見る
3. 1件分のオブジェクトの、名前と値の種類を書き出す
4. いつもあるとは限らないものに、\`?\` や \`| null\` をつける

\`\`\`
返事:
[
  { "id": 1, "name": "はな", "phone": null },
  { "id": 2, "name": "りく", "phone": "090-0000-0000" }
]
\`\`\`
\`\`\`
type Member = {
  id: number;
  name: string;
  phone: string | null;
};
\`\`\`

phone は null のことがあるので、\`string | null\` にします。

## 関数にまとめる
\`\`\`
async function getMembers(): Promise<Member[]> {
  const res = await fetch("/api/members");
  if (!res.ok) throw new Error("取得に失敗");
  return res.json();
}

const members = await getMembers();
members[0].name;    // 候補が出る
members[0].nane;    // 打ちまちがいに気づける
\`\`\`

~ Promise<Member[]> :: Member の配列が、あとで届く
~ return res.json(); :: 中身を読んで返す。ここでは本物の形かどうか、調べていない

## Zod で、本当に確かめる
\`\`\`
import { z } from "zod";

const memberSchema = z.object({
  id: z.number(),
  name: z.string(),
  phone: z.string().nullable(),
});
type Member = z.infer<typeof memberSchema>;

const members = z.array(memberSchema).parse(await res.json());
\`\`\`

~ z.object({ … }) :: 「こういう形のはず」という検査表
~ z.infer<typeof 検査表> :: 検査表から、型を自動で作る
~ .parse(データ) :: 本当に合っているか調べる。違えば、ここでエラーになる

届いた瞬間に気づけるので、あとで画面が壊れるより、ずっと原因を見つけやすくなります。

## やってみよう
1. \`https://jsonplaceholder.typicode.com/todos/1\` をブラウザで開く
2. 返事を見て、\`Todo\` の型を書く
3. わざと1つ名前を変えて、使う所で何が起きるか見る

## 実務ではここまで見る
型とチェックを別々に書くと、片方だけ直し忘れます。**Zod の決まりから型を作る**と、1つで済みます。
\`\`\`
import { z } from "zod";

const Item = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number().nullable(),
});
type Item = z.infer<typeof Item>;

const items = z.array(Item).parse(await res.json());
\`\`\`
~ z.infer<typeof Item> :: 決まりから、型を作る
~ .nullable() :: null もありうる

合わないときは、**入口で**「items[3].price が文字だった」とわかります。画面の奥で \`undefined\` に出会うより、原因がずっと早く見つかります。

自分のチームのAPIなら、OpenAPI から型を自動で作る方法もあります。外から来るものは、「形が変わるかもしれない」と考えておきます。

! 画面に undefined と出たら、型の定義より先に、Network タブで本物の返事を見ます。

? 返事が \`{ "user": { "id": 1, "name": "はな" } }\` のとき、型は?
= \`type Res = { user: { id: number; name: string } };\` です。外側の \`user\` も忘れずに書きます。

* 一覧なら \`型[]\`
* 型は約束。届いた中身までは調べない`);

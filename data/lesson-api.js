// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('b2-1a', `バックエンドの勉強が、ここから本格的に始まります。文法は、フロントエンドのJavaScriptで学んだものと同じです。違うのは、動かす場所がブラウザではなく、あなたのパソコンやサーバーだという点です。まだ自信がなければ、先に「JavaScript 実践」の「言語の基礎」を読んでください。

サーバーのプログラムも、文法の土台は同じです。変数・条件分岐・繰り返し・関数を組み合わせて作ります。ここでは **Node.js**(ブラウザの外でJavaScriptを動かすもの)を例にします。\`node ファイル名\` で動きます。

## return で早めに終える
\`\`\`
function fee(age) {
  if (age < 6) return 0;
  if (age < 13) return 300;
  return 600;
}
console.log(fee(4), fee(6), fee(20));
=> 0 300 600
\`\`\`

\`return\` した所で関数は終わるので、\`else\` を書かなくても、下の行には進みません。6歳は \`age < 6\` に当てはまらないので、次の条件へ進みます。

## 「いちばん〇〇」を探す形
最初の1つを仮の答えにして、もっと合うものが見つかったら入れかえます。

\`\`\`
const temps = [18, 12, 21];
let min = temps[0];
for (const t of temps) {
  if (t < min) min = t;
}
console.log(min);
=> 12
\`\`\`

紙に書くと「18 → 12 → 12のまま」です。最大値も、数える・合計する処理も、この「箱を1つ用意して、回しながら更新する」形でできています。

## 動かしてみる
1. Node.js を公式サイト(\`nodejs.org\`)から入れる
2. \`fee.js\` というファイルを作り、コードを書いて保存する
3. ターミナルで \`node fee.js\` と打つ
4. \`console.log\` の結果が、ターミナルに出る

ブラウザがないので、\`document\` や \`querySelector\` は使えません。そのかわり、ファイルを読んだり、データベースにつないだりできます。

## fee(6) を1行ずつ追いかける
~ fee(6) :: age に 6 が入る
~ if (age < 6) return 0; :: 6 < 6 は false。飛ばす
~ if (age < 13) return 300; :: 6 < 13 は true。300 を返して終わり
~ return 600; :: ここには来ない

## 最小を探すようす
\`\`\`
始まり        min = 18
t が 18  → 18 < 18 は false → min は 18
t が 12  → 12 < 18 は true  → min は 12
t が 21  → 21 < 12 は false → min は 12
\`\`\`

## 組み合わせてみる
\`\`\`
const orders = [
  { item: "パン", price: 200, count: 3 },
  { item: "牛乳", price: 180, count: 1 },
];
let total = 0;
for (const o of orders) {
  total += o.price * o.count;
}
const message = total >= 500 ? "送料無料" : "送料300円";
console.log(total, message);
=> 780 送料無料
\`\`\`

繰り返しで合計を出し、条件で文を選んでいます。サーバーの仕事の多くは、こうした小さな組み合わせです。

## Pythonだと
\`\`\`
def fee(age):
    if age < 6:
        return 0
    return 600
\`\`\`
\`{ }\` のかわりに、字下げでまとまりを表します。見た目は違っても、考え方は同じです。

## やってみよう
1. \`fee\` に「65歳以上は300円」を足す。どこに書けばよいか考える
2. 最大の気温を探す形に変える
3. 20度以上の日が何日あるかを数える

## 実務ではここまで見る
サーバーの関数は、**たくさんの人のお願いを、同じプログラムが同時に**受け持ちます。ブラウザとの一番の違いです。
\`\`\`
let currentUser;                       // 全員で1つを共有してしまう!
app.get("/me", async (req, res) => {
  currentUser = await findUser(req);
  await writeLog();
  res.json(currentUser);               // 待つ間に、ほかの人に変わっているかも
});
\`\`\`
\`await\` で待つ間に、別の人のお願いが \`currentUser\` を書きかえます。その結果、**他人の情報が返る**ことがあります。お願いごとの値は、必ず関数の中の \`const\` に入れます。

ファイルの一番外側に置いてよいのは、設定や、DBへの接続のように、全員で共有してよいものだけです。

! \`min = 0\` から始めると、全部が0より大きいとき、答えがずっと0になります。先頭の値から始めましょう。

? \`fee(13)\` はいくら?
= 600 です。\`13 < 13\` は false なので、2つ目の条件にも当てはまりません。

* return したら、そこで終わり
* 境目の数は、式に入れて確かめる`);
lesson('b2-1b', `1つ1つの値を、どんな入れ物に入れるか。これが決まると、プログラムの半分はできたようなものです。まず2つの入れ物を、そのあとに「入れ物と道具をセットにする」クラスを見ます。

データの入れ物は、使い分けが大切です。

- **リスト(配列)**:順番に並んだもの。\`["朝", "昼"]\`
- **辞書(オブジェクト)**:名前で引けるもの。\`{ 朝: 8, 昼: 12 }\`

(リスト、辞書は、Pythonでの呼び方です)

\`\`\`
const votes = { cat: 4, dog: 0 };
votes.bird = 2;
console.log(Object.keys(votes));
console.log(Object.values(votes));
console.log("dog" in votes);
=> [ 'cat', 'dog', 'bird' ]
=> [ 4, 0, 2 ]
=> true
\`\`\`

\`Object.keys\` はキーの一覧を、配列で返します。値が 0 でも、キーはちゃんとあります。

## クラス=設計図
同じ形のものをいくつも作るとき、データと、それを使う処理を1つにまとめます。

\`\`\`
class Wallet {
  constructor(owner) {
    this.owner = owner;
    this.yen = 0;
  }
  add(n) {
    this.yen += n;
    return \`\${this.owner}:\${this.yen}円\`;
  }
}
const a = new Wallet("りく");
const b = new Wallet("あや");
a.add(500);
console.log(a.add(100));
console.log(b.add(50));
=> りく:600円
=> あや:50円
\`\`\`

- \`class\`:設計図
- \`new\`:設計図から実物(**インスタンス**)を作る
- \`constructor\`:作るときに1回動く準備
- \`this\`:「この実物自身」

たい焼きの型とたい焼きの関係です。型は1つでも、できたものの中身は別々です。

## 使い分けの練習
- 1週間の気温 → 順番が大事 → リスト \`[18, 20, 17]\`
- 1人の会員の情報 → 名前で引く → 辞書 \`{ name: "はる", age: 20 }\`
- 会員の一覧 → 両方 → \`[{ name: "はる" }, { name: "なつ" }]\`

## 辞書で数える
「何が何回出てきたか」を数える、定番の形です。
\`\`\`
const words = ["猫", "犬", "猫"];
const count = {};
for (const w of words) {
  count[w] = (count[w] ?? 0) + 1;
}
console.log(count);
=> { '猫': 2, '犬': 1 }
\`\`\`

~ count[w] :: w の中身をキーにする。1周目は count["猫"]
~ ?? 0 :: まだなければ undefined なので、0 とみなす
~ + 1 :: 1増やして、入れ直す

## キーと値を一緒に回す
\`\`\`
const votes = { cat: 4, dog: 0 };
for (const [name, n] of Object.entries(votes)) {
  console.log(\`\${name}:\${n}票\`);
}
=> cat:4票
=> dog:0票
\`\`\`

## クラスを1つずつ読む
~ class Wallet { :: Wallet という設計図
~ constructor(owner) :: new で作るときに動く。渡した「りく」が owner に入る
~ this.owner = owner; :: この財布に、持ち主を書いておく
~ this.yen = 0; :: 最初は0円
~ add(n) { … } :: 財布ができること。こういう関数を**メソッド**と言う
~ new Wallet("りく") :: 設計図から、りくの財布を作る
~ a.add(500) :: a の財布に500円入れる。このとき this は a

\`a\` と \`b\` は別の財布なので、a に入れても b は増えません。

## クラスは、いつ使う?
最初は、オブジェクトと関数だけで十分です。「データと、それを使う処理が、いつも一緒に出てくる」と感じたら、クラスを考えます。人のコードを読むためにも、形だけは知っておきましょう。

## やってみよう
1. 好きな文章の文字を \`[..."こんにちは"]\` で配列にし、文字ごとの数を数える
2. \`Wallet\` に、お金を使う \`use(n)\` を足す。足りないときは「足りません」と返す

## 実務ではここまで見る
クラスを使うと、「**いつも正しい状態**」を守れます。
\`\`\`
class Stock {
  #count;
  constructor(count) {
    if (!Number.isInteger(count) || count < 0) throw new Error("在庫は0以上の整数です");
    this.#count = count;
  }
  take(n) {
    if (n > this.#count) throw new Error("在庫が足りません");
    this.#count -= n;
  }
  get count() { return this.#count; }
}
const s = new Stock(2);
try { s.take(3); } catch (e) { console.log(e.message, s.count); }
=> 在庫が足りません 2
\`\`\`
マイナスの在庫を、作ることも、なることもできません。確認を忘れる場所が、なくなります。

ただし、データを運ぶだけなら普通のオブジェクトで十分です。守る決まりがあるときに、クラスを考えます。

! \`new\` を忘れて \`Wallet("りく")\` と呼ぶと、エラーになります。

? \`Object.keys({}).length\` は?
= 0 です。キーが1つもないからです。空かどうかを調べるときに使えます。

* 順番ならリスト、名前で引くなら辞書
* クラスは設計図、new で実物を作る`);
lesson('b2-1c', `プログラムが終わると、変数の中身は消えます。残しておきたいものは、ファイルかデータベースに書きます。まずは、身近なファイルから始めましょう。

Node.js では、ファイルを読み書きできます。ブラウザのJavaScriptにはできなかったことです。

\`\`\`
import { readFile, writeFile, appendFile } from "node:fs/promises";

await writeFile("diary.txt", "晴れ\\n", "utf8");
await appendFile("diary.txt", "散歩した\\n", "utf8");
const text = await readFile("diary.txt", "utf8");
console.log(text);
// 晴れ
// 散歩した
\`\`\`

- \`readFile\`:読む
- \`writeFile\`:書く。前の中身は**全部消えて**、置きかわる
- \`appendFile\`:今の中身の**後ろに足す**
- \`\\n\`:改行

ファイルの読み書きには時間がかかるので、\`await\` をつけます。

## "utf8" の役目
コンピューターの中では、文字も数の並び(**バイト**)です。\`"utf8"\` は、「この数を、UTF-8という決まりで文字に直して」という指定です。

書かずに読むと、直す前の数の並び(**Buffer**)が返り、表示すると \`<Buffer e6 99 b4 …>\` のように見えます。画像は文字ではないので、このまま扱います。

## 準備
\`import\` を使うので、ファイルの名前を \`diary.mjs\` にするか、\`package.json\` に \`"type": "module"\` と書きます。

## 1つずつ読む
~ import { … } from "node:fs/promises" :: Node.js に最初から入っている、ファイルの道具。fs は file system
~ writeFile("diary.txt", "晴れ\\n", "utf8") :: どこに、何を、どの文字の決まりで
~ appendFile( … ) :: 後ろに書き足す
~ readFile("diary.txt", "utf8") :: 中身を文字列で受け取る
~ \\n :: 改行を表す記号。1文字として数える

## JSONファイルを使う
一番よくあるのは、JSONで保存する形です。
\`\`\`
import { readFile, writeFile } from "node:fs/promises";

const text = await readFile("todos.json", "utf8");
const todos = JSON.parse(text);

todos.push({ title: "牛乳を買う" });

await writeFile("todos.json", JSON.stringify(todos, null, 2), "utf8");
\`\`\`

「読む → 文字からデータへ → 変える → データから文字へ → 書く」の5段階です。localStorage のときと、同じ流れです。

## ファイルがないとき
\`\`\`
let todos = [];
try {
  todos = JSON.parse(await readFile("todos.json", "utf8"));
} catch (e) {
  if (e.code !== "ENOENT") throw e;
}
\`\`\`

~ e.code :: エラーの種類を表す短い名前
~ "ENOENT" :: そのファイルがない、という意味(Error NO ENTry)
~ throw e; :: それ以外の困りごとは、隠さずに知らせる

初めて動かすときはファイルがないので、空の配列から始めます。

## どこのファイル?
\`"diary.txt"\` は、**コマンドを打った場所**から見たファイルです。別のフォルダから動かすと、見つからないことがあります。

## やってみよう
1. 上の日記を動かし、できた \`diary.txt\` を VS Code で開く
2. 何度も動かして、\`writeFile\` と \`appendFile\` の違いを見る
3. \`"utf8"\` を消して、何が出るか確かめる

## 実務ではここまで見る
サーバーのファイルの扱いで、事故になりやすい点です。
- **使う人の文字で、場所を作らない**:\`../../.env\` を送られると、秘密が読まれる
- 大きなファイルを全部メモリに読まない:少しずつ読む(ストリーム)
- 書いている途中で止まると、壊れたファイルが残る:別の名前で書いてから、\`rename\` で入れかえる
- 公開先によっては、**書いたファイルが次の公開で消える**。残すものはDBやS3へ

\`\`\`
import path from "node:path";
const root = path.resolve("uploads");
const file = path.resolve(root, name);
if (!file.startsWith(root + path.sep)) throw new Error("場所が正しくありません");
\`\`\`
~ path.resolve :: \`..\` をたどった、本当の場所にする
~ startsWith(root + path.sep) :: 決めたフォルダの中かを確かめる

! writeFile は、確認なしに上書きします。大事なファイルで試す前に、コピーを取りましょう。

? 毎日の気温を、1つのファイルにためていきたい。どちらを使う?
= \`appendFile\` です。writeFile だと、毎日前の日の分が消えます。

* 文字として読むなら "utf8"
* writeFile は上書き、appendFile は追記`);
lesson('b2-1d', `サーバーのプログラムは、画面がありません。何が起きたかは、ターミナルに出る文字だけが頼りです。エラーを読めるようになると、直す時間がぐっと短くなります。

エラーは、怒られているのではなく、**場所と理由を書いた手紙**です。

\`\`\`
TypeError: cart.push is not a function
    at addItem (/app/cart.js:8:8)
    at main (/app/index.js:21:3)
\`\`\`

## 読む順番
1. 1行目:種類と理由。「cart.push は関数ではない」→ cart が配列ではないらしい
2. その下の、**自分のファイル**が出ている最初の行:\`cart.js\` の8行目、8文字目
3. さらに下:だれがそれを呼んだか(index.js の21行目)

この、呼び出しの道すじの一覧を**スタックトレース**と言います。\`node_modules\` の行は飛ばして大丈夫です。

## よくあるもの
- \`Cannot read properties of undefined (reading 'x')\`:undefined のものから \`.x\` を読もうとした。**点の左側**を調べる
- \`x is not defined\`:x という名前がない。打ちまちがい、import 忘れ
- \`x is not a function\`:関数ではないものに \`( )\` をつけた
- \`Unexpected token\`:カッコやカンマの書きまちがい

## エラーを握りつぶさない
catch の中が空だと、失敗しても何も起きなかったように見えます。火災報知器の電池を抜くようなものです。

\`\`\`
try {
  await sendMail(user);
} catch (e) {
  console.error("メール送信に失敗", e);   // 自分のための記録
  showMessage("送れませんでした");        // 使う人への案内
}
\`\`\`

## 1つずつ読む
~ TypeError :: 種類。「型が、思っていたものと違う」
~ cart.push is not a function :: 理由。push が使えない=配列ではない
~ at addItem :: addItem という関数の中で
~ /app/cart.js:8:8 :: cart.js の8行目、8文字目で
~ at main … index.js:21:3 :: それを呼んだのは、index.js の21行目

## 原因までたどる
8行目は \`cart.push(item)\` でした。では、cart には何が入っていた?
\`\`\`
function addItem(cart, item) {
  console.log("cart:", cart);   // 調べるために足す
  cart.push(item);
}
\`\`\`
\`\`\`
cart: { items: [] }
\`\`\`

配列そのものではなく、配列の**入ったオブジェクト**を渡していました。\`cart.items.push(item)\` とするか、渡すものを直します。

このように「**エラーの行の、すぐ前で中身を見る**」のが、一番確実な調べ方です。

## try...catch の置き場所
何でも囲むと、かえって原因が見えにくくなります。囲むのは、**自分のせいでなくても失敗しうる所**です。
- 通信、ファイル、データベース
- 人が入力した文字を \`JSON.parse\` する所

打ちまちがいのようなものは、隠さずにそのまま止まってくれるほうが助かります。

## 自分でエラーを出す
\`\`\`
function divide(a, b) {
  if (b === 0) throw new Error("0では割れません");
  return a / b;
}
try {
  divide(6, 0);
} catch (e) {
  console.log(e.message);
}
=> 0では割れません
\`\`\`

おかしな値のまま進むより、早く止めて知らせるほうが、直しやすくなります。

## やってみよう
次のコードを動かして、エラーの1行目と行番号を読みましょう。
1. \`const user = {}; console.log(user.address.city);\`
2. \`consol.log("a");\`
3. \`const n = 5; n();\`

## 実務ではここまで見る
エラーは、2つに分けて考えます。
- **予想できるもの**(入力のまちがい、見つからない、在庫がない)→ 番号と、伝える文を返す
- **予想していないもの**(つづりのまちがい、DBが止まった)→ くわしく記録し、500を返す

全部を同じ \`catch\` でまとめて「エラーです」にすると、バグが「入力のまちがい」に見えてしまい、発見が遅れます。

\`throw "失敗"\` のように文字を投げないでください。**どこで起きたか**(スタック)が残りません。必ず \`new Error(…)\` にします。

エラーの文には、直すための材料を入れます。
\`\`\`
× 失敗しました
○ 設定ファイルを読めません: /app/config.json (cause: ENOENT)
\`\`\`

! \`e.message\` だけを残すと、場所がわかりません。\`e\` をそのまま渡すと、スタックトレースも出ます。

? \`user.address.city\` で「reading 'city'」のエラー。undefined なのはどれ?
= \`user.address\` です。\`.city\` を読もうとした、その左側がありませんでした。

* 1行目で理由、自分のファイルの行番号で場所
* catch を空にしない`);
lesson('b2-2a', `フロントエンドの「npm と Vite」で、package.json に触れました。サーバーでは、版の管理がもっと大事になります。あなたのPC、仲間のPC、本番のサーバーで、同じものを動かすからです。

npm の続きです。サーバー側でも、同じように外部のパッケージを使います。

## 2種類の依存
- \`npm install express\`:動かすときに**ずっと必要**なもの → \`dependencies\`
- \`npm install -D eslint\`:**開発中だけ**使う道具 → \`devDependencies\`

料理でいえば、前者は材料、後者は包丁やはかりです。お客さんに出すとき、包丁は要りません。テスト、書式を整える道具、型の道具などが後者です。

## 2つのファイル
- \`package.json\`:「expressの5系がほしい」という**希望**
- \`package-lock.json\`:「実際に入れたのは5.1.0」という**記録**。その先で使われているパッケージの版まで、全部書いてある

希望だけだと、入れる日によって少し新しい版が入り、「自分のPCでは動くのに」が起きます。記録があれば、だれが入れても同じになります。だから、**lock もGitHubに載せます**。手では書きかえません。

## install と ci
- \`npm install\`:希望を見て入れる。lock を更新することがある
- \`npm ci\`:lock の**記録どおり**に入れる。自動テストや本番で使う

## 一通りやってみる
\`\`\`
mkdir my-api
cd my-api
npm init -y
npm install express
npm install -D eslint
\`\`\`

すると、package.json はこうなります。
\`\`\`
{
  "name": "my-api",
  "dependencies": { "express": "^5.1.0" },
  "devDependencies": { "eslint": "^9.0.0" }
}
\`\`\`

~ "dependencies" :: 動かすのに必要
~ "devDependencies" :: 作るときだけ必要
~ -D :: devDependencies に入れる、という印

本番では \`npm ci --omit=dev\` と打つと、開発の道具を除いて入れられます。軽くなり、安全にもつながります。

## どちらに入れる?練習
- サーバーの骨組みの express → dependencies
- テストの道具の vitest → devDependencies
- データベースにつなぐ pg → dependencies
- TypeScript の変換をする typescript → devDependencies

「本番のサーバーで動いている最中に使うか?」と考えます。

## よく使う命令
- \`npm uninstall 名前\`:外す
- \`npm outdated\`:新しい版があるものを並べる
- \`npm audit\`:弱点が見つかっているものを調べる
- \`npm ls 名前\`:どの版が入っているか

## 入れる前に見ること
だれでも配れるので、よく似た名前の**にせもの**もあります。
1. 名前のつづりが、公式の説明と同じか
2. 使っている人が多いか(npmのサイトに、週のダウンロード数が出る)
3. 最近も更新されているか

## 困ったとき
\`node_modules\` がおかしいと感じたら、フォルダを消して \`npm ci\` で入れ直します。lock があるので、同じものが戻ります。

## やってみよう
1. my-api を作って、express を入れる
2. \`node_modules\` を消し、\`npm ci\` で戻す
3. package-lock.json を開いて、express の版を探す(眺めるだけで十分です)

## 実務ではここまで見る
仕事のサーバーで決めておくことです。
- 公開では \`npm ci --omit=dev\`。鍵のファイルどおりに、必要なものだけ入れる
- \`npm audit\` は、**本番で使っているか、外から届く所か**を見て、直す順を決める。\`audit fix --force\` は、大きな版を勝手に上げることがある
- 自動で更新のプルリクエストを出す道具(Dependabot、Renovate)を使い、テストが緑なら少しずつ取り込む
- 入れたときに動く命令(postinstall)で悪いことをする偽物もある。名前と作者を確かめる

「なぜ入れたか」がわからないパッケージは、\`npm ls 名前\` で、だれが使っているのかを見られます。

! \`npm install\` を、プロジェクトの外のフォルダで打つと、関係ない場所に入ってしまいます。先に pwd で確かめましょう。

? 友だちと同じバージョンでそろえたい。何を共有すればよい?
= \`package.json\` と \`package-lock.json\` です。\`node_modules\` は渡さず、それぞれが入れます。

* 開発だけの道具は \`-D\`
* lock は正確な版の記録。GitHubに載せる`);
lesson('b2-2b', `「前は動いていたのに、部品を新しくしたら動かなくなった」。だれもが一度は通る道です。プロジェクトを分けることと、番号の意味を知ることで、かなり防げます。

## プロジェクトごとに分ける
プロジェクトAは部品の古い版、Bは新しい版が必要。もし部品をPC全体で1つだけ共有していたら、どちらかが動かなくなります。だから、**プロジェクトごとに箱を分けます**。

- Node.js:\`node_modules\` がフォルダごとにできるので、自然に分かれる
- Python:自分で箱を作る。これが**仮想環境**(venv)

\`\`\`
python -m venv .venv          # 箱を作る
source .venv/bin/activate     # 箱に入る(Windowsは .venv\\Scripts\\activate)
pip install requests          # この箱の中にだけ入る
deactivate                    # 箱から出る
\`\`\`

箱は作り直せるので、GitHubには載せません。

## バージョン番号の読み方
\`2.4.1\` は、左から次の意味です。
- \`2\`:**メジャー**。使い方が変わり、今のコードが動かなくなるかもしれない
- \`4\`:**マイナー**。機能が増えた。今のコードは動くはず
- \`1\`:**パッチ**。不具合の修正

package.json の記号は、「どこまで新しくしてよいか」です。
- \`^2.4.1\`:2系の中なら新しくてよい(3.0.0 は入らない)
- \`~2.4.1\`:2.4系の中なら新しくてよい
- \`2.4.1\`:ぴったりこの版だけ

## 仮想環境を1行ずつ読む
Pythonを使わない人は、読むだけで大丈夫です。
~ python -m venv .venv :: \`.venv\` というフォルダに、新しい箱を作る
~ source .venv/bin/activate :: 箱に入る。打つ所の前に \`(.venv)\` と出る
~ pip install requests :: 部品を入れる。pip は、Python の npm のようなもの
~ deactivate :: 箱から出る

Pythonでは、使っている部品を \`requirements.txt\` に書いて共有します。package.json にあたるものです。
\`\`\`
pip freeze > requirements.txt
pip install -r requirements.txt
\`\`\`

## Node.js の版も分ける
部品だけでなく、Node.js そのものの版が違って困ることもあります。プロジェクトに \`.nvmrc\` というファイルを置いて版を書き、\`nvm\` という道具で切り替える方法があります。
\`\`\`
nvm install 22
nvm use 22
\`\`\`

## 範囲の練習
\`\`\`
指定      1.8.0  1.9.3  2.0.0
^1.8.0    ○      ○      ×
~1.8.0    ○      ×      ×
1.8.0     ○      ×      ×
\`\`\`

\`0.\` で始まるものは、まだ形が固まっていない版です。\`^0.3.1\` は 0.4.0 を含みません。

## 新しくするときの手順
1. 今の状態を commit しておく(いつでも戻れるように)
2. **1つずつ**更新する
3. テストを動かす
4. 問題なければ、また commit する

全部を一度に更新すると、どれが原因で壊れたのかわからなくなります。

## 依存関係の「木」
express を1つ入れただけなのに、\`node_modules\` にはたくさんのフォルダができます。express が使っている部品、その部品が使っている部品…とつながっているからです。このつながりを依存関係と言います。

## やってみよう
1. \`npm ls --all\` で、つながりのようすを見る
2. \`^2.4.1\` に入る版を、3つ考える
3. 自分の Node.js の版を \`node -v\` で確かめる

## 実務ではここまで見る
「自分のPCでは動く」をなくすには、**版をそろえる場所**を決めます。
\`\`\`
Node.js の版   .nvmrc / package.json の engines / Dockerfile
パッケージ      package-lock.json(必ず commit)
Python         uv.lock や requirements.txt(版まで書く)
OSの部品       Dockerfile
\`\`\`
3か所に書いた版が、少しずつずれていくのもよくある原因です。CIも同じ版で動かします。

Node.js は、偶数の長く支えられる版(LTS)を使います。支えが終わった版は、危ない穴が見つかっても直されません。終わる日を知り、早めに上げます。

! 一番左の数字が変わる更新は、そのまま入れずに、変更点の説明(Changelog や Migration guide)を読んでからにします。

? \`"^1.8.0"\` のとき、1.9.3 と 2.0.0。入ってよいのは?
= 1.9.3 だけです。2.0.0 はメジャーが変わるので入りません。

* 仮想環境は、プロジェクトごとの箱
* \`^\` は、一番左の数字が同じ範囲で新しくしてよい`);
lesson('b2-2c', `友だちに自分のアプリを見せようとコードを渡したら、パスワードまで一緒に渡していた。これを防ぐために、秘密や設定を別のファイルに分けておきます。

DBのパスワードや、使うポートの番号は、コードに直接書きません。**環境変数**として外から渡します。同じコードのまま、場所ごとに値を変えられ、秘密もコードに残りません。

## .env ファイル
手元で開発するときは、\`.env\` に書いておきます。

\`\`\`
# .env
API_KEY=abc-123
LIMIT=20
\`\`\`

\`名前=値\` を1行に1つです。Node.js なら、次のように読み込んで動かします。

\`\`\`
node --env-file=.env app.js
\`\`\`

## 読む
\`\`\`
const key = process.env.API_KEY;           // "abc-123"
const limit = Number(process.env.LIMIT);   // 20
\`\`\`

\`process\` は「今動いているこのプログラム」、\`env\` は environment(環境)の略です。

値は**いつも文字列**です。\`LIMIT\` は \`"20"\` なので、計算や比較に使うなら数に変えます。設定していない名前は undefined です。

\`\`\`
const port = process.env.PORT ?? 3000;     // なければ3000
\`\`\`

## 見本を共有する
\`.env\` は GitHub に載せません。でも、それだけだと、ほかの人は何を設定すればよいかわかりません。そこで、**名前だけの見本**を載せます。

\`\`\`
# .env.example
API_KEY=ここに自分のキー
LIMIT=20
\`\`\`

## 順番にやってみる
1. \`.gitignore\` に \`.env\` と書く(**最初に**)
2. \`.env\` を作り、\`API_KEY=abc-123\` と書く
3. \`app.js\` に \`console.log(process.env.API_KEY);\` と書く
4. \`node app.js\` → \`undefined\`(まだ読み込んでいない)
5. \`node --env-file=.env app.js\` → \`abc-123\`

毎回打つのは大変なので、package.json に登録しておきます。
\`\`\`
"scripts": {
  "dev": "node --watch --env-file=.env app.js"
}
\`\`\`

~ --watch :: ファイルを保存すると、自動で動かし直す
~ --env-file=.env :: .env を読み込む

## .env の書き方
- \`=\` の前後に空白を入れない
- 日本語や空白を含む値は \`"もり 食堂"\` と囲む
- \`#\` から後ろは説明

## 文字列であることの落とし穴
\`\`\`
const limit = "20";       // 環境変数の値は文字列
console.log(limit + 5);
console.log(Number(limit) + 5);
console.log("false" ? "動く" : "動かない");
=> 205
=> 25
=> 動く
\`\`\`

3つ目に注意してください。\`"false"\` は「空ではない文字」なので、条件としては true と同じ扱いです。

## 入れ忘れに、すぐ気づく
\`\`\`
const key = process.env.API_KEY;
if (!key) {
  console.error("API_KEY がありません。.env を確かめてください");
  process.exit(1);
}
\`\`\`

~ process.exit(1) :: プログラムを、失敗として終わらせる

始めに確かめておくと、あとで「なぜか認証に失敗する」と悩まずに済みます。

## 何を環境変数にする?
- する:パスワード、キー、接続先のURL、ポート番号
- しない:消費税率、1ページの件数の決まりなど、どこでも同じもの

## やってみよう
1. 上の5つの手順を試す
2. \`git status\` で、\`.env\` が出ないことを確かめる
3. \`.env.example\` を作る

## 実務ではここまで見る
設定で事故を起こさないための工夫です。
- **足りなければ、起動で止める**。初めの値をだまって使わない
- \`process.env.X || "本番の値"\` のように、コードに本番の値を書かない
- 名前は、何の、どの単位か:\`SESSION_TTL_MINUTES\`
- ログに \`process.env\` を丸ごと出さない

\`\`\`
function readPort(text) {
  const n = Number(text ?? "3000");
  if (!Number.isInteger(n) || n < 1 || n > 65535) throw new Error(\`PORT が正しくありません: \${text}\`);
  return n;
}
console.log(readPort(undefined), readPort("8080"));
try { readPort("80a"); } catch (e) { console.log(e.message); }
=> 3000 8080
=> PORT が正しくありません: 80a
\`\`\`
\`"false"\` は文字なので true 扱い、という落とし穴にも気をつけます。\`process.env.DEBUG === "true"\` と比べます。

! \`DEBUG=false\` も、文字列の \`"false"\` です。\`if (process.env.DEBUG)\` は、空でない文字列なので true 扱いになります。\`=== "true"\` で比べます。

? \`process.env.LIMIT + 5\` の結果は?
= \`"205"\` です。文字列なので、つながってしまいます。

* \`process.env.名前\` で読む。値は文字列
* 本物は \`.env\`(載せない)、見本は \`.env.example\``);
lesson('b2-3a', `いきなり大きなアプリを作るより、「自分が少し楽になる小さな道具」から始めると、力がつきます。計算、名前の変更、集計など、毎回手でしていることを、1つプログラムにしてみましょう。

画面がなくても、プログラムは作れます。ターミナルで動く小さなツールは、よい練習になります。

## 引数を受け取る
コマンドのあとに書いた文字は、\`process.argv\` という配列に入ります。

\`\`\`
node add.js 3 4
\`\`\`
\`\`\`
console.log(process.argv);
// [ '/usr/bin/node', '/app/add.js', '3', '4' ]
\`\`\`

先頭の2つは、**node の場所**と**ファイルの場所**です。自分で渡したものは**2番から**始まります。値は文字列なので、計算するなら数に変えます。

\`\`\`
const [a, b] = process.argv.slice(2).map(Number);
console.log(a + b);   // 7
\`\`\`

\`slice(2)\` は「2番目から後ろを取り出す」です。

## 文字のデータを、表として扱う
CSVは、行を改行で、項目をカンマで区切った文字のデータです。大きい区切りから順に分けます。

\`\`\`
const text = "東京,18\\n大阪,20\\n札幌,9";
const rows = text.split("\\n");
console.log(rows);
const data = rows.map(r => {
  const [city, temp] = r.split(",");
  return { city, temp: Number(temp) };
});
console.log(data[1]);
=> [ '東京,18', '大阪,20', '札幌,9' ]
=> { city: '大阪', temp: 20 }
\`\`\`

\`split("区切り")\` は、文字列を区切りで分けて、配列にします。

## 引数を1つずつ読む
~ node add.js 3 4 :: add.js に、3 と 4 を渡して動かす
~ process.argv :: 打った内容が、空白で区切られて配列になったもの
~ .slice(2) :: 2番から後ろ。自分で渡した分だけ
~ .map(Number) :: 1つずつ Number にかけて、数にする
~ const [a, b] = :: 1つ目を a、2つ目を b に入れる

## まちがった使い方に答える
\`\`\`
const [a, b] = process.argv.slice(2).map(Number);

if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error("使い方:node add.js 数 数");
  process.exit(1);
}
console.log(a + b);
\`\`\`

何も渡さずに動かすと、Number(undefined) で NaN になります。使い方を出してあげると、1か月後の自分が助かります。

## CSVの例を1つずつ読む
~ text.split("\\n") :: 改行で分けて、行の配列にする
~ rows.map(r => { … }) :: 1行ずつ、オブジェクトに変える
~ r.split(",") :: カンマで分けて ["大阪", "20"]
~ const [city, temp] = :: 順番に名前をつける
~ Number(temp) :: 文字の "20" を、数にする

## 完成形:平均を出す道具
\`\`\`
const text = "東京,18\\n大阪,20\\n札幌,10";
const temps = text.trim().split("\\n").map(r => Number(r.split(",")[1]));
const sum = temps.reduce((a, t) => a + t, 0);
console.log("件数", temps.length);
console.log("平均", sum / temps.length);
=> 件数 3
=> 平均 16
\`\`\`

\`text\` を \`readFile\` で読んだものに変えれば、本物のファイルで使えます。

## 作るときの進め方
1. 結果がどう出てほしいかを、先に書く
2. ファイルを読んで、そのまま表示する
3. 行に分けて、表示する
4. 計算する

1段ずつ \`console.log\` で確かめながら進めます。一気に書かないのがコツです。

## やってみよう
1. \`node hello.js はな\` で「はなさん、こんにちは」と出す
2. おこづかいのCSV(品物,金額)を作り、合計を出す
3. 一番高い買い物も出す

## 実務ではここまで見る
仕事の道具は、**ほかのプログラムからも使われます**。
- 結果は \`console.log\`(標準出力)、失敗や途中の知らせは \`console.error\`(標準エラー)
- 失敗したら、終わりの番号を0以外に:\`process.exitCode = 1\`。CIはこの番号で、成功か失敗かを決める
- データを変える道具には、\`--dry-run\`(試すだけ)をつける
- 途中で止まっても、もう一度動かして大丈夫にする

\`\`\`
対象: 1,240件
[試すだけ] 変更はしていません。実行するには --yes をつけてください
\`\`\`
この1行があるだけで、本番のデータを壊す事故が大きく減ります。

CSVは、値の中のカンマや改行(\`"東京, 港区"\`)で壊れます。\`split(",")\` ではなく、専用のライブラリを使います。

! ファイルの最後に改行があると、空の行が1つ余分にできます。\`text.trim().split("\\n")\` とすると防げます。

? \`node hi.js おはよう はな\` で、「はな」は何番?
= \`process.argv[3]\` です。2番が「おはよう」、3番が「はな」です。

* 自分の引数は \`process.argv[2]\` から
* 改行で行に、カンマで項目に分ける`);
lesson('b2-3b', `天気予報のアプリを作るとき、気温を自分で測る必要はありません。データを配っているサービスに頼めばよいのです。プログラムから、ほかのサービスの力を借りてみましょう。

サーバーのプログラムからも、\`fetch\` でほかのAPIを呼べます。天気、地図、翻訳など、いろいろなデータを使えます。

\`\`\`
const res = await fetch("https://api.example.com/holidays");
if (!res.ok) {
  throw new Error(\`取得に失敗(\${res.status})\`);
}
const holidays = await res.json();
console.log(holidays.length, "件");
\`\`\`

データを使う前に、必ず \`res.ok\` を確かめます。失敗の返事を成功だと思って進むと、ずっと後の行で、わかりにくいエラーになるからです。

## 回数の制限(レート制限)
多くのAPIには「1分に60回まで」のような決まりがあります。超えると **429 Too Many Requests** が返ります。窓口に全員で一度に押しかけないで、ということです。

対応は次のとおりです。
- 説明書で上限を調べる
- 1つずつ、間をあけて呼ぶ
- 一度取ったデータは、取っておいて使い回す

\`\`\`
const sleep = ms => new Promise(r => setTimeout(r, ms));

for (const id of ids) {
  await getOne(id);
  await sleep(1000);      // 1秒待つ
}
\`\`\`

\`Promise.all\` は全部を同時に始めるので、数が多いときは制限に当たりやすくなります。

## 1つずつ読む
~ await fetch("https://…") :: 相手のAPIに頼む。サーバーからなので、CORSの心配はない
~ if (!res.ok) :: 200番台でなければ
~ throw new Error(\`取得に失敗(\${res.status})\`) :: 番号つきで知らせて、ここで止める
~ await res.json() :: 返事をデータに変える

## 実際に動くもの
練習用のAPIで、試せます。
\`\`\`
// users.mjs
const res = await fetch("https://jsonplaceholder.typicode.com/users");
if (!res.ok) throw new Error(\`取得に失敗(\${res.status})\`);
const users = await res.json();

for (const u of users) {
  console.log(\`\${u.name}(\${u.address.city})\`);
}
\`\`\`
\`node users.mjs\` で動かします。\`.mjs\` という名前にすると、import や、外側での await が使えます。

## 説明書(ドキュメント)で見る所
1. URLとメソッド
2. 必要な引数(どの市? どの日?)
3. キーが必要か、どこにつけるか
4. 返事の例
5. 回数の制限と、使うときの決まり

## キーをつけて頼む
\`\`\`
const res = await fetch("https://api.example.com/weather?city=sapporo", {
  headers: { Authorization: \`Bearer \${process.env.WEATHER_KEY}\` },
});
\`\`\`
キーは \`.env\` に置きます。つけ方はAPIごとに違うので、説明書のとおりにします。

## 取ったものを、ファイルに残す
\`\`\`
import { writeFile } from "node:fs/promises";
await writeFile("users.json", JSON.stringify(users, null, 2), "utf8");
\`\`\`
開発中は、このファイルを読めば、何度も呼ばずに済みます。

## 返事が来ないとき
\`\`\`
const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
\`\`\`
「5秒待ってもだめなら、あきらめる」という指定です。ないと、ずっと待ち続けることがあります。

## やってみよう
1. \`users.mjs\` を動かす
2. メールアドレスも表示する
3. 結果をファイルに残し、次からはファイルを読む形に変える

## 実務ではここまで見る
外のAPIを使うスクリプトで、確かめておくことです。
- 1回の上限と、1日の上限。超えたら、どうなるか
- 全部で何ページあるか。次のページの印(\`next\`)が**なくなるまで**たどる
- 途中で止まったとき、続きから始められるか
- 試すための環境(サンドボックス)があるか

\`\`\`
for (let cursor = ""; cursor !== null; ) {
  const page = await getPage(cursor);
  await save(page.items);
  cursor = page.nextCursor ?? null;
}
\`\`\`
~ page.nextCursor ?? null :: 次がなければ終わる
~ await save(page.items) :: ページごとに保存。途中で止まっても、そこまでは残る

「最初の100件しか入っていなかった」は、とても多い不具合です。取った件数と、相手の言う全体の件数を比べます。

! 練習のときも、同じAPIを短い間に何度も呼ばないようにします。結果をファイルに保存しておくと安心です。

? 429が返ってきた直後に、すぐ同じリクエストを送り直すと?
= また429になりやすく、ひどいと止められることもあります。少し待ってから、もう一度試します。

* 使う前に res.ok
* 429は頼みすぎ。間をあけて、少しずつ`);
lesson('b3-1a', `いよいよサーバーを作ります。前に、Node.js だけで小さなサーバーを動かしました。ページが増えると、「どのURLが来たか」を調べる if 文だらけになります。そこを整理してくれるのが Express です。

**Express**は、Node.jsでサーバーを作るための、定番のフレームワークです。

\`\`\`
import express from "express";
const app = express();

app.get("/menu", (req, res) => {
  res.send("本日のおすすめはカレーです");
});

app.listen(3000);   // 3000番の窓口で待つ
\`\`\`

## ルーティング
「**このメソッド**で、**このURL**に来たら、**この処理**」という対応づけのことです。電話の交換手が、用件を聞いて担当につなぐのに似ています。

- \`req\`(request):届いた注文の内容
- \`res\`(response):返事をするための道具

\`app.post\`、\`app.patch\`、\`app.delete\` もあります。同じ \`/menu\` でも、メソッドが違えば別のルートです。

## 変わる部分
\`\`\`
app.get("/menu/:name", (req, res) => {
  res.send(req.params.name + "のページ");
});
\`\`\`

\`:name\` には、何が来ても当てはまります。

## 上から順に探す
Expressは、登録した順に見ていき、**最初に合ったもの**を動かします。\`/menu/:name\` を先に書いて、あとから \`/menu/today\` を書くと、\`/menu/today\` に来ても「name が today」だと思われ、上が動いてしまいます。

**決まった文字が先、変わる部分があとに**書きます。

## 最初の一歩
\`\`\`
mkdir cafe-api
cd cafe-api
npm init -y
npm install express
\`\`\`
package.json に \`"type": "module"\` を足して、\`app.js\` に例のコードを書きます。
\`\`\`
node --watch app.js
\`\`\`
ブラウザで \`http://localhost:3000/menu\` を開くと、「本日のおすすめはカレーです」と出ます。

## 1つずつ読む
~ import express from "express"; :: 部品を取り込む
~ const app = express(); :: アプリを1つ作る。ここに決まりを足していく
~ app.get( :: GET で
~ "/menu", :: \`/menu\` に来たら
~ (req, res) => { … } :: この関数を動かす
~ res.send("…") :: 文字を返す
~ app.listen(3000); :: 3000番の窓口を開いて、待つ

DOMの \`addEventListener("click", 関数)\` と、よく似た形です。「起きたら、これをして」と先に頼んでおきます。

## ルートを増やす
\`\`\`
app.get("/", (req, res) => {
  res.send("ようこそ");
});

app.get("/menu/today", (req, res) => {
  res.send("今日はカレー");
});

app.get("/menu/:name", (req, res) => {
  res.send(\`\${req.params.name}のページ\`);
});
\`\`\`

\`/menu/cake\` を開くと「cakeのページ」、\`/menu/today\` を開くと「今日はカレー」です。today を先に書いているので、正しく動きます。

## 出てきやすい困りごと
- \`Cannot GET /men\` → そのURLのルートがない。つづりを確かめる
- \`EADDRINUSE\` → 3000番をもう使っている。前のサーバーが動いたままなので、\`Ctrl + C\` で止める
- \`Cannot use import statement\` → \`"type": "module"\` がない

## 変更が反映されない?
サーバーは、始めたときのコードで動き続けます。\`--watch\` をつけないなら、直すたびに止めて、もう一度動かします。

## やってみよう
1. 上の3つのルートを動かす
2. \`/hello/:name\` で「〇〇さん、こんにちは」と返す
3. \`today\` のルートを \`:name\` の下に移し、結果がどう変わるか見る

## 実務ではここまで見る
ルートの並びで、不具合が起きます。
\`\`\`
app.get("/users/:id", …);
app.get("/users/me", …);      // 届かない。"me" が :id と見なされる
\`\`\`
**決まった文字の道を、先に**書きます。

- 道の名前は、そろえる:複数形、小文字、\`-\` でつなぐ(\`/order-items\`)
- どこにも合わないときの404も、JSONで返す
- \`/health\` を用意する。見張りや公開の仕組みが「動いているか」を確かめるため。DBまで見るかは分けて考える
- 終わるときは、受付を閉じてから、残りを終わらせる(グレースフルシャットダウン)。公開のたびに、途中のお願いを切らないため

! コードを直したのに変わらないときは、サーバーを再起動していないことがあります。\`node --watch app.js\` なら、自動で再起動します。

? \`app.get("/menu", …)\` だけがあるとき、POST で \`/menu\` に送ると?
= 合うルートがないので、404 が返ります。

* メソッド+URL → 処理
* 決まった文字のルートを先に書く`);
lesson('b3-1b', `お店で注文を受けるとき、「何番テーブル」「辛さ」「品物」を聞き分けますね。サーバーも、届いたお願いの中から、必要な情報を正しい場所から取り出します。

届いたデータは、**どこに入っているか**で取り出し方が変わります。

\`\`\`
PATCH /shops/7/seats?notify=yes
Content-Type: application/json

{ "count": 4 }
\`\`\`
\`\`\`
app.use(express.json());

app.patch("/shops/:shopId/seats", (req, res) => {
  req.params.shopId;   // "7"    URLの :名前 の部分
  req.query.notify;    // "yes"  ? の後ろ
  req.body.count;      // 4      送られた中身
});
\`\`\`

- \`params\`:**どれを**(番号など)
- \`query\`:**どんなふうに**(条件、ページ)
- \`body\`:**中身のデータ**

params と query の値は、いつも文字列です。

## body には準備がいる
ボディは、ただの文字の並びで届きます。それをJSONとして読み、\`req.body\` に入れてくれるのが、次の1行です。

\`\`\`
app.use(express.json());
\`\`\`

これがないと \`req.body\` は undefined です。上から順に動くので、**ルートより前に**書きます。

さらに、送る側が \`Content-Type: application/json\` をつけていないと、JSONだと気づいてもらえません。

## 1つずつ読む
~ PATCH /shops/7/seats?notify=yes :: 7番の店の、席の数を変えて。知らせもして
~ app.use(express.json()); :: JSONの中身を読めるようにする準備
~ "/shops/:shopId/seats" :: shopId の所には、何が来てもよい
~ req.params.shopId :: URLに書かれた "7"
~ req.query.notify :: \`?\` の後ろの "yes"
~ req.body.count :: 送られた中身の 4

## 確かめるための道具
ブラウザで開くだけでは、GETしか試せません。POST や PATCH を試すには、次のどれかを使います。
- \`curl\`(ターミナル)
- VS Code の拡張機能「REST Client」や「Thunder Client」
- 「Postman」などのアプリ

\`\`\`
curl -X POST http://localhost:3000/echo \\
  -H "Content-Type: application/json" \\
  -d '{"name":"はな"}'
\`\`\`

~ -X POST :: メソッド
~ -H "…" :: ヘッダー
~ -d '…' :: 送る中身(data)
~ 行の終わりの \\ :: 次の行に続く、という印

Windowsの PowerShell では、書き方が少し違います。Git Bash で打つのが簡単です。

## 何が届いたか、丸ごと見るルート
練習に便利です。
\`\`\`
app.post("/echo", (req, res) => {
  console.log(req.query, req.body);
  res.json({ query: req.query, body: req.body });
});
\`\`\`

## 数にするのを忘れない
\`\`\`
const id = Number(req.params.shopId);
if (!Number.isInteger(id)) {
  return res.status(400).json({ error: "番号が正しくありません" });
}
\`\`\`
\`/shops/abc\` のように、数ではないものが来ることもあります。

## 空っぽのときに調べる順番
\`req.body\` が undefined のとき、
1. \`app.use(express.json())\` があるか
2. ルートより**上**にあるか
3. 送る側に \`Content-Type\` があるか

## やってみよう
1. \`/echo\` を作り、curl で送ってみる
2. \`-H\` の行を消して送り、違いを見る
3. \`/search?word=花&page=2\` を受け取り、2つの値を返すルートを作る

## 実務ではここまで見る
届く値は、**思った型とは限りません**。
- \`?tag=a\` は文字、\`?tag=a&tag=b\` は**配列**。\`.trim()\` で止まる
- \`?page=abc\`、\`?page=-1\`、\`?page=1e9\`
- body が空、JSONではない、とても大きい

\`\`\`
app.use(express.json({ limit: "100kb" }));

const Query = z.object({
  page: z.coerce.number().int().min(1).default(1),
  q: z.string().trim().max(100).default(""),
});
const { page, q } = Query.parse(req.query);
\`\`\`
~ limit :: 大きすぎる中身を断る。サーバーのメモリを守る
~ z.coerce.number() :: 文字を数にしてから調べる

\`req.query\` は、新しい Express では直接書きかえられません。確かめた結果を、別の変数で使います。

! 受け取った値は、まちがいや悪意が混ざっているかもしれません。どれも、そのまま信じずに調べてから使います。

? \`/search?word=花\` の「花」は、どこから取り出す?
= \`req.query.word\` です。\`?\` の後ろにあるからです。

* \`:名前\` は params、\`?\` の後ろは query、中身は body
* body には express.json() を、ルートより前に`);
lesson('b3-1c', `注文を聞いたら、必ず何か返事をします。「できました」「それは売り切れです」「すみません、機械が壊れました」。サーバーの返事も、中身と番号の2つで伝えます。

返事は \`res\` を使って返します。

- \`res.json(データ)\`:JSONで返す
- \`res.send("文字")\`:文字などを返す
- \`res.status(番号)\`:ステータスコードを決める。後ろに続けて書ける
- \`res.sendStatus(204)\`:番号だけを返す

\`\`\`
app.post("/reviews", (req, res) => {
  const review = saveReview(req.body);
  res.status(201).json(review);
});
\`\`\`

何も書かなければ 200 です。新しく作ったときは **201** にし、できたもの(サーバーがつけた id も入っている)を返すと、画面側がすぐに使えます。

## 返事は1回だけ
1つのリクエストに返せるのは1回です。2回返そうとすると、\`Cannot set headers after they are sent\` というエラーになります。

気をつけたいのは、\`res.json()\` は**関数を終わらせない**ことです。返事を送ったあとも、次の行へ進みます。

\`\`\`
app.delete("/reviews/:id", (req, res) => {
  if (!isOwner(req)) {
    return res.status(403).json({ error: "消せるのは本人だけです" });
  }
  remove(req.params.id);
  res.sendStatus(204);
});
\`\`\`

\`return\` をつけて、そこで関数を終わらせます。もし return がなければ、403を返したあとに**削除まで進んで**しまいます。

## 1つずつ読む
~ const review = saveReview(req.body); :: 送られた中身を保存し、できたものを受け取る
~ res.status(201) :: 番号を「作りました」にする
~ .json(review); :: できたものをJSONにして、送る

\`res.status(201)\` は \`res\` を返すので、続けて \`.json( )\` と書けます。

## 削除の例を、2つの場合で追いかける
本人ではないとき:
1. \`!isOwner(req)\` が true
2. 403 を返す
3. \`return\` で関数が終わる。\`remove\` は動かない

本人のとき:
1. if の中は飛ばす
2. \`remove\` で消す
3. 204 を返す

## 返事が2回になる例
\`\`\`
app.get("/items/:id", (req, res) => {
  const item = find(req.params.id);
  if (!item) {
    res.status(404).json({ error: "ありません" });
  }
  res.json(item);   // item がなくても、ここに来てしまう
});
\`\`\`
\`\`\`
Error: Cannot set headers after they are sent to the client
\`\`\`
「もう返事を送ったのに、また送ろうとしています」という意味です。404 の前に \`return\` をつけて直します。

## 返す形をそろえる
\`\`\`
成功: { "id": 3, "text": "おいしい" }
失敗: { "error": "text は必須です" }
\`\`\`
失敗のときは、いつも \`error\` に理由を入れる、と決めておくと、画面側は1つのやり方で扱えます。

## 出してはいけないもの
データベースから取ったものを、そのまま返さないようにします。
\`\`\`
const { passwordHash, ...safe } = user;
res.json(safe);
\`\`\`

~ { passwordHash, ...safe } :: passwordHash だけを取り分け、残りを safe に入れる

## やってみよう
1. 番号で1件を返すルートを作り、ないときは404にする
2. わざと \`return\` を消して、エラーの文を読む
3. curl に \`-i\` をつけて動かし、番号とヘッダーを見る

## 実務ではここまで見る
**DBの行を、そのまま返さない**のが基本です。
\`\`\`
const toUser = (row) => ({ id: row.id, name: row.name });
res.json(toUser(row));
\`\`\`
\`res.json(row)\` だと、あとで \`password_hash\` や \`phone\` の列が足されたとき、気づかないうちに外へ出ます。

- 出す項目を選ぶ関数を、1つ通す
- 作ったときは、201 と作ったもの、\`Location\` ヘッダー
- 大きな一覧は、必ず件数をしぼる
- 日付は \`2026-05-01T03:00:00Z\` の形にそろえる

返す形は、使う人との約束です。変えるときの手順は「使う人を壊さずに変える」で学びます。

! 逆に、どこでも返事をしていない道があると、ブラウザは待ち続けます。すべての道で、ちょうど1回返すようにします。

? \`res.status(404);\` だけを書いたら、返事は届く?
= 届きません。status は番号を決めるだけです。\`.json()\` や \`.end()\` などで送ります。

* 作ったら 201 と、できたデータ
* 途中で返すときは \`return res…\``);
lesson('b3-2a', `ここまでの「受け取る」「返す」を組み合わせると、もうアプリの裏側が作れます。メモを題材に、作る・読む・変える・消すの4つをそろえましょう。

ほとんどのアプリは、データに対する4つの操作でできています。頭文字をとって**CRUD(クラッド)**と言います。

- **C**reate 作る → \`POST /memos\` → 201
- **R**ead 読む → \`GET /memos\`、\`GET /memos/4\` → 200
- **U**pdate 変える → \`PATCH /memos/4\` → 200
- **D**elete 消す → \`DELETE /memos/4\` → 204

SNSの投稿も、買い物かごも、よく見るとこの4つです。

## 小さな例
\`\`\`
let memos = [];
let nextId = 1;

app.post("/memos", (req, res) => {
  const memo = { id: nextId++, text: req.body.text };
  memos.push(memo);
  res.status(201).json(memo);
});

app.get("/memos", (req, res) => res.json(memos));

app.delete("/memos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!memos.some(m => m.id === id)) return res.sendStatus(404);
  memos = memos.filter(m => m.id !== id);
  res.sendStatus(204);
});
\`\`\`

id は**サーバーがつけます**。送る側に任せると、重なることがあるからです。

**204** は「成功した。でも返す中身はない」です。消したものは、もう返せないので、よく使われます。

## 作る(POST)を1つずつ読む
~ let memos = []; :: データを入れる配列。まずはデータベースの代わり
~ let nextId = 1; :: 次につける番号
~ { id: nextId++, text: req.body.text } :: 今の番号を使ったあと、1増やす
~ memos.push(memo); :: 配列に足す
~ res.status(201).json(memo); :: 番号のついたメモを返す

## 消す(DELETE)を1つずつ読む
~ Number(req.params.id) :: URLの "4" を、数の 4 にする
~ memos.some(m => m.id === id) :: その番号のものが、1つでもあるか
~ return res.sendStatus(404) :: なければ、ここで終わる
~ memos.filter(m => m.id !== id) :: その番号以外を残す

## 残りの2つ:1件を読む、変える
\`\`\`
app.get("/memos/:id", (req, res) => {
  const memo = memos.find(m => m.id === Number(req.params.id));
  if (!memo) return res.sendStatus(404);
  res.json(memo);
});

app.patch("/memos/:id", (req, res) => {
  const memo = memos.find(m => m.id === Number(req.params.id));
  if (!memo) return res.sendStatus(404);
  if (req.body.text !== undefined) memo.text = req.body.text;
  res.json(memo);
});
\`\`\`

「探す → なければ404 → する → 返す」。1件を扱うルートは、いつもこの形です。

## 順番に試す
\`\`\`
curl -X POST localhost:3000/memos -H "Content-Type: application/json" -d '{"text":"牛乳"}'
curl localhost:3000/memos
curl -X PATCH localhost:3000/memos/1 -H "Content-Type: application/json" -d '{"text":"豆乳"}'
curl -X DELETE localhost:3000/memos/1 -i
curl localhost:3000/memos/1 -i
\`\`\`
最後は 404 になるはずです。

## 気をつける所
\`{ ...req.body }\` を丸ごと保存すると、送る側が \`id\` まで決められてしまいます。使う項目だけを、名前で取り出します。

## やってみよう
1. 4つの操作が全部できるサーバーを作る
2. メモに \`done\`(完了)を足し、PATCH で変えられるようにする
3. サーバーを再起動して、データがどうなるか見る

## 実務ではここまで見る
CRUDの見本が動いたあと、仕事ではここまで決めます。
- **PATCH で変えてよい項目**を決める。\`req.body\` を丸ごと渡すと、\`role\` や \`user_id\` まで変えられる
- 消すとき、本当に消すのか、消した印(\`deleted_at\`)をつけるのか
- 消した親の、子はどうするか(注文のある会員を消したら?)
- だれが、いつ変えたかを残すか

\`\`\`
const { title, body } = req.body;              // 変えてよいものだけ取り出す
await repo.update(id, req.user.id, { title, body });
\`\`\`

消した印の方式は、戻せるのが利点ですが、**全部の検索に「消していないもの」の条件が要ります**。忘れると、消したはずのものが出てきます。

! どれを変えるか、消すかは URL で伝えます(\`/memos/4\`)。\`DELETE /memos\` だと、全部を消す意味になりかねません。

? 「4番のメモの文だけを直す」は?
= \`PATCH /memos/4\` に、\`{ "text": "新しい文" }\` を送ります。

* 作る POST、読む GET、変える PATCH / PUT、消す DELETE
* 消すときは、番号をURLに入れる`);
lesson('b3-2b', `検索結果が1万件あっても、画面に出るのは最初の20件ほどです。残りは「次へ」を押したときに取りに行きます。サーバー側では、「何件目から、何件分」を計算して返します。

データが1万件になっても全部返していたら、サーバーも通信も画面も重くなります。本を1ページずつめくるように、**分けて返す**のがページネーションです。

\`\`\`
GET /photos?page=2&limit=50&place=海&sort=new
\`\`\`

- \`page\`、\`limit\`:何ページ目を、何件ずつ
- \`place\`:絞り込み
- \`sort\`:並べ替え

## 何件飛ばすか(offset)
1ページ50件のとき、
- 1ページ目:0件飛ばす
- 2ページ目:50件飛ばす
- 5ページ目:200件飛ばす

「自分より前のページ数 × 件数」なので、式は \`(page - 1) * limit\` です。

\`\`\`
const photos = Array.from({ length: 9 }, (_, i) => i + 1);
const page = 2, limit = 4;
const start = (page - 1) * limit;
console.log(photos.slice(start, start + limit));
=> [ 5, 6, 7, 8 ]
\`\`\`

DBなら \`LIMIT 4 OFFSET 4\` にあたります。

## 上限を決める
\`?limit=1000000\` と送られたら、分けた意味がありません。最大を決めて、超えたら切りつめます。

\`\`\`
const limit = Math.min(Number(req.query.limit) || 20, 100);
\`\`\`

「指定がなければ20、多くても100」という意味です。

順番は **絞り込む → 並べる → 切り取る** です。先に切り取ると、そのページの中だけの絞り込みになってしまいます。

## 1つずつ読む
~ Array.from({ length: 9 }, (_, i) => i + 1) :: 1〜9の配列を作る、練習用の道具
~ const page = 2, limit = 4; :: 2ページ目、4件ずつ
~ (page - 1) * limit :: 前のページの分、4件を飛ばす
~ photos.slice(4, 8) :: 4番から、8番の手前まで。5枚目から8枚目

\`\`\`
1ページ目 [1 2 3 4]
2ページ目 [5 6 7 8]  ← 4件飛ばして、4件
3ページ目 [9]
\`\`\`

## ルートにする
\`\`\`
app.get("/photos", (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 20, 100);

  let list = photos;
  if (req.query.place) list = list.filter(p => p.place === req.query.place);
  list = list.toSorted((a, b) => b.takenAt.localeCompare(a.takenAt));

  const start = (page - 1) * limit;
  res.json({
    items: list.slice(start, start + limit),
    total: list.length,
    page,
  });
});
\`\`\`

~ Number(…) || 1 :: 数にできなければ(NaN なら)1にする
~ Math.max(…, 1) :: 0やマイナスが来ても、1にする
~ list.filter(…) :: 指定があるときだけ、しぼる
~ localeCompare :: 文字どうしの前後を比べる。日付の文字を、新しい順に並べている
~ total: list.length :: しぼったあとの、全体の件数

## 何ページあるか
\`\`\`
const total = 45, limit = 20;
console.log(Math.ceil(total / limit));
=> 3
\`\`\`
45÷20=2.25 なので、切り上げて3ページです。\`Math.ceil\` は切り上げの命令です。

## 並べ替えの指定に注意
\`sort\` に来た文字を、そのままデータベースの命令に入れてはいけません。使ってよい名前を、先に決めておきます。
\`\`\`
const allowed = { new: "taken_at DESC", old: "taken_at ASC" };
const order = allowed[req.query.sort] ?? allowed.new;
\`\`\`

## やってみよう
1. 30件のデータを作り、ページごとに返すルートを作る
2. \`?page=0\`、\`?page=abc\`、\`?limit=9999\` を送って、壊れないか確かめる
3. 最後の次のページを頼むと、何が返るか見る

## 実務ではここまで見る
並べ替えとページ分けの、見落としやすい点です。
\`\`\`
ORDER BY created_at DESC, id DESC
LIMIT 20 OFFSET 20
\`\`\`
~ , id DESC :: 同じ時刻の行の順番を、必ず決める。ないと、ページをめくったとき同じものが2回出たり、抜けたりする

- \`limit\` に上限をつける。\`?limit=1000000\` で止まらないように
- 並べ替えの列は、**許した一覧**から選ぶ。文字をそのままSQLに入れない
- 後ろのページほど遅くなる。深くまで見る画面は、カーソル方式に
- 全体の件数を数えるのも重い。「次があるか」だけなら、21件取って、21件目があるかを見る

! 全体の件数(total)も一緒に返すと、画面側が「全12ページ」と表示できます。

? 1ページ10件で、7ページ目。何件飛ばす?
= 60件です。(7 - 1) × 10 で計算します。

* offset = (page - 1) * limit
* 件数には上限をつける`);
lesson('b3-2c', `前のレッスンのメモは、サーバーを止めると消えてしまいました。残るようにするには、データベースに入れます。まだデータベースを学んでいなくても大丈夫。ここでは「**あとで入れかえやすい形**」を身につけます。

練習では、配列に入れるのが簡単です。でも、配列は**メモリ**という、プログラムが動いている間だけの机の上にあります。サーバーを再起動すると、机は片付けられ、中身は全部消えます。

残したいデータは、机ではなく**引き出し**、つまりデータベース(DB)に入れます。

## 置きかえやすく作る
最初から「データの出し入れ」だけを、関数に分けておきます。

\`\`\`
// store.js
const notes = [];
export async function findNotes()      { return notes; }
export async function insertNote(text) {
  const note = { id: notes.length + 1, text };
  notes.push(note);
  return note;
}
\`\`\`
\`\`\`
// ルート側
app.get("/notes", async (req, res) => {
  res.json(await findNotes());
});
\`\`\`

ルート側は、配列なのかDBなのかを知りません。DBに変えるときは、store.js の**中身だけ**を書きかえます。

\`\`\`
export async function findNotes() {
  const r = await db.query("SELECT id, text FROM notes");
  return r.rows;
}
\`\`\`

DBとのやり取りは時間がかかるので、最初から \`async\` にしておくと、呼ぶ側を直さずに済みます。

## どこで変わる?
\`\`\`
前:  ルート → 配列
後:  ルート → データベース
\`\`\`
ルートの中に \`memos.push( … )\` と直接書いていると、全部のルートを書きかえることになります。間に、出し入れ係を1人立てます。
\`\`\`
ルート → 出し入れ係(store.js) → 配列 または データベース
\`\`\`

## 1つずつ読む
~ export async function findNotes() :: 「一覧をください」に答える係
~ return notes; :: 今は、配列をそのまま返すだけ
~ export async function insertNote(text) :: 「これを足して」に答える係
~ await findNotes() :: ルート側。中身が何かは気にしない

## データベース版を1つずつ読む
~ db.query("SELECT …") :: データベースに「一覧をください」と頼む
~ await :: 返事を待つ
~ r.rows :: 結果の行が、オブジェクトの配列で入っている

返ってくる形が同じなので、ルートは1文字も変えずに済みます。

## 足すほうも
\`\`\`
export async function insertNote(text) {
  const r = await db.query(
    "INSERT INTO notes (text) VALUES ($1) RETURNING id, text",
    [text]
  );
  return r.rows[0];
}
\`\`\`

~ $1 と [text] :: 値を、命令とは別に渡す(安全のため。あとのレッスンでくわしく)
~ RETURNING id, text :: 足した行を、番号つきで返してもらう
~ r.rows[0] :: 1行だけなので、先頭を取り出す

## SQLite なら、すぐ試せる
新しい Node.js には、ファイル1つで動くデータベースが入っています。
\`\`\`
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("notes.db");
db.exec("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT)");
db.prepare("INSERT INTO notes (text) VALUES (?)").run("牛乳");
console.log(db.prepare("SELECT * FROM notes").all());
\`\`\`
準備なしで、「消えないデータ」を体験できます。

## やってみよう
1. メモのサーバーを、\`store.js\` に分ける形に直す
2. 同じように動くことを確かめる
3. 余裕があれば、中身を SQLite に変えて、再起動しても残ることを見る

## 実務ではここまで見る
DBにつなぐとき、本番で初めて困る点です。
- 接続は**使い回す**(プール)。お願いのたびにつなぐと、上限に届いて全員が止まる
- 返し忘れに注意。\`client = await pool.connect()\` なら、\`finally\` で \`client.release()\`
- 時間切れを決める(つなぐまで、SQLの実行)
- DBが数秒いなくなっても、戻ったら自動で動き出すか

\`\`\`
const pool = new Pool({ connectionString, max: 10, connectionTimeoutMillis: 3000 });
\`\`\`
サーバーが4台、それぞれ10本なら、合計40本です。DB側の上限を超えないようにします。

BEGIN から COMMIT までは、**同じ1本**で行います。\`pool.query("BEGIN")\` では、次の命令が別の1本に行くことがあり、まとまりません。

! サーバーを複数台に増やしたときも、配列だと台ごとに中身が違ってしまいます。DBなら、同じものを見られます。

? 開発中、コードを保存するたびにデータが消えます。なぜ?
= 自動で再起動しているからです。配列はそのたびに空に戻ります。

* 配列のデータは、再起動で消える
* 読み書きを関数に分けておけば、中身だけ直せばよい`);
lesson('b3-3a', `入力欄に「星は1〜5」と書いてあっても、999を送ってくる人はいます。いたずらかもしれないし、画面のまちがいかもしれません。届いたものを確かめるのは、サーバーの大切な仕事です。

**バリデーション**は、受け取った値が正しい形かを調べることです。

## 画面のチェックだけでは足りない
画面のコードは、使う人のブラウザで動きます。開発者ツールで書きかえることも、画面を使わずに、ターミナルから直接送ることもできます。

\`\`\`
curl -X POST http://localhost:3000/reviews \\
  -H "Content-Type: application/json" -d '{"stars": 9999}'
\`\`\`

- 画面のチェック:**使いやすさ**のため。すぐに気づける
- サーバーのチェック:**安全**のため。最後の守り

両方必要で、省けないのはサーバー側です。

## 何を調べる?
- あるか(必須)
- 型は合っているか
- 範囲や長さ
- 形(メールアドレス、日付など)

\`\`\`
const { stars } = req.body;
if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
  return res.status(400).json({ error: "stars は1〜5の整数です" });
}
\`\`\`

\`||\` は左から調べ、1つでも true になったら、右は見ません。だから**型を先に**調べます。文字列なら、先に \`typeof x !== "string"\` を書いておけば、undefined に \`.trim()\` を呼んで止まることがありません。

## 1つずつ読む
~ const { stars } = req.body; :: 送られた中身から、星の数を取り出す
~ !Number.isInteger(stars) :: 整数ではない
~ || stars < 1 :: または、1より小さい
~ || stars > 5 :: または、5より大きい
~ return res.status(400)… :: どれかに当てはまれば、理由を返して終わる

\`!\` は「ではない」です。「正しくない条件」を並べていることに注意してください。

## なぜ型が先?
\`\`\`
console.log("3" < 1, "3" > 5);
console.log(Number.isInteger("3"));
=> false false
=> false
\`\`\`

文字の \`"3"\` は、大きさの比較だけだと通り抜けてしまいます。先に「整数か」を見ておけば止められます。

## 文字の調べ方
\`\`\`
function checkName(name) {
  if (typeof name !== "string") return "name は文字で送ってください";
  const v = name.trim();
  if (v === "") return "name は必須です";
  if (v.length > 50) return "name は50文字までです";
  return null;
}
console.log(checkName(undefined));
console.log(checkName("   "));
console.log(checkName("はな"));
=> name は文字で送ってください
=> name は必須です
=> null
\`\`\`

\`null\` を「問題なし」の印にしています。

## まとめて知らせる
1つずつ返すと、直しては送り、直しては送りになります。全部まとめて返すと親切です。
\`\`\`
const errors = {};
if (checkName(req.body.name)) errors.name = checkName(req.body.name);
if (!Number.isInteger(req.body.stars)) errors.stars = "stars は整数です";
if (Object.keys(errors).length > 0) return res.status(400).json({ errors });
\`\`\`

## Zod を使う
フォームで学んだ Zod は、サーバーでも使えます。
\`\`\`
const schema = z.object({
  name: z.string().trim().min(1).max(50),
  stars: z.number().int().min(1).max(5),
});
const result = schema.safeParse(req.body);
if (!result.success) return res.status(400).json({ errors: result.error.issues });
const review = result.data;   // 調べ終わった、安全な形
\`\`\`

## やってみよう
次のものを送り、正しく断れるか確かめましょう。
1. 中身が空の \`{}\`
2. \`{"stars": "3"}\`、\`{"stars": 0}\`、\`{"stars": 3.5}\`
3. とても長い名前

## 実務ではここまで見る
チェックは、2種類に分けると整理できます。
1. **形**:文字か、長さ、範囲 → 入口(ミドルウェアやZod)で → 400
2. **決まり**:在庫がある、期限の前、自分のもの → 仕事の層(サービス)で → 409 や 404

\`\`\`
const Body = z.object({
  title: z.string().trim().min(1).max(100),
  count: z.number().int().min(1).max(99),
}).strict();
\`\`\`
~ .strict() :: 決めていない項目が来たら、断る

- 上限を必ずつける。長さの上限がない文字は、攻撃にも事故にも使われる
- 調べた**あとの値**(空白を除いたもの)を使う。調べる前のものを使うと意味がない
- 最後の守りは、DBの制約(NOT NULL、CHECK、UNIQUE)

! 長さの**上限**を忘れがちです。100万文字の名前が来たらどうなるか、も考えます。

? 「年齢は0以上の整数」をエラーにする条件は?
= \`!Number.isInteger(age) || age < 0\` です。

* 守りの本番は、サーバー側
* 型 → 中身 の順に調べる`);
lesson('b3-3b', `「注文できませんでした」とだけ言われたら困りますね。売り切れなのか、住所が抜けているのか、お店の機械の故障なのか。理由がわかれば、次にすることが決まります。番号は、そのための合図です。

エラーのときも 200 を返して、中に「失敗」と書くAPIがあります。すると、受け取る側は毎回中身を読まないとわかりません。**番号で伝える**と、\`res.ok\` だけで見分けられます。

## どれを返す?
- 項目が足りない、形が違う → **400**
- ログインしていない → **401**
- 許可がない → **403**
- その番号のものがない → **404**
- すでに登録されているメールアドレス → **409**(ぶつかった)
- こちらのプログラムの問題 → **500**

## 400番台:直し方を伝える
頼んだ側が直せるので、**何を直せばよいか**を書きます。

\`\`\`
res.status(400).json({ error: "date は 2026-01-31 の形で書いてください" });
\`\`\`

「不正な入力です」だけでは、どこを直すのかわかりません。

## 500番台:中身は見せない
こちらの問題なので、使う人には直せません。しかも、エラーの詳しい内容には、ファイルの場所やSQLなど、**攻撃の手がかり**が入っています。

- 使う人へ:「うまくいきませんでした。時間をおいてお試しください」
- サーバーのログへ:エラーの全文とスタックトレース

## 選び方の流れ
\`\`\`
ログインが必要で、まだ?         → 401
ログインしているが、許可がない?  → 403
その番号のものがない?           → 404
送られた形がおかしい?           → 400
すでにあるものとぶつかる?       → 409
自分のコードの問題?             → 500
どれでもない(うまくいった)     → 200 / 201 / 204
\`\`\`

## 1つのルートの中で使い分ける
\`\`\`
app.post("/members", async (req, res) => {
  const { email } = req.body;
  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "email の形を確かめてください" });
  }
  if (await findByEmail(email)) {
    return res.status(409).json({ error: "このメールアドレスは登録済みです" });
  }
  res.status(201).json(await createMember(email));
});
\`\`\`

まちがいを上から順に断っていき、最後まで来たら成功です。「うまくいく道」が一番下に、まっすぐ残ります。

## 画面側は、こう使う
\`\`\`
if (res.status === 409) showError("登録済みです。ログインしますか?");
else if (res.status === 400) showError((await res.json()).error);
else if (!res.ok) showError("時間をおいて、もう一度お試しください");
\`\`\`

番号が正しいから、画面も正しい案内ができます。

## よい文、もう一歩の文
- もう一歩:「不正な入力です」
- よい:「date は 2026-01-31 の形で書いてください」

「何が」「どうなっていればよいか」を入れます。

## 500 で見せてはいけないもの
\`\`\`
× { "error": "ER_NO_SUCH_TABLE: Table 'shop.usres' doesn't exist" }
○ { "error": "問題が起きました。時間をおいてお試しください" }
\`\`\`
上の文からは、使っているデータベースや、表の名前までわかってしまいます。

## 422 という番号
「形は正しいが、中身がおかしい」ときに \`422\` を使うAPIもあります。\`400\` にまとめてもかまいません。大事なのは、APIの中で**そろっている**ことです。

## やってみよう
次の場面の番号を考えましょう。
1. 予約の日付が過去だった
2. 退会した人のページを開こうとした
3. 一般の会員が、管理者用の一覧を頼んだ
4. データベースが止まっていた

(1は400、2は404、3は403、4は500)

## 実務ではここまで見る
迷いやすい番号の選び方です。
\`\`\`
形がおかしい                       400
ログインしていない                  401
ログイン済みだが、してはいけない    403(あることを隠すなら 404)
見つからない                       404
重なり、先に変えられた、在庫なし    409
回数が多すぎる                      429
こちらの不具合                      500
相手のサービスが失敗                502 / 503 / 504
\`\`\`
チームで**同じ場面には同じ番号**を返すことが、正しさと同じくらい大切です。表にして、API仕様書に載せます。

検索の結果が0件なのは、404 ではなく \`200\` と空の配列です。「探すことには成功した」からです。1件を番号で指定して、ないときが 404 です。

! 入力まちがいで 500 が返るのは、チェックが抜けている合図です。本当は 400 を返す所です。

? 存在しない注文番号 \`/orders/99999\` を開かれたら?
= 404 です。頼み方の形は正しく、そのものがないからです。

* 項目が足りないなら 400 と、直し方
* 500 の詳しい内容は、ログにだけ残す`);
lesson('b3-3c', `ルートが20個あると、エラーの処理も20回書くことになります。書き忘れたルートだけ、サーバーが黙ったままになるかもしれません。最後に1つ、全部を受け止める網を張っておきます。

すべてのルートに try...catch と 500 の返事を書くのは大変で、書き忘れも出ます。Expressでは、エラーを**1か所で**受け取れます。

\`\`\`
app.get("/books", async (req, res) => {
  res.json(await findBooks());   // ここで失敗しても…
});

// 全部のルートのあとに
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({
    error: status < 500 ? err.message : "問題が起きました",
  });
});
\`\`\`

## 引数は4つ
普通のミドルウェアは3つ(req, res, next)、エラー用は先頭に \`err\` がついて4つです。Expressは、**引数の数**を数えて見分けています。\`next\` を使わなくても省けません。省くと、普通のミドルウェアだと思われます。

## 一番後ろに置く
Expressは上から順に進み、エラーが起きると、**それより下にある**エラー用の処理を探します。川の下流に置いた網のようなものです。上流に置いても、すくえません。

Express 5 では、async の関数の中で起きたエラーも、自動で届きます。Express 4 では、自分で \`next(err)\` を呼ぶ必要があります。

## 流れを追いかける
\`\`\`
GET /books → findBooks() が失敗(データベースが止まっていた)
   ↓ エラーが投げられる
   ↓ 下にある、普通のルートは飛ばす
エラー用の処理 (err, req, res, next)
   → ログに残して、500 を返す
\`\`\`

## 1つずつ読む
~ app.use((err, req, res, next) => :: 引数が4つなので、エラー用
~ console.error(err); :: 自分のために、くわしく残す
~ err.status ?? 500 :: エラーに番号がついていればそれ、なければ500
~ status < 500 ? err.message : "問題が起きました" :: 400番台なら理由を伝え、500番台なら中身は見せない

## 番号つきのエラーを作る
\`\`\`
class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
\`\`\`

~ extends Error :: 普通のエラーをもとにして、新しい種類を作る
~ super(message) :: もとのエラーの準備を、先にしてもらう
~ this.status = status :: 番号も覚えておく

使う側は、とても短くなります。
\`\`\`
app.get("/books/:id", async (req, res) => {
  const book = await findBook(req.params.id);
  if (!book) throw new AppError(404, "本が見つかりません");
  res.json(book);
});
\`\`\`

\`throw\` すれば、あとは網がすくって、404 と文を返してくれます。

## 全体の並べ方
\`\`\`
app.use(express.json());          // 1. 準備
app.get("/books", …);             // 2. ルート
app.use((req, res) => {           // 3. どれにも合わない
  res.status(404).json({ error: "そのURLはありません" });
});
app.use((err, req, res, next) => { … });  // 4. エラー
\`\`\`

上から順に通るので、この順番に意味があります。

## 返事を送り始めたあとのエラー
すでに返事を送り始めていると、もう番号は変えられません。\`if (res.headersSent) return next(err);\` を最初に書いておくと、その場合は Express にまかせられます。

## やってみよう
1. \`/boom\` で \`throw new Error("わざと")\` とするルートを作る
2. 画面には「問題が起きました」、ターミナルには「わざと」と出ることを確かめる
3. \`next\` を消して、どう変わるか見る

## 実務ではここまで見る
エラーハンドラーに集めると、次のことを**1か所**で守れます。
\`\`\`
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) logger.error({ err, requestId: req.id });
  res.status(status).json({
    code: err.code ?? "INTERNAL",
    message: status >= 500 ? "問題が起きました" : err.message,
    requestId: req.id,
  });
});
\`\`\`
~ status >= 500 のときだけ error で記録 :: 400や404まで通知すると、大事なものが埋もれる
~ requestId :: 使う人から聞ければ、ログをすぐ探せる

DBのエラー(同じメールの登録など)は、意味のある番号に直します。PostgreSQL なら \`err.code === "23505"\` が「重なり」なので、409にします。

! すべてのルートの後ろ、エラー用の前に \`app.use((req, res) => res.status(404).json(…))\` を置くと、どのURLにも合わなかったときの返事も用意できます。

? エラー用の処理を書いたのに、動きません。確かめる2つは?
= 引数が4つあるかと、ルートより後ろに書いてあるかです。

* 引数は (err, req, res, next) の4つ
* すべてのルートより後ろに置く`);
lesson('b3-4a', `どのルートでも必要な仕事があります。「だれが来たか記録する」「ログインしているか確かめる」。同じコードを20か所に書くかわりに、通り道に1つ置けば済みます。

**ミドルウェア**は、リクエストがルートに着くまでに通る**関所**です。ログを残す、JSONを読む、ログインを確かめるなど、共通の仕事をします。

\`\`\`
リクエスト → ログ → JSONを読む → ログイン確認 → ルート
\`\`\`

\`\`\`
app.use((req, res, next) => {
  req.startedAt = Date.now();
  next();                       // 次の関所へどうぞ
});
\`\`\`

## 関所ですることは、2つに1つ
- \`next()\` を呼んで、**次に通す**
- \`res\` で返事をして、**そこで止める**

どちらもしないと、リクエストは関所に立ちつくし、ブラウザはくるくる待ち続けます。

## 一部のルートだけに
\`app.use\` は全部に効きます。特定のルートだけなら、間にはさみます。

\`\`\`
function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "管理者専用です" });
  }
  next();
}

app.get("/news", showNews);                    // だれでも
app.delete("/news/:id", adminOnly, deleteNews); // 管理者だけ
\`\`\`

左から順に通ります。adminOnly が止めれば、deleteNews は動きません。

## 1つずつ読む
~ app.use( … ) :: すべてのお願いが通る場所に、関数を置く
~ (req, res, next) => :: 3つ目の next が、「次へ進んで」の合図
~ req.startedAt = Date.now(); :: お願いに、メモをつける。あとの処理で読める
~ next(); :: 次へ渡す

\`express.json()\` も、実はミドルウェアです。中身を読んで \`req.body\` につけ、\`next()\` を呼んでいます。

## 記録をつけるミドルウェア
\`\`\`
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(req.method, req.url, res.statusCode, \`\${Date.now() - start}ms\`);
  });
  next();
});
\`\`\`
\`\`\`
GET /memos 200 3ms
POST /memos 400 1ms
\`\`\`

~ res.on("finish", …) :: 返事を送り終わったら、これをして

## ログインを確かめるミドルウェア
\`\`\`
function requireLogin(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "ログインしてください" });
  }
  next();
}

app.get("/mypage", requireLogin, (req, res) => { … });
\`\`\`

\`requireLogin\` を1つ足すだけで、守られたルートになります。名前が、そのまま説明になっています。

## 通るようすを、文字で見る
\`\`\`
app.use((req, res, next) => { console.log("1番"); next(); });
app.use((req, res, next) => { console.log("2番"); next(); });
app.get("/", (req, res) => { console.log("ルート"); res.send("OK"); });
\`\`\`
\`/\` を開くと「1番 → 2番 → ルート」と出ます。1番の \`next()\` を消すと、「1番」だけが出て、ブラウザは待ち続けます。

## 場所をしぼる
\`app.use("/admin", requireLogin)\` と書くと、\`/admin\` から始まるURLだけに効きます。

## やってみよう
1. 上の「1番、2番」を動かして、\`next()\` を消してみる
2. 記録をつけるミドルウェアを、メモのサーバーに足す
3. 「お休み中」と503を返すミドルウェアを作る(\`next()\` を呼ばない例)

## 実務ではここまで見る
並べる順番が、そのまま守りの順番になります。
\`\`\`
app.use(requestId);
app.use(logger);
app.use(helmet());          // 安全のためのヘッダー
app.use(cors({ origin: allowed }));
app.use(express.json({ limit: "100kb" }));
app.use(session);
app.use("/admin", requireAdmin);
app.use(routes);
app.use(notFound);
app.use(errorHandler);
\`\`\`
- ログインの確認を、守りたいルートより**後ろ**に書くと、素通りになる
- 1つずつつける形は、つけ忘れが起きる。\`/api\` 全体を守り、公開するものだけを外に出すほうが安全
- 重いこと(DBの検索など)を、全部のお願いにさせない

「ログインなしで呼べるルートの一覧」をテストで確かめておくと、足したときのもれに気づけます。

! 並び順が大切です。ログイン確認より**前**に書いたルートは、確認なしで通れてしまいます。

? 返事が返らず、エラーも出ません。ミドルウェアのどこを疑う?
= \`next()\` の書き忘れです。if の片方の道だけ抜けていることもあります。

* next() で通すか、res で返すか
* 特定のルートだけなら、URLと処理の間にはさむ`);
lesson('b3-4b', `\`app.js\` が300行になると、直したい所を探すだけで疲れてしまいます。フロントエンドで「関数を小さく分ける」を学びました。サーバーでは、ファイルごと役割で分けます。

小さいうちは1つのファイルで十分です。増えてきたら、**役割**で分けます。よくある3つの分け方です。

- **ルート**:URLと処理の対応。受け取って、返す
- **サービス**:計算や決まり(「会員は1割引」など)
- **データアクセス**:DBの読み書き

レストランなら、ルートがホール係、サービスが料理人、データアクセスが倉庫番です。ホール係は味付けをせず、倉庫番はお客さんと話しません。

\`\`\`
// routes/orders.js
app.post("/orders", async (req, res) => {
  res.status(201).json(await placeOrder(req.body));
});

// services/orders.js
export async function placeOrder({ itemId, count, member }) {
  const item = await findItem(itemId);
  const total = discount(item.price * count, member);
  return insertOrder({ itemId, count, total });
}
export function discount(price, member) {
  return member ? price * 0.9 : price;
}

// db/orders.js
export async function insertOrder(order) { /* SQL */ }
\`\`\`

## いいこと
- DBを別のものに変えても、直すのは \`db\` の中だけ
- \`discount\` は、サーバーもDBもなしでテストできる
- 決まりが1か所にあるので、どのルートから使っても同じ結果

## 注文が通る道
\`\`\`
POST /orders { itemId: 5, count: 2 }
  ↓
routes    受け取る。中身を取り出して、サービスに渡す
  ↓
services  品物を調べ、合計を計算する
  ↓
db        注文を書き込む
  ↑
services  できた注文を返す
  ↑
routes    201 と一緒に返事をする
\`\`\`

## 1つずつ読む
~ res.status(201).json(await placeOrder(req.body)) :: ルート。計算はせず、頼むだけ
~ findItem(itemId) :: サービスが、倉庫番に「5番をください」
~ discount(item.price * count, member) :: 会員なら1割引き
~ insertOrder({ … }) :: 倉庫番に「これをしまって」

## フォルダの例
\`\`\`
src/
  app.js            全体をつなぐ
  routes/
    orders.js
    items.js
  services/
    orders.js
  db/
    client.js       データベースへの接続
    orders.js
    items.js
\`\`\`

## ルートを別のファイルにする
\`\`\`
// routes/items.js
import { Router } from "express";
const router = Router();

router.get("/", async (req, res) => res.json(await findItems()));
router.get("/:id", async (req, res) => { … });

export default router;
\`\`\`
\`\`\`
// app.js
import items from "./routes/items.js";
app.use("/items", items);
\`\`\`

~ Router() :: 小さなアプリのようなもの。ルートをまとめられる
~ app.use("/items", items) :: \`/items\` から始まるものは、このファイルにまかせる

だから \`routes/items.js\` の中の \`"/"\` は \`/items\`、\`"/:id"\` は \`/items/5\` を表します。

## 分け方に迷ったら
- \`req\` や \`res\` が出てくる → ルート
- SQLが出てくる → db
- どちらもなく、計算や判断をしている → サービス

## 進め方
1. まず1つのファイルで、動くものを作る
2. データの出し入れを \`db\` に出す
3. ルートを \`routes\` に出す
4. 計算が増えてきたら \`services\` を作る

一度に全部しないで、1つ動かすごとに確かめます。

## やってみよう
1. メモのサーバーの、ルートを \`routes/memos.js\` に移す
2. データの出し入れを \`db/memos.js\` に移す
3. 前と同じ curl で、同じ結果になるか確かめる

## 実務ではここまで見る
分け方の目的は、見た目ではなく「**変えるときに、触る場所が少ない**」ことです。
\`\`\`
features/
  orders/   routes.js  service.js  repo.js  orders.test.js
  users/    routes.js  service.js  repo.js
\`\`\`
役割ごと(\`routes/\`、\`services/\`)に分ける方法と、機能ごとに分ける方法があります。大きくなるほど、機能ごとのほうが、直す範囲が1つのフォルダに収まります。

- routes:受け取り、確かめ、返す。HTTPの話はここまで
- service:決まり。\`req\` や \`res\` を知らない
- repo:SQL

service が \`req\` を受け取っていたら、分け方を見直す合図です。HTTPなしで、定期の処理やテストから呼べる形にします。

! 最初から細かく分けすぎると、かえって迷子になります。1つのファイルが長くて探しにくくなったら、分けどきです。

? 「予約は30日先まで」という決まりは、どこに書く?
= サービスです。画面やURLが変わっても、同じ決まりを使えます。

* ルート、サービス、データアクセスに分ける
* 計算や決まりはサービスに`);
lesson('b3-5a', `フロントエンドとバックエンドが、ついにつながります。自分で作った画面から、自分で作ったサーバーに保存する。この1往復ができたら、もうWebアプリの作り手です。

画面から、自分で作ったAPIを使ってみましょう。

## 送るときの3点セット
\`\`\`
const res = await fetch("/api/reviews", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ stars: 4, text: "おいしい" }),
});
\`\`\`

- \`method\`:書かないと GET になる
- \`headers\`:「JSONを送ります」という送り状
- \`body\`:中身。オブジェクトのままではなく、**文字列にして**渡す

\`body: { stars: 4 }\` とそのまま渡すと、\`"[object Object]"\` という文字が送られてしまいます。

## 成功したら、画面も合わせる
サーバーに保存しただけでは、画面の一覧は変わりません。方法は2つです。

\`\`\`
if (!res.ok) { setError("保存できませんでした"); return; }
const saved = await res.json();
setReviews([...reviews, saved]);   // 1. 返ってきたものを足す
// または
await loadReviews();               // 2. 一覧を取り直す
\`\`\`

足すのは、入力した値ではなく**返ってきたデータ**です。サーバーがつけた \`id\` や日時が入っているので、すぐに編集や削除もできます。

## 全体の流れ
\`\`\`
[画面]  入力して「送る」を押す
   ↓ fetch(POST)
[サーバー] 受け取る → 調べる → 保存する
   ↓ 201 と、できたデータ
[画面]  一覧に1件足す
\`\`\`

## 画面側を全部書くと
\`\`\`
<form id="form">
  <label for="text">感想</label>
  <input id="text" name="text">
  <button>送る</button>
</form>
<p id="error" role="alert"></p>
<ul id="list"></ul>
\`\`\`
\`\`\`
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  error.textContent = "";
  try {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: form.elements.text.value }),
    });
    if (!res.ok) throw new Error("保存できませんでした");
    addToList(await res.json());
    form.reset();
  } catch (e) {
    error.textContent = e.message;
  }
});
\`\`\`

~ event.preventDefault(); :: ページの読み込み直しを止める
~ form.elements.text.value :: \`name="text"\` の欄に、打たれた文字
~ if (!res.ok) throw … :: 400や500なら、catch へ飛ぶ
~ addToList( … ) :: 返ってきたデータで、li を1つ作って足す
~ form.reset(); :: 入力欄を空に戻す

## 同じサーバーから画面も配る
一番簡単なつなぎ方です。
\`\`\`
app.use(express.static("public"));
\`\`\`
\`public\` フォルダに \`index.html\` を入れておくと、\`http://localhost:3000/\` で画面が開きます。画面もAPIも同じ場所なので、CORSの問題も起きません。

## 開いたときに、一覧を出す
\`\`\`
async function loadReviews() {
  const res = await fetch("/api/reviews");
  if (!res.ok) return;
  for (const r of await res.json()) addToList(r);
}
loadReviews();
\`\`\`

## うまくいかないときの調べ方
1. Network で、送られたか、番号はいくつか
2. Payload に、思ったものが入っているか
3. サーバーのターミナルに、エラーが出ていないか

「画面 → 通信 → サーバー」の順に見ます。

## やってみよう
1. \`public\` に画面を置き、メモのサーバーとつなぐ
2. 追加と一覧を動かす
3. 「削除」ボタンをつける(DELETE を送り、成功したら li を消す)

## 実務ではここまで見る
つなぐ部分は、**1つのファイルに集めます**。
\`\`\`
// api.js
export const listMemos = (page) => api(\`/memos?page=\${page}\`);
export const createMemo = (data) => api("/memos", { method: "POST", body: JSON.stringify(data) });
\`\`\`
画面からは \`listMemos(1)\` と呼ぶだけ。URLが変わっても、直すのは1か所です。

- 401 が返ったら、ログインへ案内する動きも、ここに1つだけ
- 保存のあと、サーバーが返した値で画面を直す。サーバーが空白を除いたり、番号をつけたりしているため
- 作っている途中でAPIがまだなら、返事の形を先に決め、にせの返事(MSW)で進める

画面とAPIで別の人が作るときは、最初の30分で「返事の見本」を決めるのが一番効きます。

! 送信中はボタンを \`disabled\` にしておくと、連打で2件できるのを防げます。

? 送ったのに、サーバーの req.body が空です。画面側で確かめるのは?
= \`Content-Type\` のヘッダーと、\`JSON.stringify\` です。Network の Payload で、実際に送ったものも見ます。

* method・headers・body の3点セット
* 成功したら、返ってきたデータで画面を更新`);
lesson('b3-5b', `React(Vite)で画面を作ると、画面は5173番、APIは3000番のように、別々に動きます。すると、前に学んだCORSエラーが出ます。設定は一度だけなので、落ち着いて進めましょう。

開発中は、画面(Vite)とAPIを別々のポートで動かすので、オリジンが違い、CORSエラーになります。解決の道は2つです。

## 1. API側で許可する
\`\`\`
import cors from "cors";
app.use(cors({ origin: "http://localhost:8080" }));
\`\`\`

\`origin\` には、**画面のほう**のオリジンを書きます。

## 2. プロキシを使う
プロキシは「代理」です。Viteに、APIへの取り次ぎを頼みます。

\`\`\`
// vite.config.js
export default {
  server: { proxy: { "/api": "http://localhost:4000" } },
};
\`\`\`

\`\`\`
ブラウザ → Vite(8080)→ API(4000)
\`\`\`

ブラウザから見ると、話している相手はずっとViteだけです。**同じオリジン**なので、CORSの出番がありません。Viteとサーバーの間は、ブラウザではないので制限がありません。

fetch は \`"/api/reviews"\` のように、ホストなしで書きます。

ただし、これは**開発用のサーバー**の機能です。公開するときは、API側で許可するか、同じドメインで配るようにします。

## Cookieを使うとき
ログインのCookieを別のオリジンへ送るには、両側に設定が必要です。
- 画面:\`fetch(url, { credentials: "include" })\`
- API:\`cors({ origin: "https://自分のサイト", credentials: true })\`

このとき、許可の相手を \`*\`(だれでも)にはできません。どのサイトからでも、ログイン中の人として操作できては危ないからです。

## どちらを選ぶ?
- 画面もAPIも自分で作っている → **プロキシ**が簡単
- 公開後も、画面とAPIが別のドメイン → **API側で許可**が必要

## プロキシの設定を1つずつ読む
~ server: { … } :: 開発用サーバーの設定
~ proxy: { … } :: 取り次ぎの決まり
~ "/api": "http://localhost:4000" :: \`/api\` から始まるお願いは、4000番へ渡す

\`\`\`
fetch("/api/reviews")
  → http://localhost:5173/api/reviews(ブラウザから見た相手)
  → http://localhost:4000/api/reviews(Vite が取り次ぐ)
\`\`\`

URLはそのまま渡るので、API側のルートも \`/api/reviews\` にしておきます。設定を変えたら、\`npm run dev\` を動かし直します。

## 2つを同時に動かす
ターミナルを2つ開きます。
\`\`\`
# ターミナル1
cd server
npm run dev
\`\`\`
\`\`\`
# ターミナル2
cd client
npm run dev
\`\`\`

ブラウザで開くのは、**画面のほう**(5173)です。

## cors の設定を1つずつ読む
~ import cors from "cors"; :: \`npm install cors\` で入れた部品
~ app.use(cors({ origin: "…" })); :: この場所からのお願いを、許可する印をつける

ルートより**上**に書きます。

公開先と手元の、両方を許可したいときは、配列で渡せます。
\`\`\`
app.use(cors({ origin: ["http://localhost:5173", "https://my-app.example.com"] }));
\`\`\`
実際のアプリでは、環境変数から読むと、場所ごとに変えられます。

## credentials って何?
普通、別のオリジンへの fetch には、Cookie がつきません。\`credentials: "include"\` は「Cookie も一緒に送って」という意味です。API側も \`credentials: true\` で「受け取ります」と答える必要があります。片方だけでは動きません。

## 502 や ECONNREFUSED が出たら
プロキシは動いているけれど、その先の**APIが止まっています**。ターミナル1を見て、サーバーが動いているか、ポート番号が合っているかを確かめます。

## やってみよう
1. プロキシを設定し、React の画面からメモを出す
2. APIのサーバーを止めて、どんなエラーが出るか見る
3. プロキシを消して、わざとCORSエラーを出し、\`cors\` で直す

## 実務ではここまで見る
本番では、画面とAPIを**同じオリジン**にまとめるのが、一番もめません。
\`\`\`
https://example.com/       → 画面
https://example.com/api/   → API(Nginx などで振り分け)
\`\`\`
CORSも、Cookieの難しい設定も要らなくなります。

分けるなら、
- 許すオリジンは、環境変数の一覧で。\`*\` と Cookie は一緒に使えない
- 別のサイト(ドメインが違う)でCookieを使うには \`SameSite=None; Secure\` が要り、ブラウザが止めることも増えている
- \`app.example.com\` と \`api.example.com\` は、オリジンは違うが**同じサイト**。\`SameSite=Lax\` のまま使える
- Vite のプロキシは開発中だけ。本番には自分で用意する

! \`http://localhost:8080/\` のように、最後に \`/\` をつけると一致しません。オリジンにパスは入りません。

? 公開したら、急にCORSエラーになりました。開発中は平気だったのに、なぜ?
= プロキシは開発中しか働かないからです。API側で、公開したサイトのオリジンを許可します。

* プロキシなら、ブラウザから見て同じオリジン
* 許可するのは、自分のサイトだけ`);

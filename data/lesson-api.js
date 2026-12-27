// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('b2-1a', `サーバーのプログラムも、文法の土台は同じです。変数・条件分岐・繰り返し・関数を組み合わせて作ります。ここでは **Node.js**(ブラウザの外でJavaScriptを動かすもの)を例にします。\`node ファイル名\` で動きます。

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

! \`min = 0\` から始めると、全部が0より大きいとき、答えがずっと0になります。先頭の値から始めましょう。

? \`fee(13)\` はいくら?
= 600 です。\`13 < 13\` は false なので、2つ目の条件にも当てはまりません。

* return したら、そこで終わり
* 境目の数は、式に入れて確かめる`);
lesson('b2-1b', `データの入れ物は、使い分けが大切です。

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

! \`new\` を忘れて \`Wallet("りく")\` と呼ぶと、エラーになります。

? \`Object.keys({}).length\` は?
= 0 です。キーが1つもないからです。空かどうかを調べるときに使えます。

* 順番ならリスト、名前で引くなら辞書
* クラスは設計図、new で実物を作る`);
lesson('b2-1c', `Node.js では、ファイルを読み書きできます。ブラウザのJavaScriptにはできなかったことです。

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

! writeFile は、確認なしに上書きします。大事なファイルで試す前に、コピーを取りましょう。

? 毎日の気温を、1つのファイルにためていきたい。どちらを使う?
= \`appendFile\` です。writeFile だと、毎日前の日の分が消えます。

* 文字として読むなら "utf8"
* writeFile は上書き、appendFile は追記`);
lesson('b2-1d', `エラーは、怒られているのではなく、**場所と理由を書いた手紙**です。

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

! \`e.message\` だけを残すと、場所がわかりません。\`e\` をそのまま渡すと、スタックトレースも出ます。

? \`user.address.city\` で「reading 'city'」のエラー。undefined なのはどれ?
= \`user.address\` です。\`.city\` を読もうとした、その左側がありませんでした。

* 1行目で理由、自分のファイルの行番号で場所
* catch を空にしない`);
lesson('b2-2a', `npm の続きです。サーバー側でも、同じように外部のパッケージを使います。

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

! \`npm install\` を、プロジェクトの外のフォルダで打つと、関係ない場所に入ってしまいます。先に pwd で確かめましょう。

? 友だちと同じバージョンでそろえたい。何を共有すればよい?
= \`package.json\` と \`package-lock.json\` です。\`node_modules\` は渡さず、それぞれが入れます。

* 開発だけの道具は \`-D\`
* lock は正確な版の記録。GitHubに載せる`);
lesson('b2-2b', `## プロジェクトごとに分ける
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

! 一番左の数字が変わる更新は、そのまま入れずに、変更点の説明(Changelog や Migration guide)を読んでからにします。

? \`"^1.8.0"\` のとき、1.9.3 と 2.0.0。入ってよいのは?
= 1.9.3 だけです。2.0.0 はメジャーが変わるので入りません。

* 仮想環境は、プロジェクトごとの箱
* \`^\` は、一番左の数字が同じ範囲で新しくしてよい`);
lesson('b2-2c', `DBのパスワードや、使うポートの番号は、コードに直接書きません。**環境変数**として外から渡します。同じコードのまま、場所ごとに値を変えられ、秘密もコードに残りません。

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

! \`DEBUG=false\` も、文字列の \`"false"\` です。\`if (process.env.DEBUG)\` は、空でない文字列なので true 扱いになります。\`=== "true"\` で比べます。

? \`process.env.LIMIT + 5\` の結果は?
= \`"205"\` です。文字列なので、つながってしまいます。

* \`process.env.名前\` で読む。値は文字列
* 本物は \`.env\`(載せない)、見本は \`.env.example\``);
lesson('b2-3a', `画面がなくても、プログラムは作れます。ターミナルで動く小さなツールは、よい練習になります。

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

! ファイルの最後に改行があると、空の行が1つ余分にできます。\`text.trim().split("\\n")\` とすると防げます。

? \`node hi.js おはよう はな\` で、「はな」は何番?
= \`process.argv[3]\` です。2番が「おはよう」、3番が「はな」です。

* 自分の引数は \`process.argv[2]\` から
* 改行で行に、カンマで項目に分ける`);
lesson('b2-3b', `サーバーのプログラムからも、\`fetch\` でほかのAPIを呼べます。天気、地図、翻訳など、いろいろなデータを使えます。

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

! 練習のときも、同じAPIを短い間に何度も呼ばないようにします。結果をファイルに保存しておくと安心です。

? 429が返ってきた直後に、すぐ同じリクエストを送り直すと?
= また429になりやすく、ひどいと止められることもあります。少し待ってから、もう一度試します。

* 使う前に res.ok
* 429は頼みすぎ。間をあけて、少しずつ`);
lesson('b3-1a', `**Express**は、Node.jsでサーバーを作るための、定番のフレームワークです。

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

! コードを直したのに変わらないときは、サーバーを再起動していないことがあります。\`node --watch app.js\` なら、自動で再起動します。

? \`app.get("/menu", …)\` だけがあるとき、POST で \`/menu\` に送ると?
= 合うルートがないので、404 が返ります。

* メソッド+URL → 処理
* 決まった文字のルートを先に書く`);
lesson('b3-1b', `届いたデータは、**どこに入っているか**で取り出し方が変わります。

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

! 受け取った値は、まちがいや悪意が混ざっているかもしれません。どれも、そのまま信じずに調べてから使います。

? \`/search?word=花\` の「花」は、どこから取り出す?
= \`req.query.word\` です。\`?\` の後ろにあるからです。

* \`:名前\` は params、\`?\` の後ろは query、中身は body
* body には express.json() を、ルートより前に`);
lesson('b3-1c', `返事は \`res\` を使って返します。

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

! 逆に、どこでも返事をしていない道があると、ブラウザは待ち続けます。すべての道で、ちょうど1回返すようにします。

? \`res.status(404);\` だけを書いたら、返事は届く?
= 届きません。status は番号を決めるだけです。\`.json()\` や \`.end()\` などで送ります。

* 作ったら 201 と、できたデータ
* 途中で返すときは \`return res…\``);
lesson('b3-2a', `ほとんどのアプリは、データに対する4つの操作でできています。頭文字をとって**CRUD(クラッド)**と言います。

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

! どれを変えるか、消すかは URL で伝えます(\`/memos/4\`)。\`DELETE /memos\` だと、全部を消す意味になりかねません。

? 「4番のメモの文だけを直す」は?
= \`PATCH /memos/4\` に、\`{ "text": "新しい文" }\` を送ります。

* 作る POST、読む GET、変える PATCH / PUT、消す DELETE
* 消すときは、番号をURLに入れる`);
lesson('b3-2b', `データが1万件になっても全部返していたら、サーバーも通信も画面も重くなります。本を1ページずつめくるように、**分けて返す**のがページネーションです。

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

! 全体の件数(total)も一緒に返すと、画面側が「全12ページ」と表示できます。

? 1ページ10件で、7ページ目。何件飛ばす?
= 60件です。(7 - 1) × 10 で計算します。

* offset = (page - 1) * limit
* 件数には上限をつける`);
lesson('b3-2c', `練習では、配列に入れるのが簡単です。でも、配列は**メモリ**という、プログラムが動いている間だけの机の上にあります。サーバーを再起動すると、机は片付けられ、中身は全部消えます。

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

! サーバーを複数台に増やしたときも、配列だと台ごとに中身が違ってしまいます。DBなら、同じものを見られます。

? 開発中、コードを保存するたびにデータが消えます。なぜ?
= 自動で再起動しているからです。配列はそのたびに空に戻ります。

* 配列のデータは、再起動で消える
* 読み書きを関数に分けておけば、中身だけ直せばよい`);
lesson('b3-3a', `**バリデーション**は、受け取った値が正しい形かを調べることです。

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

! 長さの**上限**を忘れがちです。100万文字の名前が来たらどうなるか、も考えます。

? 「年齢は0以上の整数」をエラーにする条件は?
= \`!Number.isInteger(age) || age < 0\` です。

* 守りの本番は、サーバー側
* 型 → 中身 の順に調べる`);
lesson('b3-3b', `エラーのときも 200 を返して、中に「失敗」と書くAPIがあります。すると、受け取る側は毎回中身を読まないとわかりません。**番号で伝える**と、\`res.ok\` だけで見分けられます。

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

! 入力まちがいで 500 が返るのは、チェックが抜けている合図です。本当は 400 を返す所です。

? 存在しない注文番号 \`/orders/99999\` を開かれたら?
= 404 です。頼み方の形は正しく、そのものがないからです。

* 項目が足りないなら 400 と、直し方
* 500 の詳しい内容は、ログにだけ残す`);
lesson('b3-3c', `すべてのルートに try...catch と 500 の返事を書くのは大変で、書き忘れも出ます。Expressでは、エラーを**1か所で**受け取れます。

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

! すべてのルートの後ろ、エラー用の前に \`app.use((req, res) => res.status(404).json(…))\` を置くと、どのURLにも合わなかったときの返事も用意できます。

? エラー用の処理を書いたのに、動きません。確かめる2つは?
= 引数が4つあるかと、ルートより後ろに書いてあるかです。

* 引数は (err, req, res, next) の4つ
* すべてのルートより後ろに置く`);
lesson('b3-4a', `**ミドルウェア**は、リクエストがルートに着くまでに通る**関所**です。ログを残す、JSONを読む、ログインを確かめるなど、共通の仕事をします。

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

! 並び順が大切です。ログイン確認より**前**に書いたルートは、確認なしで通れてしまいます。

? 返事が返らず、エラーも出ません。ミドルウェアのどこを疑う?
= \`next()\` の書き忘れです。if の片方の道だけ抜けていることもあります。

* next() で通すか、res で返すか
* 特定のルートだけなら、URLと処理の間にはさむ`);
lesson('b3-4b', `小さいうちは1つのファイルで十分です。増えてきたら、**役割**で分けます。よくある3つの分け方です。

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

! 最初から細かく分けすぎると、かえって迷子になります。1つのファイルが長くて探しにくくなったら、分けどきです。

? 「予約は30日先まで」という決まりは、どこに書く?
= サービスです。画面やURLが変わっても、同じ決まりを使えます。

* ルート、サービス、データアクセスに分ける
* 計算や決まりはサービスに`);
lesson('b3-5a', `画面から、自分で作ったAPIを使ってみましょう。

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

! 送信中はボタンを \`disabled\` にしておくと、連打で2件できるのを防げます。

? 送ったのに、サーバーの req.body が空です。画面側で確かめるのは?
= \`Content-Type\` のヘッダーと、\`JSON.stringify\` です。Network の Payload で、実際に送ったものも見ます。

* method・headers・body の3点セット
* 成功したら、返ってきたデータで画面を更新`);
lesson('b3-5b', `開発中は、画面(Vite)とAPIを別々のポートで動かすので、オリジンが違い、CORSエラーになります。解決の道は2つです。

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

! \`http://localhost:8080/\` のように、最後に \`/\` をつけると一致しません。オリジンにパスは入りません。

? 公開したら、急にCORSエラーになりました。開発中は平気だったのに、なぜ?
= プロキシは開発中しか働かないからです。API側で、公開したサイトのオリジンを許可します。

* プロキシなら、ブラウザから見て同じオリジン
* 許可するのは、自分のサイトだけ`);

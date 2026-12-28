// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f2-1a', `プログラムは、値を覚えておきながら進みます。「合計はいくつ」「名前は何」を覚えておくために、値に名札をつけたものが変数です。

**変数**は、値に名前をつけて取っておく箱です。

- \`const\`:あとで入れ直せない箱
- \`let\`:あとで入れ直せる箱

\`\`\`
const shop = "花屋";
let stock = 10;
stock = 9;          // let なので入れ直せる
console.log(shop, stock);
=> 花屋 9
\`\`\`

\`const\` の箱に入れ直そうとすると、エラーで止まります。まず \`const\` で書き、入れ直す必要が出たときだけ \`let\` に変えるのがおすすめです。どこで値が変わるのかが、読む人にわかりやすくなります。

## 値の種類(型)
- 数値:\`10\`、\`3.5\`
- 文字列:\`"花屋"\`(引用符で囲む)
- 真偽値:\`true\` / \`false\`
- \`undefined\`:まだ値がない、\`null\`:「ない」とわざと入れた

## 数字に見える文字列
引用符がつくと、\`"10"\` は数ではなく**文字**です。\`+\` は、数どうしなら足し算、片方でも文字列なら「つなげる」になります。

\`\`\`
console.log(2 + 2);
console.log("2" + 2);
console.log(Number("2") + 2);
=> 4
=> 22
=> 4
\`\`\`

## 例を1つずつ読む
~ const shop = "花屋"; :: shop という名前で、「花屋」という文字を取っておく
~ let stock = 10; :: stock という名前で、10を取っておく。あとで変えてよい
~ stock = 9; :: stock の中身を、9に入れかえる。2回目なので \`let\` はつけない
~ console.log(shop, stock) :: 2つの中身を表示する

\`let\` や \`const\` を書くのは、**最初に名前を用意するときだけ**です。

## 名前と文字の違い
\`\`\`
const flower = "ばら";
console.log(flower);
console.log("flower");
=> ばら
=> flower
\`\`\`

引用符がないと変数の名前、あると、ただの文字です。

## 名前のつけ方
- 中身がわかる英語にする(\`x\` より \`price\`)
- 2つの言葉は、2つ目の頭を大文字にする(\`userName\`、\`totalPrice\`)
- 数字から始められない、空白や \`-\` は使えない

## 型を調べる
\`\`\`
console.log(typeof 10);
console.log(typeof "10");
console.log(typeof true);
=> number
=> string
=> boolean
\`\`\`

\`typeof\` は「この値の種類は?」と聞く命令です。number は数、string は文字列、boolean は真偽値です。

## 計算の記号
- \`+\` 足す、\`-\` 引く、\`*\` かける、\`/\` 割る
- \`%\` 割った余り。\`7 % 3\` は 1

## やってみよう
コンソールで、1つずつ予想してから打ちます。
1. \`"5" + 1\`
2. \`Number("5") + 1\`
3. \`const a = 1; a = 2;\`(エラーの文を読んでみましょう)

## 実務ではここまで見る
仕事のコードでは、「動くか」に加えて「**読んだ人が意味を取り違えないか**」を見られます。
- 単位を名前に入れる:\`time\` ではなく \`timeoutMs\`、\`price\` ではなく \`priceWithTax\`
- true / false は、質問の形にする:\`isOpen\`、\`hasStock\`、\`canEdit\`
- \`const\` で始め、\`let\` があれば「どこかで変わる」と身構えて読む
- \`data\`、\`tmp\`、\`info\` のような、何でも入る名前を避ける

\`\`\`
const timeoutMs = 3 * 1000;
const hasStock = 4 > 0;
console.log(timeoutMs, hasStock);
=> 3000 true
\`\`\`
\`3000\` と書くより \`3 * 1000\` と書くほうが、「3秒」だと伝わります。

! 入力欄から受け取った値は、数字を打ち込んでもらっても**文字列**です。計算する前に \`Number( )\` で数に変えます。

? \`const price = "100";\` のとき、\`price + 50\` は?
= \`"10050"\` という文字列です。150にしたいときは \`Number(price) + 50\` と書きます。

* 入れ直すなら let、入れ直さないなら const
* 文字列が混ざると \`+\` は「つなげる」になる`);
lesson('f2-1b', `「雨が降っていたら傘を持つ。そうでなければ持たない」。私たちが毎日している判断を、プログラムにもさせます。

「もし〜なら」で動きを変えるのが**条件分岐**です。

\`\`\`
const temp = 15;
if (temp >= 25) {
  console.log("半そで");
} else if (temp >= 15) {
  console.log("長そで");
} else {
  console.log("コート");
}
=> 長そで
\`\`\`

**上から順に**調べ、最初に当てはまった1つだけが動きます。そこで終わりなので、下の条件は見ません。

## 比べる記号
- \`>\`:より大きい(同じ数は含まない)
- \`>=\`:以上(同じ数も含む)
- \`===\`:同じ、\`!==\`:違う
- \`&&\`:かつ、\`||\`:または

上の例で temp はちょうど15です。\`>= 15\` なので当てはまりますが、\`> 15\` なら当てはまりません。**境目の数**は、実際に入れて確かめるくせをつけましょう。

## == と ===
\`==\` は、文字列と数値のように型が違うとき、勝手にそろえてから比べます。\`===\` は型も含めて、まったく同じかを調べます。

\`\`\`
console.log(0 == "");
console.log(0 === "");
=> true
=> false
\`\`\`

## 例を1つずつ読む
~ if (temp >= 25) { :: もし temp が25以上なら、この \`{ }\` の中をする
~ } else if (temp >= 15) { :: そうでなくて、15以上なら、こちら
~ } else { :: どれでもなければ、こちら。条件は書かない

\`else if\` は何個でも足せます。\`else\` は、いらなければ書かなくてかまいません。

## 条件の正体は true か false
\`\`\`
const temp = 15;
console.log(temp >= 25);
console.log(temp >= 15);
=> false
=> true
\`\`\`

\`if\` は、カッコの中が \`true\` なら動き、\`false\` なら飛ばします。それだけです。条件で迷ったら、このように表示して確かめましょう。

## かつ(&&)と、または(||)
\`\`\`
const age = 20;
const hasTicket = false;
console.log(age >= 18 && hasTicket);
console.log(age >= 18 || hasTicket);
=> false
=> true
\`\`\`

- \`&&\`:両方が true のときだけ true
- \`||\`:どちらか1つでも true なら true
- \`!\`:逆にする。\`!hasTicket\` は「チケットを持っていない」

「18以上65未満」は \`age >= 18 && age < 65\` と、2つに分けて書きます。\`18 <= age < 65\` とは書けません。

## 短い書き方:三項演算子
\`\`\`
const age = 12;
const fee = age < 13 ? "子ども料金" : "大人料金";
console.log(fee);
=> 子ども料金
\`\`\`

\`条件 ? trueのとき : falseのとき\` と読みます。どちらかの値を選ぶだけのときに便利です。

## やってみよう
1. 点数が80以上なら「合格」、60以上なら「もう少し」、それ以外は「再挑戦」と出す
2. 80、79、60、59 を入れて、境目を確かめる

## 実務ではここまで見る
条件が長くなったら、**意味に名前をつけます**。
\`\`\`
const user = { age: 70, isMember: false };
const isSenior = user.age >= 65;
const canDiscount = isSenior || user.isMember;
console.log(canDiscount);
=> true
\`\`\`
レビューでよく見られるのは、次の3つです。
- 境目:「65歳以上」なら \`>=\`。仕様の「以上」「より上」「まで」を必ず確かめる
- もれ:どの条件にも当てはまらないとき、どうなる?
- 否定の重なり:\`if (!isNotReady)\` は読めない。\`if (isReady)\` にする

「AかつBではない」のような条件は、**表にして全部の組み合わせ**を書き出すと、もれが見つかります。

! \`if (x = 5)\` は比較ではなく「5を入れる」です。比べるときは \`===\` を使います。

? 上の服の例で、条件の順番を逆にして \`temp >= 15\` を先に書くと、気温30のとき何が出る?
= 「長そで」です。30は15以上なので、最初の条件で終わってしまいます。範囲が狭い条件から先に書きます。

* 上から調べて、当てはまったら終わり
* \`>\` は同じ数を含まない、\`>=\` は含む
* 比べるときは \`===\``);
lesson('f2-1c', `「100人に同じメールを送る」「商品を50個並べる」。人がすると大変なことも、プログラムは文句を言わずにくり返します。

同じことを何度もするときは、**繰り返し**を使います。

## for:回数が決まっているとき
\`\`\`
for (let i = 1; i <= 3; i++) {
  console.log(i + "周目");
}
=> 1周目
=> 2周目
=> 3周目
\`\`\`

カッコの中は3つに分かれています。
- \`let i = 1\`:最初に1回だけすること
- \`i <= 3\`:続ける条件
- \`i++\`:1周終わるたびにすること(iを1増やす)

## for...of:中身を順に取り出すとき
\`\`\`
const words = ["春", "夏", "秋"];
for (const w of words) {
  console.log(w);
}
=> 春
=> 夏
=> 秋
\`\`\`

配列の中身を全部見たいだけなら、番号を数えなくて済むこちらが簡単です。

## ためていく形
\`\`\`
let total = 0;
for (const n of [5, 7]) {
  total += n;    // total = total + n と同じ
}
console.log(total);
=> 12
\`\`\`

わからなくなったら、紙に「1周目:total=5、2周目:total=12」と書いていくのが一番の近道です。

## for を1周ずつ追いかける
\`\`\`
let i = 1 で始める
1周目:1 <= 3 は true → 「1周目」と表示 → i が 2 になる
2周目:2 <= 3 は true → 「2周目」と表示 → i が 3 になる
3周目:3 <= 3 は true → 「3周目」と表示 → i が 4 になる
      4 <= 3 は false → 終わり
\`\`\`

\`i\` は、何周目かを数えるための変数です。index(番号)の頭文字がよく使われますが、ほかの名前でもかまいません。

## for...of の変数はどこから来る?
\`\`\`
for (const w of words) {
\`\`\`

~ words :: 前の行で用意した配列。中身は「春」「夏」「秋」
~ const w :: **ここで新しく作っている変数**。名前は自分で決める
~ of :: 「〜の中から1つずつ」

日本語にすると「words の中から1つずつ取り出して、w と呼ぶことにする」です。

\`\`\`
1周目:w は "春"
2周目:w は "夏"
3周目:w は "秋"
もう中身がないので、終わり
\`\`\`

\`w\` は word の頭文字なだけで、特別な言葉ではありません。\`word\` でも \`season\` でも同じように動きます。

\`\`\`
const seasons = ["春", "夏"];
for (const season of seasons) {
  console.log(season + "が来た");
}
=> 春が来た
=> 夏が来た
\`\`\`

配列は複数形(seasons)、1つずつは単数形(season)にすると、読みやすくなります。

## ためていく形を読む
~ let total = 0; :: 合計を入れる箱を、0で用意する。繰り返しの**外**に置く
~ total += n; :: 今の合計に n を足して、入れ直す

\`let total = 0;\` を繰り返しの中に書くと、毎回0に戻ってしまいます。

## 条件と組み合わせる
\`\`\`
let count = 0;
for (const n of [3, 8, 12]) {
  if (n > 5) {
    count++;
  }
}
console.log(count);
=> 2
\`\`\`

「5より大きいものが何個あるか」を数えています。\`count++\` は「1増やす」です。

## while:いつ終わるかわからないとき
\`while (条件) { … }\` は、条件が true の間、くり返します。中で条件が変わらないと**永遠に終わらない**ので、必ず終わるようにします。

## やってみよう
1. 1から10までを表示する
2. \`[120, 80, 200]\` の合計を、for...of で出す
3. その中で100より大きいものだけを表示する

## 実務ではここまで見る
繰り返しで事故になりやすいのは、**回数が読めないとき**です。
- \`while\` には、「最大何回まで」の止め方を入れておく
- 繰り返しの中で通信やDBを呼んでいないか(件数の分だけ遅くなる)
- 回している配列に、足したり消したりしない

\`\`\`
const list = [1, 2, 2, 3];
for (let i = 0; i < list.length; i++) {
  if (list[i] === 2) list.splice(i, 1);
}
console.log(list);
=> [ 1, 2, 3 ]
\`\`\`
2を全部消したつもりが、1つ残りました。消すと後ろが前に詰まり、次の1つを飛ばすからです。\`list.filter(n => n !== 2)\` で、新しい配列を作るほうが安全です。

! よく似た \`for...in\` は、中身ではなく**番号やキー**を取り出します。配列には of を使います。

? \`for (let i = 0; i < 3; i++)\` は何周する?
= 3周です(iは 0、1、2)。\`<\` なので、3になったら終わります。

* 回数なら for、中身を順に見るなら for...of
* 迷ったら、1周ごとの値を紙に書く`);
lesson('f2-1d', `同じ計算を3か所に書くと、直すときも3か所です。関数にしておけば、名前を呼ぶだけで何度でも使えて、直すのは1か所で済みます。

**関数**は、処理に名前をつけて何度も使えるようにしたものです。自動販売機に似ています。お金を入れると(引数)、飲み物が出てきます(戻り値)。

\`\`\`
function area(width, height) {
  return width * height;
}
const room = area(4, 5);
console.log(room);
=> 20
\`\`\`

- \`width\`、\`height\`:引数。使うときに渡される値の名前
- \`return\`:結果を外に渡して、そこで関数を終える
- \`area(4, 5)\`:呼び出し。この部分が、返ってきた 20 に置きかわる

## return と console.log の違い
\`console.log\` は画面に見せるだけです。計算の結果をほかで使いたいなら、\`return\` で渡します。

\`\`\`
function noReturn(n) {
  n + 1;
}
console.log(noReturn(3));
=> undefined
\`\`\`

計算はしていますが、外に渡していません。何も返さない関数の結果は \`undefined\` になります。

## 例を1つずつ読む
~ function area :: area という名前の関数を作る
~ (width, height) :: 受け取るものに、width と height という名前をつける
~ return width * height; :: かけ算した結果を、外に返す
~ area(4, 5) :: 呼び出す。4 が width に、5 が height に入る
~ const room = :: 返ってきた20に、room という名前をつける

## 動く順番
関数は、**作った場所では動きません**。レシピを書いただけでは料理ができないのと同じです。

\`\`\`
function hello() {
  console.log("こんにちは");
}
console.log("はじめ");
hello();
hello();
=> はじめ
=> こんにちは
=> こんにちは
\`\`\`

\`hello()\` と書いた所で、初めて中が動きます。2回呼んだので、2回出ます。

## 引数の値はどこから来る?
\`\`\`
function greet(name) {
  console.log(name + "さん、おはよう");
}
greet("あき");
greet("ゆう");
=> あきさん、おはよう
=> ゆうさん、おはよう
\`\`\`

\`name\` の中身は、**呼ぶ側がカッコに入れたもの**です。1回目は「あき」、2回目は「ゆう」が入ります。

## 変数が使える範囲
\`\`\`
function test() {
  const secret = 1;
}
console.log(secret); // エラー:secret is not defined
\`\`\`

\`{ }\` の中で作った変数は、その中でしか使えません。外で使いたい値は、\`return\` で渡します。

## 途中で終わらせる
\`\`\`
function price(age) {
  if (age < 6) return 0;
  return 500;
}
console.log(price(3), price(20));
=> 0 500
\`\`\`

3歳なら1つ目の \`return\` で終わるので、500の行には進みません。

## やってみよう
1. 数を渡すと2倍を返す \`double\` を作る
2. 値段を渡すと、消費税10%を足した値段を返す関数を作る
3. \`return\` を消すと何が出るか、予想してから試す

## 実務ではここまで見る
よい関数は、**名前と引数を見ただけで、使い方がわかります**。
- 名前は動詞で始める:\`getUser\`(取る)、\`createOrder\`(作る)、\`isValid\`(調べる)
- 引数が4つ以上なら、オブジェクトで受け取る
- 計算する関数と、画面や保存を変える関数を分ける
- 返す形をそろえる。あるときは配列、ないときは \`false\`、のようにばらばらにしない

\`\`\`
function shippingFee({ total, isRemote = false }) {
  const base = total >= 5000 ? 0 : 500;
  return isRemote ? base + 300 : base;
}
console.log(shippingFee({ total: 3000, isRemote: true }));
=> 800
\`\`\`
呼ぶ側に \`isRemote: true\` と書いてあるので、読むだけで意味がわかります。

! \`return\` より後ろに書いた行は動きません。return で関数が終わるからです。

? \`area(2, 3) + area(1, 1)\` の値は?
= 7です。それぞれが 6 と 1 に置きかわり、足されます。

* 渡すのが引数、返ってくるのが戻り値
* return を忘れると undefined`);
lesson('f2-1e', `買い物リストのように、同じ種類のものがいくつもあるとき、\`item1\`、\`item2\`、\`item3\` と変数を増やすのは大変です。配列なら、まとめて1つの名前で扱えます。

**配列**は、値を順番に並べて1つにまとめたものです。

\`\`\`
const line = ["赤", "青", "黄"];
console.log(line[0]);
console.log(line.length);
=> 赤
=> 3
\`\`\`

番号は**0から**始まります。「先頭から何個ずれているか」と考えると納得しやすいです。先頭は0個ずれ、次は1個ずれです。

最後の番号は \`length - 1\` です。3つあるなら、最後は \`line[2]\` です。

## 足す・取り除く
- \`push(値)\`:後ろに足す
- \`pop()\`:後ろを取り除く
- \`unshift(値)\`:前に足す
- \`shift()\`:前を取り除く

\`\`\`
const cart = ["パン"];
cart.push("牛乳");
cart.push("卵");
cart.pop();
console.log(cart);
=> [ 'パン', '牛乳' ]
\`\`\`

## 例を1つずつ読む
~ const line = [ ] :: line という名前の配列を作る
~ "赤", "青", "黄" :: 中身。カンマで区切る
~ line[0] :: 0番目、つまり先頭を取り出す
~ line.length :: 中身の個数

\`\`\`
番号   0     1     2
中身  "赤"  "青"  "黄"      length は 3
\`\`\`

## 中身を変える
\`\`\`
const line = ["赤", "青", "黄"];
line[1] = "緑";
console.log(line);
console.log(line[line.length - 1]);
console.log(line[9]);
=> [ '赤', '緑', '黄' ]
=> 黄
=> undefined
\`\`\`

\`const\` で作った配列でも、**中身**は変えられます。できないのは、\`line = [ … ]\` と丸ごと入れ直すことです。

## 例:cart を1行ずつ追いかける
1. \`["パン"]\` で始める
2. \`push("牛乳")\` → パン、牛乳
3. \`push("卵")\` → パン、牛乳、卵
4. \`pop()\` → 最後の卵がなくなる

## 便利な調べ方
\`\`\`
const cart = ["パン", "牛乳"];
console.log(cart.includes("牛乳"));
console.log(cart.indexOf("牛乳"));
console.log(cart.join("と"));
=> true
=> 1
=> パンと牛乳
\`\`\`

~ includes(値) :: 入っているか。true か false
~ indexOf(値) :: 何番目か。なければ −1
~ join(文字) :: 間に文字をはさんで、1つの文字列にする

## 繰り返しと一緒に使う
\`\`\`
const cart = ["パン", "牛乳"];
for (const item of cart) {
  console.log("・" + item);
}
=> ・パン
=> ・牛乳
\`\`\`

## やってみよう
1. 好きな食べ物を3つ入れた配列を作る
2. 1つ足して、\`length\` を見る
3. 全部を \`console.log\` で1つずつ出す

## 実務ではここまで見る
APIから来る配列は、「あるはず」と思いこまないのが実務です。
- 0件のとき \`list[0]\` は undefined。\`list[0].name\` は止まる
- 最後の1つは \`list.at(-1)\`
- 画面に出す前に、「0件」「1件」「とても多い」を考える

\`\`\`
const list = [];
console.log(list[0]?.name ?? "まだありません");
console.log([3, 5, 8].at(-1));
=> まだありません
=> 8
\`\`\`
受け取った配列を直接変えない(\`push\` や \`sort\` をしない)ことも、大事な作法です。渡した側のデータまで変わってしまいます。

! ない番号を読んでもエラーにはならず、\`undefined\` が返ります。「なぜか undefined」のときは、番号のずれを疑います。

? \`["月", "火", "水", "木"]\` から「水」を取り出す番号は?
= \`[2]\` です。月が0、火が1、水が2です。

* 番号は0から。最後は length - 1
* 後ろに足すのは push、後ろを取るのは pop`);
lesson('f2-1f', `配列は番号で取り出しました。でも、1人の情報を \`["はな", 20, "東京"]\` と入れると、「1番目って何だっけ?」となります。オブジェクトなら、中身に**名前**をつけられます。

**オブジェクト**は、名前つきの引き出しです。「名前: 値」の組で、関係のある情報をまとめます。

\`\`\`
const book = { title: "海の本", pages: 120 };
console.log(book.title);
book.pages = 130;        // 変える
book.read = true;        // 足す
console.log(book);
=> 海の本
=> { title: '海の本', pages: 130, read: true }
\`\`\`

名前の部分を**キー**(またはプロパティ名)と言います。

## const なのに変えられる?
\`const\` が禁じるのは、箱に**別のものを入れ直す**ことです。箱に入った引き出しの中身を入れかえるのは自由です。\`book = { … }\` と丸ごと入れ直すとエラーになります。

## 取り出し方は2つ
- \`book.title\`:キーの名前がわかっているとき
- \`book["title"]\`:文字列で指定するとき

カギカッコには、**変数**も入れられます。

\`\`\`
const book = { title: "海の本", pages: 120 };
const want = "pages";
console.log(book[want]);
console.log(book.want);
=> 120
=> undefined
\`\`\`

\`book.want\` は「want という名前の引き出し」を探すので、見つかりません。

## 例を1つずつ読む
~ { title: "海の本", pages: 120 } :: 「名前: 値」の組が2つ。カンマで区切る
~ book.title :: 「book の title」と読む
~ book.pages = 130; :: すでにある名前なら、中身を入れかえる
~ book.read = true; :: まだない名前なら、新しくできる

\`.\` は「〜の」と読むと、すらすら読めます。

## 配列とオブジェクトの使い分け
- 同じ種類のものが並ぶ → 配列(本の一覧)
- 1つのものについての、いろいろな情報 → オブジェクト(1冊の本)

## 組み合わせる
実際のアプリでは、「オブジェクトの配列」が一番よく出てきます。
\`\`\`
const books = [
  { title: "海の本", pages: 120 },
  { title: "山の本", pages: 200 },
];
console.log(books[1].title);
for (const book of books) {
  console.log(book.title, book.pages);
}
=> 山の本
=> 海の本 120
=> 山の本 200
\`\`\`

~ books[1] :: 1番目(2冊目)のオブジェクト
~ books[1].title :: その title。左から順に「books の1番目の title」

## オブジェクトの中のオブジェクト
\`\`\`
const user = { name: "はな", address: { city: "京都" } };
console.log(user.address.city);
=> 京都
\`\`\`

「user の address の city」と、外から内へ進みます。

## ないかもしれないとき
\`\`\`
const user = { name: "はな" };
console.log(user.age);
console.log(user.address?.city);
=> undefined
=> undefined
\`\`\`

ない名前を読むと undefined です。\`user.address.city\` と書くと、undefined の中を見ようとしてエラーになります。\`?.\` にすると、なければそこで止まって undefined を返します。

## 消す・調べる
- \`delete book.read;\`:その組を消す
- \`Object.keys(book)\`:名前だけを配列にする

## やってみよう
1. 自分の好きな映画を、題名と公開年のオブジェクトにする
2. 3本分を配列に入れる
3. 題名だけを順に表示する

## 実務ではここまで見る
仕事では、**APIの返事をそのまま画面で使わず**、使いやすい形に直してから渡すことがよくあります。
\`\`\`
const api = { user_name: "はる", created_at: "2026-05-01", tel: null };
const user = {
  name: api.user_name,
  createdAt: api.created_at,
  tel: api.tel ?? "未登録",
};
console.log(user);
=> { name: 'はる', createdAt: '2026-05-01', tel: '未登録' }
\`\`\`
APIの項目名が変わっても、直すのはここ1か所です。「ない」ときの扱いも、ここで決めてしまえます。

一覧の1件ずつに同じ処理をするなら、この変換を関数(\`toUser(api)\`)にして \`map\` に渡します。

! キーが変数に入っているときは、点ではなくカギカッコです。

? \`book\` に、著者(author)「森さん」を足すには?
= \`book.author = "森さん";\` です。なかったキーに入れると、新しくできます。

* const でも中身は変えられる
* 名前が変数の中にあるときは \`obj[変数]\``);
lesson('f2-1g', `配列を使っていると、「全部に同じことをする」「条件に合うものだけ残す」がくり返し出てきます。それを短く書けるように用意された道具が、配列メソッドです。**メソッド**は、\`ages.map( )\` のように、\`.\` をつけて呼ぶ関数のことです。

配列には、for を書かずに済む便利なメソッドがあります。やりたいことで選びます。

- \`map\`:全部を**変える**。個数は同じ
- \`filter\`:条件に合うものを**選ぶ**。個数が減ることがある
- \`find\`:条件に合う最初の**1つ**を取り出す。なければ undefined
- \`reduce\`:全部を**1つにまとめる**(合計など)

\`\`\`
const ages = [15, 22, 30];
console.log(ages.map(a => a + 1));
console.log(ages.filter(a => a >= 20));
console.log(ages.find(a => a >= 20));
=> [ 16, 23, 31 ]
=> [ 22, 30 ]
=> 22
\`\`\`

filter の結果はいつも**配列**、find の結果は**中身そのもの**です。

\`a => a + 1\` は小さな関数です。a に、中身が1つずつ順番に入ります。

## reduce の読み方
\`\`\`
const coins = [10, 50, 5];
const sum = coins.reduce((acc, c) => acc + c, 0);
console.log(sum);
=> 65
\`\`\`

\`acc\` が「ここまでの合計」、\`c\` が今見ている1枚、最後の \`0\` が**始まりの値**です。0 → 10 → 60 → 65 と進みます。始まりの値を100にすれば、結果は165になります。

## つなげて使う
\`ages.filter(…).map(…)\` のように続けると、左から順に動きます。選んだ後の配列を、次が受け取ります。

## for で書くと、map はこう
\`\`\`
const ages = [15, 22, 30];
const next = [];
for (const a of ages) {
  next.push(a + 1);
}
console.log(next);
=> [ 16, 23, 31 ]
\`\`\`

これを1行にしたのが \`ages.map(a => a + 1)\` です。先に for の形が読めれば、怖くありません。

## a => a + 1 の a はどこから?
\`map\` が、中身を1つずつ取り出して \`a\` に入れてくれます。名前は自分で決めたものです。
\`\`\`
1回目:a は 15 → 16 を返す
2回目:a は 22 → 23 を返す
3回目:a は 30 → 31 を返す
返ってきたものを並べて [16, 23, 31]
\`\`\`

## filter を1周ずつ
\`filter\` に渡す関数は、true か false を返します。true のものだけが残ります。
\`\`\`
15 >= 20 → false → 残さない
22 >= 20 → true  → 残す
30 >= 20 → true  → 残す
\`\`\`

## reduce を1周ずつ
\`\`\`
始まり:       acc は 0(最後に書いた値)
c が 10 → 0 + 10 = 10  が次の acc
c が 50 → 10 + 50 = 60 が次の acc
c が 5  → 60 + 5 = 65  が答え
\`\`\`

難しければ、for...of で合計を出しても同じです。reduce は、読めるようになれば十分です。

## 実際によくある形
\`\`\`
const items = [
  { name: "ペン", price: 120, sold: false },
  { name: "ノート", price: 200, sold: true },
  { name: "消しゴム", price: 90, sold: false },
];
const names = items.filter(x => !x.sold).map(x => x.name);
console.log(names);
console.log(items.find(x => x.name === "ノート").price);
=> [ 'ペン', '消しゴム' ]
=> 200
\`\`\`

~ !x.sold :: 「売り切れではない」。sold が false のものを残す
~ .map(x => x.name) :: 残ったものを、名前だけに変える

## 並べ替え
\`\`\`
const nums = [30, 4, 100];
console.log(nums.toSorted((a, b) => a - b));
=> [ 4, 30, 100 ]
\`\`\`

\`a - b\` で小さい順、\`b - a\` で大きい順です。書かないと文字として比べるので、数の順になりません。

## やってみよう
\`[80, 45, 90, 60]\` を点数の配列として、
1. 60点以上だけを取り出す
2. 全部に5点を足す
3. 合計を出す

## 実務ではここまで見る
メソッドをつなぐときに、レビューで見られる点です。
- \`filter\` を先に、\`map\` を後に。むだな変換が減る
- \`find\` は見つからないと undefined。次の行で使う前に確かめる
- \`reduce\` で何でも書かない。読みにくければ \`for...of\` でよい
- \`reduce\` の初めの値を忘れない。空の配列でエラーになる

\`\`\`
const orders = [
  { item: "豆", yen: 900, paid: true },
  { item: "茶", yen: 700, paid: false },
  { item: "菓子", yen: 300, paid: true },
];
const paid = orders.filter(o => o.paid);
const total = paid.reduce((sum, o) => sum + o.yen, 0);
console.log(paid.length, total);
=> 2 1200
\`\`\`
途中の結果に名前(\`paid\`)をつけると、つなげて1行にするより読みやすく、確かめやすくなります。

\`some\`(1つでもあるか)と \`every\`(全部か)も、よく使います。空の配列の \`every\` は true になる点に注意します。

! \`{ }\` で囲んだら return が必要です。\`a => { a + 1 }\` は undefined になります。

? 商品の配列から「売り切れでないものの、名前だけの一覧」を作るには、何と何を使う?
= \`filter\` で売り切れでないものを選び、\`map\` で名前に変えます。

* 変える map、選ぶ filter、1つ見つける find、まとめる reduce
* reduce の最後の値は、始まりの値`);
lesson('f2-1h', `どれも、すでに知っていることを**短く書く**ための書き方です。新しい考え方ではないので、「長く書くとどうなるか」と並べて見ていきましょう。

今のJavaScriptでよく出てくる、短い書き方を4つ覚えます。

## アロー関数
\`\`\`
const twice = n => n * 2;
console.log(twice(4));
=> 8
\`\`\`

\`function\` を \`=>\` で短く書いたものです。式が1つだけなら、\`{ }\` と \`return\` を省けます。

## テンプレートリテラル
バッククォートという記号(左上から右下へ傾いた、小さな点)で文字を囲むと、\`\${ }\` の中に変数や計算を埋め込めます。

\`\`\`
const item = "りんご", n = 3;
console.log(\`\${item}を\${n * 2}個ください\`);
=> りんごを6個ください
\`\`\`

普通の引用符 \`" "\` の中では \`\${ }\` は働かず、そのまま文字として出ます。

## 分割代入
オブジェクトや配列から、まとめて取り出します。

\`\`\`
const pet = { kind: "猫", years: 4 };
const { kind, years } = pet;
const [first, second] = ["金", "銀"];
console.log(kind, years, first);
=> 猫 4 金
\`\`\`

オブジェクトは**名前**で、配列は**順番**で取り出します。

## スプレッド
\`...\` は、中身を取り出して広げる記号です。

\`\`\`
const base = ["塩", "こしょう"];
const more = [...base, "砂糖"];
console.log(more);
console.log(base);
=> [ '塩', 'こしょう', '砂糖' ]
=> [ '塩', 'こしょう' ]
\`\`\`

元の配列はそのままで、**新しい配列**ができます。\`push\` は元の配列を変えるので、そこが違います。

## アロー関数を、少しずつ短くする
\`\`\`
function twice1(n) {
  return n * 2;
}
const twice2 = (n) => {
  return n * 2;
};
const twice3 = (n) => n * 2;
const twice4 = n => n * 2;
console.log(twice1(4), twice2(4), twice3(4), twice4(4));
=> 8 8 8 8
\`\`\`

4つとも同じ動きです。
- 1 → 2:\`function\` をなくして、\`=>\` をつけた
- 2 → 3:1行だけなので、\`{ }\` と \`return\` をなくした
- 3 → 4:引数が1つだけなので、\`( )\` をなくした

引数がないときは \`() => …\` と、空のカッコを書きます。

## テンプレートリテラルと、+ の比較
\`\`\`
const item = "りんご", n = 3;
console.log(item + "を" + n + "個ください");
console.log(\`\${item}を\${n}個ください\`);
=> りんごを3個ください
=> りんごを3個ください
\`\`\`

\`\${ }\` は「ここだけ計算して、結果をはめこむ」という穴です。

## 分割代入を、長く書くと
~ const { kind, years } = pet; :: \`const kind = pet.kind; const years = pet.years;\` と同じ
~ const [first, second] = ["金", "銀"]; :: 0番目を first、1番目を second に入れる

関数の引数でもよく使います。Reactで毎日のように出てくる形です。
\`\`\`
function show({ kind, years }) {
  console.log(\`\${kind}は\${years}歳\`);
}
show({ kind: "猫", years: 4 });
=> 猫は4歳
\`\`\`

オブジェクトを1つ受け取って、入口で必要なものだけを取り出しています。

## スプレッドを、オブジェクトで
\`\`\`
const pet = { kind: "猫", years: 4 };
const next = { ...pet, years: 5 };
console.log(next);
console.log(pet.years);
=> { kind: '猫', years: 5 }
=> 4
\`\`\`

~ ...pet :: pet の中身を、ここに広げる
~ years: 5 :: 同じ名前があとに来たので、こちらが勝つ

元の \`pet\` は4のままです。元を変えずに新しいものを作るこの形は、Reactで必要になります。

## やってみよう
1. \`function add(a, b) { return a + b; }\` を、アロー関数にする
2. 自分の名前と年齢を、テンプレートリテラルで1つの文にする
3. 2つの配列を \`[...a, ...b]\` でつなげる

## 実務ではここまで見る
新しい書き方は、短くするためではなく、**意図を伝えるため**に使います。
\`\`\`
const user = { id: 1, name: "はる", password: "x" };
const { password, ...safe } = user;
console.log(safe);
const patch = { name: "なつ" };
console.log({ ...safe, ...patch });
=> { id: 1, name: 'はる' }
=> { id: 1, name: 'なつ' }
\`\`\`
~ const { password, ...safe } = user; :: password を取り出し、残り全部を safe に入れる。見せたくない項目を外す定番の形
~ { ...safe, ...patch } :: 後ろの値が勝つ。「一部だけ変える」に使う

順番を逆にすると、変更が元の値で上書きされてしまいます。「初めの設定に、使う人の設定を重ねる」なら \`{ ...defaults, ...settings }\` です。ただし、settings の値が undefined でも上書きされます。

! オブジェクトを返すアロー関数は、\`() => ({ a: 1 })\` と丸カッコで包みます。

? \`{ ...pet, years: 5 }\` はどんなオブジェクト?
= \`{ kind: "猫", years: 5 }\` です。pet を広げたあと、years だけを新しい値で上書きします。

* \`\${ }\` はバッククォートの中だけ
* \`...\` を使うと、元を変えずに新しいものを作れる`);
lesson('f2-2a', `JavaScriptから、ページの文字や色を変える方法です。準備の単元で使った「探す → 待つ → 変える」のうち、「探す」と「変える」をくわしく学びます。

ブラウザはHTMLを読み込むと、JavaScriptからさわれる形に変えます。これを**DOM(ドム)**と言います。DOMを変えると、画面も変わります。

## 見つける
- \`document.querySelector(".item")\`:最初の1つ
- \`document.querySelectorAll(".item")\`:全部

カッコの中は、CSSと同じ書き方です。クラスは \`.\`、id は \`#\` をつけます。

全部を集めたほうは一覧なので、\`forEach\` で1つずつ扱います。

\`\`\`
document.querySelectorAll("p").forEach(p => {
  p.style.color = "green";
});
\`\`\`

## 作って、入れる
\`\`\`
const box = document.createElement("p"); // 1. 作る
box.textContent = "いらっしゃいませ";       // 2. 中身を書く
document.querySelector("main").append(box); // 3. ページに入れる
\`\`\`

1と2だけでは、まだ**手の中に持っている**だけです。3でページの中に入れて、初めて画面に出ます。

## 消す
\`box.remove();\` で、ページから外れます。

## DOMは、家系図のような形
\`\`\`
document
└ body
   ├ h1「お知らせ」
   └ ul
      ├ li「春のセール」
      └ li「休業日」
\`\`\`

HTMLの入れ子が、そのまま親子のつながりになります。

## 例を1つずつ読む
~ querySelectorAll("p") :: ページの中の \`<p>\` を全部集める
~ .forEach(p => { … }) :: 1つずつ取り出して p と呼び、中のことをする
~ p.style.color = "green" :: その p の文字の色を、緑にする
~ createElement("p") :: 新しい \`<p>\` を作る。まだ画面にはない
~ .append(box) :: 中の最後に入れる

## 変えられるもの
\`\`\`
el.textContent = "売り切れ";       // 文字
el.style.color = "red";            // 見た目を直接
el.classList.add("soldout");       // クラスをつける
el.setAttribute("href", "/shop");  // 属性
el.value                           // 入力欄に打たれた文字
el.hidden = true;                  // 隠す
\`\`\`

見た目は \`style\` で直接変えるより、クラスをつけて、CSSに書いておくほうが整理しやすくなります。

## 配列から一覧を作る
実際のアプリで一番よく使う形です。
\`\`\`
const news = ["春のセール", "休業日のお知らせ"];
const list = document.querySelector("#news");

for (const text of news) {
  const li = document.createElement("li");
  li.textContent = text;
  list.append(li);
}
\`\`\`

~ for (const text of news) :: 1件ずつ取り出す
~ li を作って、文字を入れて、足す :: これを件数分くり返す

## textContent と innerHTML
\`innerHTML\` は、文字を**HTMLとして**読み込みます。人が入力した文字を入れると、悪いプログラムまで動いてしまうおそれがあります。文字を出すだけなら、いつも \`textContent\` を使います。

## script を書く場所
\`<head>\` に書いた \`<script>\` は、\`<body>\` ができる前に動くので、要素が見つかりません。\`</body>\` のすぐ前に書くか、\`<script src="main.js" defer></script>\` と \`defer\` をつけます。

## やってみよう
1. \`<ul id="news"></ul>\` を置いて、上の例を動かす
2. 配列に1つ足して、画面に増えるのを見る
3. 1つ目の \`<li>\` だけを \`remove()\` で消す

## 実務ではここまで見る
画面を作り直すときの、実務での注意です。
- 一覧を毎回全部作り直すと、**入力中の文字、フォーカス、スクロールの位置**が消える
- 1000件を1つずつ足すより、まとめて一度に入れる
- 使う人が書いた文字は \`textContent\`。\`innerHTML\` には入れない

\`\`\`
const items = todos.map((t) => {
  const li = document.createElement("li");
  li.textContent = t.title;
  return li;
});
list.replaceChildren(...items);
\`\`\`
~ replaceChildren( … ) :: 中身を全部入れかえる。消す → 足すを一度にできる

この「どこが変わったかを考えて、最小限だけ直す」のが大変なので、Reactのような道具が生まれました。

要素が見つからないと \`querySelector\` は null を返します。\`null\` のまま使って止まるのは、よくある不具合です。**id のつづり**と、**scriptが動く時に要素があるか**を確かめます。

! 見つからないとき、querySelector は \`null\` を返します。その後で \`.textContent\` を使うとエラーになります。打ちまちがいや、\`.\` のつけ忘れを確かめます。

? \`querySelector("card")\` としたら null でした。HTMLには \`class="card"\` があります。なぜ?
= \`.\` がないので、\`<card>\` というタグを探しています。\`".card"\` と書きます。

* 1つなら querySelector、全部なら querySelectorAll
* 作っただけでは出ない。append で入れる`);
lesson('f2-2b', `ボタンを押したら、文字を打ったら、何かが起きる。それを作るのがイベントです。呼び鈴に似ています。「鳴ったら出てね」と家族に頼んでおくと、鳴ったときだけ動いてくれます。

クリックや入力など、ページで起きる出来事を**イベント**と言います。「これが起きたら、この関数を呼んで」と頼むのが \`addEventListener\` です。

\`\`\`
const btn = document.querySelector("#like");

function like() {
  console.log("いいね!");
}
btn.addEventListener("click", like);
\`\`\`

## カッコをつけない理由
\`like\` は**関数そのもの**、\`like()\` は「今すぐ実行して、結果をもらう」です。電話番号を渡しておくのが前者、今電話してしまうのが後者です。クリックのときに呼んでほしいので、番号だけを渡します。

その場で書くなら、アロー関数で包みます。
\`\`\`
btn.addEventListener("click", () => console.log("いいね!"));
\`\`\`

## よく使うイベント
- \`click\`:クリック
- \`input\`:入力欄の中身が変わるたび
- \`submit\`:フォームの送信
- \`keydown\`:キーを押した

## クラスで見た目を変える
\`classList\` を使うと、クラスの付け外しができます。
- \`add("on")\`:つける、\`remove("on")\`:外す
- \`toggle("on")\`:あれば外し、なければつける

JavaScriptはクラスを変えるだけにして、見た目はCSSに任せると、すっきりします。

## 例を1つずつ読む
~ const btn = document.querySelector("#like"); :: id が like のボタンを見つける
~ function like() { … } :: 押されたときにすることを、関数で用意する
~ btn.addEventListener( :: btn に「これが起きたら」と頼む
~ "click" :: 何が起きたら:クリック
~ like :: 何をする:like を呼ぶ(カッコなし)

## 数を数えるボタン
\`\`\`
<button id="plus">+1</button>
<p id="count">0</p>
\`\`\`
\`\`\`
const plus = document.querySelector("#plus");
const count = document.querySelector("#count");
let n = 0;

plus.addEventListener("click", () => {
  n++;
  count.textContent = n;
});
\`\`\`

~ let n = 0; :: 数は、関数の**外**に置く。中に置くと、押すたびに0に戻る
~ n++; :: 1増やす
~ count.textContent = n; :: 画面の文字も変える

変数が変わっても、画面は勝手には変わりません。両方を変える必要があります。

## 何が起きたかの情報
呼ばれる関数は、起きたことの情報を受け取れます。よく \`event\` や \`e\` と名づけます。
\`\`\`
input.addEventListener("input", (event) => {
  console.log(event.target.value);
});
\`\`\`

~ event :: 起きたことの情報。ブラウザが渡してくれる
~ event.target :: それが起きた要素。ここでは入力欄
~ .value :: 入力欄に、今入っている文字

## 開いたり閉じたりするメニュー
\`\`\`
menuButton.addEventListener("click", () => {
  menu.classList.toggle("open");
});
\`\`\`
\`\`\`
.menu { display: none; }
.menu.open { display: block; }
\`\`\`

\`.menu.open\` は、空白がないので「menu と open の**両方**がついた要素」です。

## やってみよう
1. 数を数えるボタンを作る
2. 「−1」と「0に戻す」のボタンも足す
3. 入力欄に打った文字が、すぐ下に出るようにする

## 実務ではここまで見る
仕事の画面では、マウスを使わない人のことも考えます。
- 押せるものは \`<button>\`。\`<div>\` に click をつけても、キーボードでは押せない
- 開くメニューには \`aria-expanded\` をつけ、開閉に合わせて変える
- Escape で閉じ、閉じたら元のボタンにフォーカスを戻す

\`\`\`
button.addEventListener("click", () => {
  const open = menu.hidden;
  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
});
\`\`\`
同じ処理を何度も登録しないことも大切です。描き直すたびに \`addEventListener\` を呼ぶと、1回押しただけで2回、3回と動きます。「押すと2つ増える」と言われたら、まずこれを疑います。

! ページを開いただけで処理が動いてしまうときは、\`like()\` とカッコをつけていないかを確かめます。

? 押すたびに \`dark\` クラスが付いたり外れたりするボタンにするには、クリックで何を呼ぶ?
= \`document.body.classList.toggle("dark");\` のように toggle を呼びます。

* 渡すのは関数の名前だけ(カッコなし)
* 付け外しは classList.toggle`);
lesson('f2-2c', `買い物リストの「削除」ボタンのように、数が増えたり減ったりするものに、どうやってクリックの仕事をつけるか。その答えが、イベント委譲です。**委譲**は「まかせる」という意味です。

項目が100個あるリストで、ボタン1つ1つにイベントをつけるのは大変です。しかも、**あとから足した項目には効きません**。

## 親がまとめて受け取る
クリックは、押した要素から親へ、そのまた親へと伝わっていきます。これを利用して、親に1つだけイベントをつけるのが**イベント委譲**です。マンションの管理人さんが、全部の部屋の荷物をまとめて受け取るのに似ています。

\`\`\`
const menu = document.querySelector("#menu");

menu.addEventListener("click", (event) => {
  const btn = event.target.closest(".order");
  if (!btn) return;          // ボタン以外が押された
  console.log(btn.dataset.name, "を注文");
});
\`\`\`

\`\`\`
<ul id="menu">
  <li><button class="order" data-name="カレー">🍛 注文</button></li>
</ul>
\`\`\`

## target と closest
- \`event.target\`:実際に押された、一番内側の要素
- \`closest(".order")\`:自分から親へ順にたどって、最初に合うものを返す。なければ null

ボタンの中に絵や \`<span>\` があると、target はそちらになることがあります。\`closest\` で「どのボタンの中か」を見つけます。

## 困る例
\`\`\`
document.querySelectorAll(".delete").forEach(btn => {
  btn.addEventListener("click", remove);
});
\`\`\`

これは、**その時点である**ボタンにだけつきます。あとから追加した項目のボタンは、頼まれていないので動きません。

## クリックが伝わる様子
「注文」の中の絵を押すと、下から上へ、順に伝わります。
\`\`\`
<span>🍛</span>        ← 押された所(event.target)
<button class="order">
<li>
<ul id="menu">         ← ここで待っていれば、全部受け取れる
\`\`\`

この伝わり方を**バブリング**(泡が上がる)と言います。

## 例を1つずつ読む
~ menu.addEventListener("click", …) :: 親の ul で待つ
~ event.target :: 実際に押された要素。絵かもしれないし、すき間かもしれない
~ .closest(".order") :: そこから親へたどり、order のボタンを探す
~ if (!btn) return; :: 見つからなければ、ボタン以外が押されたので終わる
~ btn.dataset.name :: \`data-name="カレー"\` の中身

## data- 属性
HTMLに、自分用のメモをつけられます。
\`\`\`
<button class="delete" data-id="42">削除</button>
\`\`\`
JavaScriptでは \`btn.dataset.id\` で \`"42"\` が取れます。引用符のある**文字列**なので、数と比べるときは \`Number( )\` をつけます。

## 削除できるリスト
\`\`\`
list.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete");
  if (!btn) return;
  btn.closest("li").remove();
});
\`\`\`

最後の行は「押されたボタンを囲んでいる li を見つけて、消す」です。

## やってみよう
1. \`<li>\` ごとに「削除」のあるリストを作る
2. 委譲で、押した行だけを消す
3. JavaScriptで1行足して、そのボタンも動くか確かめる

## 実務ではここまで見る
委譲には、**あとから足した行でも動く**、登録が1回で済む、という利点があります。実務では、押された場所を必ず確かめます。
\`\`\`
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = Number(btn.closest("li").dataset.id);
  if (btn.dataset.action === "delete") remove(id);
  if (btn.dataset.action === "edit") edit(id);
});
\`\`\`
~ closest("[data-action]") :: ボタンの中のアイコンを押しても、ボタンまでさかのぼる
~ if (!btn) return; :: 余白が押されたときは、何もしない
~ Number( … dataset.id) :: data- の値は文字。数のidと比べるなら、数にする

\`===\` で比べているのに見つからないときは、**文字の "3" と数の 3** を比べていないかを見ます。

! \`if (!btn) return;\` を忘れると、すき間を押したときに null をさわってエラーになります。

? あとから \`<li>\` を1つ足しました。その注文ボタンは動く?
= 動きます。イベントは親の \`<ul>\` についているので、足した分のクリックも受け取れます。

* 親に1つつければ、増えた子にも効く
* 押された場所は event.target、目当ての要素は closest で探す`);
lesson('f2-2d', `お問い合わせや会員登録では、空のままや、まちがった形の入力が届きます。送る前に確かめて、「ここを直してください」と伝えるのが入力チェックです。

フォームは送信されると、**ページを読み込み直す**のが元々の動きです。自分で処理したいときは、まずそれを止めます。

\`\`\`
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();               // 元の動きを止める
  const mail = form.querySelector("#mail").value.trim();

  if (!mail.includes("@")) {
    showError("@ を入れてください");
    return;                             // ここで終わり
  }
  // 問題がなければ保存へ進む
});
\`\`\`

\`preventDefault\` は「いつもの動きをしないで」という意味です。

## ボタンの click ではなく、form の submit
入力欄で Enter キーを押しても送信されるので、\`submit\` で受け取れば両方に対応できます。

## 空白だけの入力
\`trim()\` は、文字列の**前後の空白**を取り除きます。

\`\`\`
console.log("  はな  ".trim());
console.log("   ".trim() === "");
console.log("   " === "");
=> はな
=> true
=> false
\`\`\`

スペースだけの文字列は空文字と同じではないので、trim してから比べます。

## 例を1つずつ読む
~ form.addEventListener("submit", …) :: 送信されたら、これをする
~ event.preventDefault(); :: ページの読み込み直しを止める
~ form.querySelector("#mail") :: フォームの中から、メールの欄を探す
~ .value :: 打たれた文字
~ .trim() :: 前後の空白を取る
~ !mail.includes("@") :: \`@\` が入っていないなら
~ return; :: ここで関数を終える。下の保存には進まない

\`.value.trim()\` のような続け書きは、左から「欄の → 中身の → 空白を取ったもの」と読みます。

## showError を作る
例に出てきた \`showError\` は、自分で作る関数です。
\`\`\`
<label for="mail">メール</label>
<input id="mail">
<p id="error" role="alert"></p>
<button>送信</button>
\`\`\`
\`\`\`
function showError(text) {
  document.querySelector("#error").textContent = text;
}
\`\`\`

~ role="alert" :: 中の文字が変わったら、すぐ読み上げてもらう印

直ったら \`showError("")\` で消すのも忘れずに。

## チェックの流れ
1. 送信を止める
2. 値を取り出して、trim する
3. おかしければ、理由を出して \`return\`
4. 全部通ったら、エラーを消して次へ進む

\`\`\`
function check(name, age) {
  if (name.trim() === "") return "名前を入れてください";
  if (Number.isNaN(Number(age))) return "年齢は数字で入れてください";
  if (Number(age) < 0) return "年齢は0以上で入れてください";
  return "";
}
console.log(check("  ", "20"));
console.log(check("はな", "二十"));
console.log(check("はな", "20") === "");
=> 名前を入れてください
=> 年齢は数字で入れてください
=> true
\`\`\`

~ Number("二十") :: 数にできないので、NaN(数ではない)になる
~ Number.isNaN( ) :: NaN かどうかを調べる

## HTMLだけでもできること
\`required\`(必須)、\`type="email"\`、\`min="0"\`、\`maxlength="20"\` を書くと、ブラウザが確かめてくれます。

ただし、画面側のチェックは**親切のため**のものです。飛ばして送ることもできるので、サーバーでも必ず確かめます。

## やってみよう
1. 名前とメールの欄があるフォームを作る
2. 空のまま送ると、欄の下に理由が出るようにする
3. 空白だけを入れて送り、ちゃんと止まるか試す

## 実務ではここまで見る
入力チェックは、「止める」ためではなく「**直せるように助ける**」ためのものです。
- 打っている途中には叱らない。離れたとき(\`blur\`)か、送るときに出す
- 直したら、すぐに消す
- 送ったら、最初のまちがいの欄へフォーカスを移す
- 何がだめかだけでなく、どう直すかを書く(「8文字以上にしてください」)
- 失敗しても、入力を消さない

\`\`\`
input.setAttribute("aria-invalid", "true");
input.setAttribute("aria-describedby", "email-error");
input.focus();
\`\`\`
~ aria-invalid :: この欄がまちがっている、と読み上げに伝える
~ aria-describedby :: エラーの文と欄を結びつける

全角の数字、前後の空白、コピーした改行など、**直してあげられるものは、こちらで直します**。そして、画面のチェックは飛ばせるので、サーバーでも必ず同じ確認をします。

! エラーは alert より、その欄の近くに文字で出すほうが、直す場所がわかりやすくなります。

? 送信すると一瞬 console に文字が出て、すぐ消えます。なぜ?
= ページが読み込み直されているからです。\`event.preventDefault()\` があるか、引数の \`event\` を書いているかを確かめます。

* submit では最初に preventDefault
* 比べる前に trim`);
lesson('f2-3a', `インターネットからデータをもらうには、0.1秒から数秒かかります。コンピューターにとっては、とても長い時間です。待っている間もボタンが押せるように、JavaScriptは「待ち時間」を特別なやり方で扱います。

データの取得のように**時間のかかる処理**を待つ間、画面が固まっては困ります。そこでJavaScriptは、時間のかかるものを「後で結果を知らせて」と預けて、先に次の行へ進みます。これが**非同期**です。

\`\`\`
console.log("注文する");
setTimeout(() => console.log("料理が届く"), 100);
console.log("席で待つ");
=> 注文する
=> 席で待つ
=> 料理が届く
\`\`\`

待ち時間が0秒でも同じです。預けたものは、**今の処理が全部終わってから**動きます。

## Promise=引換券
Promise は「あとで結果を渡します」という引換券です。まだ中身はありません。
- 成功すると、結果が受け取れる
- 失敗すると、エラーになる

## async / await
\`await\` は「引換券が結果に変わるまで、**この関数の続きを待つ**」という印です。

\`\`\`
const wait = ms => new Promise(r => setTimeout(r, ms));

async function cook() {
  console.log("お湯をわかす");
  await wait(50);
  console.log("めんを入れる");
}
cook();
console.log("テレビを見る");
=> お湯をわかす
=> テレビを見る
=> めんを入れる
\`\`\`

止まるのは cook の中だけで、外は先に進みます。\`await\` を使う関数には、前に \`async\` をつけます。

## 1つ目の例を1つずつ読む
~ setTimeout(関数, 100) :: 「100ミリ秒たったら、この関数を呼んで」と預ける。1000で1秒
~ () => console.log("料理が届く") :: 預けた仕事

動く順番です。
1. 「注文する」と表示
2. 料理の仕事を預けて、**待たずに**次へ
3. 「席で待つ」と表示
4. 0.1秒後に「料理が届く」

コードは上から読みますが、預けた仕事だけは後回しになります。

## await の例を1つずつ読む
~ const wait = ms => … :: 「ms ミリ秒待つ引換券」を返す、道具の関数。今は中身を読めなくて大丈夫
~ async function cook() :: 中で await を使う関数、という印
~ await wait(50); :: 0.05秒待ってから、下に進む
~ cook(); :: await なしで呼ぶ。最初の await まで進んだら、外に戻ってくる

「お湯をわかす」→(cook は待ちに入る)→「テレビを見る」→「めんを入れる」の順になります。

## 値を返す async 関数
\`\`\`
async function getPrice() {
  return 300;
}
async function main() {
  const a = getPrice();
  const b = await getPrice();
  console.log(a instanceof Promise);
  console.log(b);
}
main();
=> true
=> 300
\`\`\`

\`async\` をつけた関数は、いつも**引換券**(Promise)を返します。中身がほしければ、\`await\` をつけます。

## then という書き方
古いコードでは、こう書かれていることがあります。意味は同じです。
\`\`\`
getPrice().then(price => console.log(price));
\`\`\`
「結果が出たら(then)、これをして」と読みます。

## 2つを同時に待つ
関係のない2つのことは、一緒に始めると早く終わります。
\`\`\`
const [user, news] = await Promise.all([getUser(), getNews()]);
\`\`\`

## やってみよう
1. 1つ目の例の \`100\` を \`0\` に変え、順番が変わるか予想してから試す
2. cook に「3分待つ」「スープを入れる」の段階を足す
3. \`await\` を1つ消して、順番がどう変わるか見る

## 実務ではここまで見る
レビューで必ず見られる、\`await\` の落とし穴です。
- **付け忘れ**:\`if (isAdmin())\` は、async 関数なら Promise が返るので、いつも true。権限の確認が素通りする
- **順番待ち**:関係のない2つを続けて await していないか
- **受け止める人がいない**:だれも待たない Promise の失敗は、気づかれない

\`\`\`
async function isAdmin() { return false; }
if (isAdmin()) console.log("管理画面を開く");
isAdmin().then(v => console.log("本当の答え:", v));
=> 管理画面を開く
=> 本当の答え: false
\`\`\`
\`Promise { … }\` がログに出たら、await の付け忘れです。

\`try { return save(); } catch\` と、**await なしで返す**と、中で起きた失敗を、この catch では受け止められません。\`return await save();\` とします。

! \`await\` を忘れると、結果ではなく引換券が入ります。表示すると \`Promise { <pending> }\` と出るのが目印です。

? 上の例で、最後の「テレビを見る」を料理のあとにしたいときは?
= \`await cook();\` と待ってから表示します(async 関数の中か、モジュールの中で使えます)。

* 預けた処理は、今の処理が終わってから動く
* await は結果が出るまで、その関数の続きを待つ`);
lesson('f2-3b', `天気アプリは、天気を自分では知りません。天気を教えてくれるサーバーに聞いて、返ってきたデータを画面に出しています。その「聞く」をするのが \`fetch\`(フェッチ、取ってくる)です。

\`fetch\` は、URLを指定してデータをもらう命令です。

\`\`\`
async function loadWeather() {
  const res = await fetch("/api/weather");  // 1. 返事を受け取る
  if (!res.ok) {                            // 2. 成功か確かめる
    throw new Error("取得に失敗: " + res.status);
  }
  const weather = await res.json();         // 3. 中身を読む
  console.log(weather.temp);
}
\`\`\`

## なぜ await が2回?
1回目は「封筒が届くまで」、2回目は「中の手紙を読み終わるまで」です。\`res\` は封筒で、宛名やステータスが書かれています。中身は \`res.json()\` で取り出します。

**JSON**は、データを文字で書くための形です。\`res.json()\` は、それをJavaScriptのオブジェクトや配列に変えてくれます。

## 失敗の確かめ方
fetch がエラーになるのは、通信そのものができなかったときだけです。「見つかりません(404)」や「サーバーの故障(500)」も、**返事が届いた**ことに変わりはないので、エラーになりません。

そこで \`res.ok\` を見ます。ステータスが200番台なら true、それ以外は false です。

## 例を1つずつ読む
~ await fetch("/api/weather") :: この住所に「ください」と頼み、返事が届くまで待つ
~ res :: 返事(response)。名前は自分で決めたもの
~ res.ok :: うまくいったなら true
~ throw new Error(…) :: 「失敗です」と知らせて、この関数を終える
~ await res.json() :: 返事の中身を読み、JavaScriptの値に変える
~ weather.temp :: 返ってきたデータの temp を使う

## JSONを見てみる
届く中身は、こんな文字です。
\`\`\`
{ "city": "札幌", "temp": 4, "week": [4, 6, 3] }
\`\`\`

オブジェクトによく似ていますが、名前も \`"\` で囲む決まりです。\`res.json()\` のあとは、普通のオブジェクトとして \`weather.city\` や \`weather.week[0]\` と使えます。

## 一覧を画面に出すまで
\`\`\`
async function showUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("取得に失敗");
  const users = await res.json();

  for (const user of users) {
    const li = document.createElement("li");
    li.textContent = user.name;
    document.querySelector("#users").append(li);
  }
}
showUsers();
\`\`\`

JSONPlaceholder は、練習用の見本のデータを返してくれるサービスです。「もらう → 確かめる → 読む → 1件ずつ画面に出す」という流れは、どのアプリでも同じです。

## 送るとき
\`\`\`
await fetch("/api/todos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "牛乳を買う" }),
});
\`\`\`

~ method: "POST" :: 「ください」ではなく「これを受け取って」
~ headers :: 「中身はJSONです」という荷札
~ JSON.stringify( ) :: オブジェクトを文字に変える。送れるのは文字だけ

## 中身がわからないとき
まず \`console.log(データ)\` で全体を見ます。配列なのか、オブジェクトの中に一覧が入っているのかを確かめてから、画面に出すコードを書きます。

## やってみよう
1. \`<ul id="users"></ul>\` を置いて、上の一覧を動かす
2. \`user.name\` を \`user.email\` に変える
3. URLの \`users\` を \`userz\` に変え、\`res.status\` の番号を見る

## 実務ではここまで見る
仕事では、\`fetch\` をあちこちに直接書かず、**1つの関数に包みます**。
\`\`\`
async function api(path, options = {}) {
  const res = await fetch(\`/api\${path}\`, {
    signal: AbortSignal.timeout(8000),
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const body = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    throw Object.assign(new Error(body?.message ?? "通信に失敗しました"), { status: res.status });
  }
  return body;
}
\`\`\`
~ AbortSignal.timeout(8000) :: 8秒で時間切れにする
~ res.status === 204 :: 中身のない返事。json() を呼ぶと失敗する
~ .catch(() => null) :: エラーのページなど、JSONでない返事でも止まらない
~ { status: res.status } :: 番号をつけて投げる。画面側で 401 や 404 を見分けられる

これで、時間切れ、失敗の確認、ログインの切れたときの扱いが、1か所にまとまります。

URLに入れる値は \`encodeURIComponent(値)\` で包みます。\`&\` や \`/\` を含む言葉で、壊れないようにするためです。

! 画面に「undefined」が並ぶときは、失敗の返事をそのまま使っていることがあります。\`res.ok\` の確認を足しましょう。

? Wi-Fiが切れているとき、fetch はどうなる?
= 返事が届かないので、これはエラーになります。\`try...catch\` で受け止めます(次のレッスン)。

* fetch も json() も await が必要
* 404でもエラーにならない。\`res.ok\` を自分で見る`);
lesson('f2-3c', `通信は、いつも成功するとは限りません。電波が悪い、サーバーが休んでいる。そんなとき、何も言わずに止まるアプリは使う人を困らせます。失敗したときの動きも、先に書いておきます。

失敗するかもしれない処理は、\`try\` の中に入れておきます。

- \`try\`:やってみること
- \`catch\`:失敗したときにすること
- \`finally\`:成功でも失敗でも、最後に**必ず**すること

\`\`\`
function test(n) {
  try {
    if (n < 0) throw new Error("マイナスです");
    console.log("成功");
  } catch (e) {
    console.log("失敗:", e.message);
  } finally {
    console.log("おわり");
  }
}
test(1);
test(-1);
=> 成功
=> おわり
=> 失敗: マイナスです
=> おわり
\`\`\`

\`throw\` はエラーを投げる命令です。投げた瞬間に catch へ飛ぶので、**try の残りの行は動きません**。

## 読み込み中の表示
データを待つ間、何も出ないと「壊れた?」と思われます。

\`\`\`
async function load() {
  loading.hidden = false;        // 出す
  try {
    const res = await fetch("/api/news");
    if (!res.ok) throw new Error("取得に失敗");
    show(await res.json());
  } catch (e) {
    message.textContent = "読み込めませんでした。もう一度お試しください。";
  } finally {
    loading.hidden = true;       // 必ず消す
  }
}
\`\`\`

## 例を1つずつ追いかける
\`test(1)\` のとき、
1. \`n < 0\` は false なので、throw しない
2. 「成功」と表示
3. catch は飛ばす
4. finally で「おわり」

\`test(-1)\` のとき、
1. \`n < 0\` は true。throw でエラーを投げる
2. try の残り(「成功」)は**飛ばして**、catch へ
3. 「失敗: マイナスです」と表示
4. finally で「おわり」

~ throw new Error("…") :: 「ここで問題が起きました」と知らせる。文は自分で書く
~ catch (e) :: 投げられたエラーを受け取り、e と呼ぶ
~ e.message :: エラーに書いた文

## 自分で投げなくても起きる
\`\`\`
try {
  JSON.parse("こわれた文字");
  console.log("ここは通らない");
} catch (e) {
  console.log(e.name);
}
=> SyntaxError
\`\`\`

命令が失敗したときも、同じように catch に来ます。

## 読み込み中の例を1つずつ読む
HTMLは、こうなっているとします。
\`\`\`
<p id="loading" hidden>読み込んでいます…</p>
<p id="message" role="alert"></p>
\`\`\`

~ loading.hidden = false; :: 隠していた「読み込み中」を出す
~ try の中 :: 取りに行く、確かめる、表示する
~ catch の中 :: 使う人にわかる言葉で伝える
~ loading.hidden = true; :: 成功でも失敗でも、必ず隠す

## 伝える言葉
使う人には「何が起きて、どうすればよいか」を伝えます。\`TypeError: Failed to fetch\` のような文は、開発者のために \`console.error(e)\` で残します。

## 3つの場合を考える
データを出す画面では、いつも次の3つを用意します。
- 読み込み中
- 失敗した
- 成功した(0件のときの「まだありません」も)

## やってみよう
1. 前のレッスンの一覧に、読み込み中の文字を足す
2. URLをまちがえて、失敗の文が出るか確かめる
3. \`finally\` を消して、失敗したときの違いを見る

## 実務ではここまで見る
読み込みの状態は、\`loading\` と \`error\` を別々の true / false にせず、**1つにまとめる**とまちがいが減ります。
\`\`\`
let state = { status: "loading" };
const view = s => ({
  loading: () => "読み込み中…",
  error: () => \`\${s.message}(もう一度)\`,
  success: () => (s.items.length ? s.items.join("、") : "まだありません"),
}[s.status]());
console.log(view(state));
state = { status: "success", items: [] };
console.log(view(state));
state = { status: "error", message: "通信できません" };
console.log(view(state));
=> 読み込み中…
=> まだありません
=> 通信できません(もう一度)
\`\`\`
「読み込み中なのに、エラーも出ている」といった、ありえない画面を作れなくなります。

- 一瞬で終わる読み込みに、表示を出すとちらつく。0.3秒ほど待ってから出す方法もある
- 失敗には、必ず「もう一度」の手段をつける
- \`catch\` の中身を空にしない。せめて記録する

! try の最後に「消す」を書くと、失敗したときに通らず、「読み込み中」が残り続けます。

? 「消す」を try と catch の両方に書いてもよさそうです。finally のほうがよいのはなぜ?
= 1か所で済み、片方を書き忘れる心配がないからです。

* throw したら catch へ飛び、try の残りは動かない
* 必ずすることは finally に書く`);
lesson('f2-4a', `1つのファイルに500行も書くと、目当ての場所を探すだけで大変です。料理の道具を、引き出しごとに分けてしまうように、役目ごとにファイルを分けます。

コードが長くなったら、ファイルに分けます。分けたファイルを**モジュール**と言い、外に出すのが \`export\`、取り込むのが \`import\` です。

\`\`\`
// price.js
export function yen(n) {
  return n.toLocaleString() + "円";
}
export const TAX = 0.1;
\`\`\`
\`\`\`
// main.js
import { yen, TAX } from "./price.js";
console.log(yen(1200));   // 1,200円
\`\`\`

## 2種類の export
- 名前つき:\`export function yen…\` → \`import { yen } from …\`。**波カッコ**で名前を合わせる
- default:\`export default function…\` → \`import 好きな名前 from …\`。波カッコなし。1ファイルに1つだけ

同じフォルダのファイルは \`./\` から書きます。

## HTMLから読み込む
import を使うファイルは、\`<script>\` に \`type="module"\` をつけて読み込みます。ないと「import は使えません」というエラーになります。

## 例を1つずつ読む
\`price.js\`(道具をしまっておく側)
~ export function yen(n) :: 外でも使えるようにして、yen を作る
~ n.toLocaleString() :: 数に、けたの区切りのカンマを入れる
~ export const TAX = 0.1; :: 値も外に出せる

\`main.js\`(使う側)
~ import { yen, TAX } :: 使いたいものの名前を選ぶ
~ from "./price.js" :: 同じフォルダの price.js から

\`export\` をつけないものは、そのファイルの中だけで使えます。ほかから触られたくないものは、つけないでおきます。

## 場所の書き方
- \`"./price.js"\`:同じフォルダ
- \`"./utils/price.js"\`:中の utils フォルダ
- \`"../price.js"\`:1つ上のフォルダ
- \`"react"\`:\`./\` がないものは、npm で入れた部品

## default の例
\`\`\`
// Button.js
export default function Button() { … }
\`\`\`
\`\`\`
// main.js
import Button from "./Button.js";
\`\`\`

「このファイルの主役はこれ1つ」というときの形です。主役が1つなので、波カッコもいりません。

## 小さなアプリを分けてみる
\`\`\`
index.html
main.js        ← 全部をつなぐ
api.js         ← データを取ってくる
view.js        ← 画面を作る
\`\`\`

HTMLで読み込むのは \`main.js\` だけです。
\`\`\`
<script type="module" src="main.js"></script>
\`\`\`

## 名前がぶつかったら
\`\`\`
import { yen as formatYen } from "./price.js";
\`\`\`
\`as\` で、別の名前に変えて使えます。

## やってみよう
1. VS Code の Live Server か Vite で開く準備をする
2. \`price.js\` と \`main.js\` を作り、例を動かす
3. \`export\` を1つ消して、出たエラーを読む

## 実務ではここまで見る
ファイルの分け方で、直しやすさが決まります。
- **変わる理由が同じもの**を、同じファイルに(「予約」に関するものをまとめる)
- 読み込みは一方向に。AがBを、BがAを読み込む形(循環)は、\`undefined\` になる不具合の元
- \`utils.js\` に何でも入れない。\`date.js\`、\`price.js\` のように、中身がわかる名前にする
- 読み込んだだけで何かが動くファイルを、なるべく作らない。テストが難しくなる

最初に出す必要のないものは、使うときに読み込めます。
\`\`\`
button.addEventListener("click", async () => {
  const { drawChart } = await import("./chart.js");
  drawChart(data);
});
\`\`\`
~ await import( … ) :: 押されたときに初めて取りに行く。最初の表示が軽くなる

! HTMLファイルをダブルクリックで開くと、モジュールは安全上の理由で読み込めないことが多いです。Viteなどの開発サーバーで開きます。

? \`import yen from "./price.js"\` と書いたら、エラーになりました。なぜ?
= yen は名前つき export なので、波カッコが必要です。\`import { yen } from …\` にします。

* 名前つきは \`{ }\` あり、default はなし
* 読み込む側のHTMLに \`type="module"\``);
lesson('f2-4b', `ToDoアプリを作っても、ページを開き直すと消えてしまいます。変数は、ページを閉じるとなくなるからです。残しておきたいものを、ブラウザの中にしまう方法を学びます。

\`localStorage\` は、ブラウザの中の小さなメモ帳です。ページを閉じても残ります。

\`\`\`
localStorage.setItem("theme", "dark");   // 書く
localStorage.getItem("theme");           // "dark"
localStorage.removeItem("theme");        // 消す
\`\`\`

## 入れられるのは文字列だけ
配列やオブジェクトをそのまま入れると、\`[object Object]\` のような使えない文字になってしまいます。そこで、文字列に変えてからしまいます。

- しまうとき:\`JSON.stringify(データ)\` → 文字列
- 出すとき:\`JSON.parse(文字列)\` → 元の形

\`\`\`
const user = { name: "りく", level: 3 };
const text = JSON.stringify(user);
console.log(text);
console.log(JSON.parse(text).level);
=> {"name":"りく","level":3}
=> 3
\`\`\`

## 最初は空っぽ
まだ何も保存していないキーを読むと、\`null\` が返ります。エラーではありません。初めて開いた人のために、代わりの値を用意します。

\`\`\`
const saved = null;    // 何も保存していなかったとき
const list = JSON.parse(saved) ?? [];
console.log(list);
=> []
\`\`\`

\`??\` は「左が null か undefined なら、右を使う」という記号です。

## 例を1つずつ読む
~ setItem("theme", "dark") :: theme という名前で、dark という文字をしまう
~ getItem("theme") :: theme という名前で、取り出す
~ removeItem("theme") :: その名前のものを消す

ロッカーの番号(名前)と、中身の関係です。同じ名前でしまうと、前の中身は上書きされます。

## なぜ JSON にする?
\`\`\`
const list = ["卵", "牛乳"];
console.log(String(list));
console.log(String({ a: 1 }));
console.log(JSON.stringify(list));
=> 卵,牛乳
=> [object Object]
=> ["卵","牛乳"]
\`\`\`

ただ文字に変えると、オブジェクトは中身が消えてしまいます。JSONなら、元に戻せる形で文字になります。

## ToDoに保存をつける
\`\`\`
let todos = JSON.parse(localStorage.getItem("todos")) ?? [];

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function add(title) {
  todos.push(title);
  save();
}
\`\`\`

1行目を、内側から読みます。
~ localStorage.getItem("todos") :: しまった文字を取り出す。なければ null
~ JSON.parse( … ) :: 配列に戻す。null なら null のまま
~ ?? [] :: null なら、空の配列にする

そして、**変えたら必ず save する**のがコツです。

## 中身を見る
\`F12\` →「Application」→ 左の「Local Storage」で、しまったものが見えます。ここで消すこともできます。

## 数をしまうとき
\`\`\`
localStorage.setItem("count", 5);
localStorage.getItem("count");          // "5"(文字列)
Number(localStorage.getItem("count"));  // 5(数)
\`\`\`

## やってみよう
1. 名前を入力して保存し、開き直しても「〇〇さん、こんにちは」と出るページを作る
2. Application タブで、しまわれた中身を見る
3. 中身を消して、もう一度開く。エラーにならないか確かめる

## 実務ではここまで見る
保存したデータは、**前の版のアプリが書いたもの**かもしれません。読むときに、壊れていないかを確かめます。
\`\`\`
function load() {
  try {
    const data = JSON.parse(localStorage.getItem("todos-v2"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
\`\`\`
~ "todos-v2" :: 形を変えたら、名前も変えるか、古い形から直す処理を書く
~ Array.isArray(data) :: 思った形でなければ、空から始める

- いっぱいになると、\`setItem\` は**エラーになる**(5MBほどが目安)
- プライベートモードや設定で、使えないことがある
- 別のタブで変えると \`storage\` イベントで気づける
- **ログインのトークンや個人情報を入れない**。ページで動くJavaScriptなら、だれでも読めるため

消えると困るものは、サーバーに置きます。

! パスワードなど、秘密のものは入れません。そのページのJavaScriptなら、だれでも読めてしまいます。

? 別のスマホで同じサイトを開くと、保存した内容は出てくる?
= 出てきません。そのブラウザの中だけに残ります。端末をまたいで使うには、サーバーに保存します。

* しまうとき stringify、出すとき parse
* なかったときは null`);
lesson('f2-5a', `ここまでの知識で、小さなアプリは作れます。でも、機能が増えるにつれて、「件数だけ古いまま」のような不思議な不具合が出てきます。それを防ぐ考え方です。のちに学ぶReactも、この考え方でできています。

買い物リストのアプリを考えます。よくある失敗は、**画面を直接いじる**ことです。

「追加」で \`<li>\` を足し、「削除」で \`<li>\` を消し、件数の文字も書きかえ…と続けると、どこかで画面とデータが食い違います。

## 考え方:データが本物、画面は写し
1. 元になるデータ(**状態**)を変える
2. そのデータから、画面を作り直す

\`\`\`
let items = ["卵", "牛乳"];              // 状態

function render() {                      // 状態 → 画面
  list.replaceChildren(...items.map(name => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  }));
  count.textContent = \`\${items.length}件\`;
}

function addItem(name) {
  items = [...items, name];              // 1. 状態を変える
  render();                              // 2. 作り直す
}
\`\`\`

件数の表示も render の中で作っているので、合わなくなることがありません。

## 何を状態にする?
**計算で出せるものは持ちません**。件数は \`items.length\` で、合計金額は足し算で出せます。別に持つと、更新し忘れて食い違います。

- 状態にする:一覧、今選んでいる条件、入力中の文字
- 計算で出す:件数、合計、絞り込んだ後の一覧

## 食い違いの例
画面を直接いじると、こうなります。
\`\`\`
function addItem(name) {
  list.append(makeLi(name));     // 一覧に足した
                                 // 件数を増やすのを忘れた!
}
\`\`\`

一覧は3つなのに、件数は「2件」のまま。機能が増えるほど、直し忘れる場所も増えます。

## 例を1つずつ読む
~ let items = […] :: 本物のデータ。画面はこの写し
~ function render() :: データを見て、画面を丸ごと作る。render は「描く」
~ list.replaceChildren(…) :: list の中身を全部入れかえる
~ ...items.map(…) :: 名前の一覧を li の一覧に変えて、広げて渡す
~ items = [...items, name]; :: 1つ足した、新しい配列にする

どの操作でも、「データを変える → render()」の2つだけです。

## 削除と絞り込みを足す
\`\`\`
let items = [{ id: 1, name: "卵", done: false }];
let onlyLeft = false;                    // 絞り込み中か

function removeItem(id) {
  items = items.filter(x => x.id !== id);
  render();
}
function toggleFilter() {
  onlyLeft = !onlyLeft;
  render();
}
function visibleItems() {                // 計算で出す
  return onlyLeft ? items.filter(x => !x.done) : items;
}
\`\`\`

~ x.id !== id :: 消したいもの以外を残す
~ !onlyLeft :: true と false を逆にする
~ visibleItems() :: 見せるものは、状態から計算する

\`items\` 自体を絞り込んでしまうと、元に戻せなくなります。

## どうやって状態を見つける?
「ページを開き直して、今と同じ画面を作るには、何を覚えておけばよい?」と考えます。それが状態です。ほかのものから計算できるなら、覚える必要はありません。

## やってみよう
1. 買い物リストを、この形で作る(追加だけ)
2. 件数の表示を足す
3. 削除を足す。件数が自動で合うことを確かめる

## 実務ではここまで見る
この考え方が、Reactを使う準備になります。大切なのは、**流れを一方向にする**ことです。
\`\`\`
操作 → 状態を変える → render() で画面を描く
\`\`\`
- イベントの中で、画面を直接いじらない。状態を変えて \`render()\` を呼ぶだけ
- 計算できるもの(合計、件数、しぼった結果)は、状態に入れない
- 状態を変える関数を1か所に集めると、「どこで変わった?」を追える

\`\`\`
let state = { items: [{ yen: 300, done: true }, { yen: 200, done: false }], filter: "all" };
const visible = s => s.items.filter(i => s.filter === "all" || !i.done);
const total = s => visible(s).reduce((sum, i) => sum + i.yen, 0);
console.log(total(state));
state = { ...state, filter: "todo" };
console.log(total(state));
=> 500
=> 200
\`\`\`
条件を1つ変えただけで、一覧も合計もそろって変わります。直し忘れが起きません。

! 画面の文字を読み取ってデータの代わりにするのも、食い違いのもとです。いつも状態のほうを見ます。

? 「まだ買っていない物だけ表示」のボタンをつけます。状態に足すのは?
= 「今、絞り込み中かどうか」だけです。絞り込んだ後の一覧は、render の中で filter を使って作ります。

* 状態を変える → 画面を作り直す
* 計算で出せるものは、状態に持たない`);
lesson('f2-5b', `動くコードが書けるようになったら、次は「あとで読んでもわかるコード」です。1週間後の自分は、他人だと思って書きましょう。

## 1つの関数に、1つの役割
関数の説明に「〜して、〜して、〜する」と「して」が続いたら、分けどきです。

\`\`\`
// 分ける前:何でもする関数
function order() { /* 入力を読む・送料を計算する・表示する */ }

// 分けた後
function readForm()        { /* 入力を読む */ }
function shippingFee(total) { return total >= 5000 ? 0 : 500; }
function showFee(fee)      { /* 表示する */ }
\`\`\`

いいことが3つあります。
- \`shippingFee\` という名前だけで、何をするかわかる
- 送料のルールが変わったら、直す場所が1か所
- 送料の計算だけを、別の画面でも使える

## 似た処理をまとめる
コピーして少しだけ変えたコードが増えたら、**違う部分を引数に**します。

\`\`\`
function greet(name, time) {
  return \`\${time}、\${name}さん\`;
}
console.log(greet("はる", "おはよう"));
console.log(greet("なお", "こんばんは"));
=> おはよう、はるさん
=> こんばんは、なおさん
\`\`\`

\`greetMorning\` と \`greetNight\` を別々に作らずに済みます。

## 例の送料を読む
~ total >= 5000 ? 0 : 500 :: 5000円以上なら0円、そうでなければ500円

\`\`\`
function shippingFee(total) {
  return total >= 5000 ? 0 : 500;
}
console.log(shippingFee(4999), shippingFee(5000));
=> 500 0
\`\`\`

この関数は、画面のことを何も知りません。数を渡せば数が返るだけなので、こうして簡単に確かめられます。

## 分けていくようす
はじめは、全部が1つに入っています。
\`\`\`
function onClick() {
  const total = Number(document.querySelector("#total").value);
  const fee = total >= 5000 ? 0 : 500;
  document.querySelector("#fee").textContent = "送料 " + fee + "円";
}
\`\`\`

役割ごとに分けると、こうなります。
\`\`\`
function readTotal() {
  return Number(document.querySelector("#total").value);
}
function showFee(fee) {
  document.querySelector("#fee").textContent = \`送料 \${fee}円\`;
}
function onClick() {
  showFee(shippingFee(readTotal()));
}
\`\`\`

最後の1行は、内側から「読む → 計算する → 見せる」です。細かいことは、それぞれの名前にまかせています。

## よい名前のつけ方
- 関数は**動詞**から始める:\`readTotal\`、\`showFee\`、\`saveTodo\`
- true か false なら \`is\` や \`has\`:\`isOpen\`、\`hasError\`
- \`data\`、\`temp\`、\`func1\` のような、何にでも使える名前は避ける

名前が決まらないときは、役割が2つ以上入っているのかもしれません。

## 数字に名前をつける
\`\`\`
const FREE_SHIPPING = 5000;
\`\`\`
コードの中にいきなり \`5000\` が出てくると、意味がわかりません。名前をつけると、直すときも1か所です。

## いつ分ける?
最初から完璧に分けなくて大丈夫です。まず動かす → 読みにくい所を分ける → もう一度動かす、の順で進めます。

## やってみよう
1. これまでに書いたコードから、一番長い関数を選ぶ
2. していることを、日本語で箇条書きにする
3. その1つを、別の関数に出して、同じように動くか確かめる

## 実務ではここまで見る
「小さく分ける」にも、よい分け方と、よくない分け方があります。
- 分けた関数を、**中を読まずに名前だけで使えるか**
- 1か所からしか呼ばない3行を、むりに分けない
- 「たまたま似ている」だけのものを、1つにまとめない

まとめすぎの例です。
\`\`\`
function show(item, isCart, isOrder, withTax, compact) { … }
\`\`\`
引数の true / false が増えてきたら、別々の関数に戻す合図です。

実務で役立つ分け方は、「**計算**」と「**外への働きかけ**」です。
\`\`\`
const calcFee = total => (total >= 5000 ? 0 : 500);
const showFee = (fee, print) => print(fee === 0 ? "送料無料" : \`送料 \${fee}円\`);
showFee(calcFee(6000), console.log);
=> 送料無料
\`\`\`
\`calcFee\` は画面がなくてもテストできます。大事な決まりを、こちら側に集めます。

! 1回しか出てこないものまで、無理にまとめる必要はありません。同じ形が3回出てきたら考える、くらいで十分です。

? 「赤い枠のエラー表示」と「緑の枠の成功表示」が別々の関数になっています。どうまとめる?
= \`showMessage(text, type)\` のように、違う部分(文と種類)を引数にして、1つの関数にします。

* 1つの関数に1つの役割
* 違う部分を引数にして、共通化する`);

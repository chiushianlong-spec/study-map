// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f2-1a', `**変数**は、値に名前をつけて取っておく箱です。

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

! 入力欄から受け取った値は、数字を打ち込んでもらっても**文字列**です。計算する前に \`Number( )\` で数に変えます。

? \`const price = "100";\` のとき、\`price + 50\` は?
= \`"10050"\` という文字列です。150にしたいときは \`Number(price) + 50\` と書きます。

* 入れ直すなら let、入れ直さないなら const
* 文字列が混ざると \`+\` は「つなげる」になる`);
lesson('f2-1b', `「もし〜なら」で動きを変えるのが**条件分岐**です。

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

! \`if (x = 5)\` は比較ではなく「5を入れる」です。比べるときは \`===\` を使います。

? 上の服の例で、条件の順番を逆にして \`temp >= 15\` を先に書くと、気温30のとき何が出る?
= 「長そで」です。30は15以上なので、最初の条件で終わってしまいます。範囲が狭い条件から先に書きます。

* 上から調べて、当てはまったら終わり
* \`>\` は同じ数を含まない、\`>=\` は含む
* 比べるときは \`===\``);
lesson('f2-1c', `同じことを何度もするときは、**繰り返し**を使います。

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

! よく似た \`for...in\` は、中身ではなく**番号やキー**を取り出します。配列には of を使います。

? \`for (let i = 0; i < 3; i++)\` は何周する?
= 3周です(iは 0、1、2)。\`<\` なので、3になったら終わります。

* 回数なら for、中身を順に見るなら for...of
* 迷ったら、1周ごとの値を紙に書く`);
lesson('f2-1d', `**関数**は、処理に名前をつけて何度も使えるようにしたものです。自動販売機に似ています。お金を入れると(引数)、飲み物が出てきます(戻り値)。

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

! \`return\` より後ろに書いた行は動きません。return で関数が終わるからです。

? \`area(2, 3) + area(1, 1)\` の値は?
= 7です。それぞれが 6 と 1 に置きかわり、足されます。

* 渡すのが引数、返ってくるのが戻り値
* return を忘れると undefined`);
lesson('f2-1e', `**配列**は、値を順番に並べて1つにまとめたものです。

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

! ない番号を読んでもエラーにはならず、\`undefined\` が返ります。「なぜか undefined」のときは、番号のずれを疑います。

? \`["月", "火", "水", "木"]\` から「水」を取り出す番号は?
= \`[2]\` です。月が0、火が1、水が2です。

* 番号は0から。最後は length - 1
* 後ろに足すのは push、後ろを取るのは pop`);
lesson('f2-1f', `**オブジェクト**は、名前つきの引き出しです。「名前: 値」の組で、関係のある情報をまとめます。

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

! キーが変数に入っているときは、点ではなくカギカッコです。

? \`book\` に、著者(author)「森さん」を足すには?
= \`book.author = "森さん";\` です。なかったキーに入れると、新しくできます。

* const でも中身は変えられる
* 名前が変数の中にあるときは \`obj[変数]\``);
lesson('f2-1g', `配列には、for を書かずに済む便利なメソッドがあります。やりたいことで選びます。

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

! \`{ }\` で囲んだら return が必要です。\`a => { a + 1 }\` は undefined になります。

? 商品の配列から「売り切れでないものの、名前だけの一覧」を作るには、何と何を使う?
= \`filter\` で売り切れでないものを選び、\`map\` で名前に変えます。

* 変える map、選ぶ filter、1つ見つける find、まとめる reduce
* reduce の最後の値は、始まりの値`);
lesson('f2-1h', `今のJavaScriptでよく出てくる、短い書き方を4つ覚えます。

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

! オブジェクトを返すアロー関数は、\`() => ({ a: 1 })\` と丸カッコで包みます。

? \`{ ...pet, years: 5 }\` はどんなオブジェクト?
= \`{ kind: "猫", years: 5 }\` です。pet を広げたあと、years だけを新しい値で上書きします。

* \`\${ }\` はバッククォートの中だけ
* \`...\` を使うと、元を変えずに新しいものを作れる`);
lesson('f2-2a', `ブラウザはHTMLを読み込むと、JavaScriptからさわれる形に変えます。これを**DOM(ドム)**と言います。DOMを変えると、画面も変わります。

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

! 見つからないとき、querySelector は \`null\` を返します。その後で \`.textContent\` を使うとエラーになります。打ちまちがいや、\`.\` のつけ忘れを確かめます。

? \`querySelector("card")\` としたら null でした。HTMLには \`class="card"\` があります。なぜ?
= \`.\` がないので、\`<card>\` というタグを探しています。\`".card"\` と書きます。

* 1つなら querySelector、全部なら querySelectorAll
* 作っただけでは出ない。append で入れる`);
lesson('f2-2b', `クリックや入力など、ページで起きる出来事を**イベント**と言います。「これが起きたら、この関数を呼んで」と頼むのが \`addEventListener\` です。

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

! ページを開いただけで処理が動いてしまうときは、\`like()\` とカッコをつけていないかを確かめます。

? 押すたびに \`dark\` クラスが付いたり外れたりするボタンにするには、クリックで何を呼ぶ?
= \`document.body.classList.toggle("dark");\` のように toggle を呼びます。

* 渡すのは関数の名前だけ(カッコなし)
* 付け外しは classList.toggle`);
lesson('f2-2c', `項目が100個あるリストで、ボタン1つ1つにイベントをつけるのは大変です。しかも、**あとから足した項目には効きません**。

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

! \`if (!btn) return;\` を忘れると、すき間を押したときに null をさわってエラーになります。

? あとから \`<li>\` を1つ足しました。その注文ボタンは動く?
= 動きます。イベントは親の \`<ul>\` についているので、足した分のクリックも受け取れます。

* 親に1つつければ、増えた子にも効く
* 押された場所は event.target、目当ての要素は closest で探す`);
lesson('f2-2d', `フォームは送信されると、**ページを読み込み直す**のが元々の動きです。自分で処理したいときは、まずそれを止めます。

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

! エラーは alert より、その欄の近くに文字で出すほうが、直す場所がわかりやすくなります。

? 送信すると一瞬 console に文字が出て、すぐ消えます。なぜ?
= ページが読み込み直されているからです。\`event.preventDefault()\` があるか、引数の \`event\` を書いているかを確かめます。

* submit では最初に preventDefault
* 比べる前に trim`);
lesson('f2-3a', `データの取得のように**時間のかかる処理**を待つ間、画面が固まっては困ります。そこでJavaScriptは、時間のかかるものを「後で結果を知らせて」と預けて、先に次の行へ進みます。これが**非同期**です。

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

! \`await\` を忘れると、結果ではなく引換券が入ります。表示すると \`Promise { <pending> }\` と出るのが目印です。

? 上の例で、最後の「テレビを見る」を料理のあとにしたいときは?
= \`await cook();\` と待ってから表示します(async 関数の中か、モジュールの中で使えます)。

* 預けた処理は、今の処理が終わってから動く
* await は結果が出るまで、その関数の続きを待つ`);
lesson('f2-3b', `\`fetch\` は、URLを指定してデータをもらう命令です。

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

! 画面に「undefined」が並ぶときは、失敗の返事をそのまま使っていることがあります。\`res.ok\` の確認を足しましょう。

? Wi-Fiが切れているとき、fetch はどうなる?
= 返事が届かないので、これはエラーになります。\`try...catch\` で受け止めます(次のレッスン)。

* fetch も json() も await が必要
* 404でもエラーにならない。\`res.ok\` を自分で見る`);
lesson('f2-3c', `失敗するかもしれない処理は、\`try\` の中に入れておきます。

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

! try の最後に「消す」を書くと、失敗したときに通らず、「読み込み中」が残り続けます。

? 「消す」を try と catch の両方に書いてもよさそうです。finally のほうがよいのはなぜ?
= 1か所で済み、片方を書き忘れる心配がないからです。

* throw したら catch へ飛び、try の残りは動かない
* 必ずすることは finally に書く`);
lesson('f2-4a', `コードが長くなったら、ファイルに分けます。分けたファイルを**モジュール**と言い、外に出すのが \`export\`、取り込むのが \`import\` です。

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

! HTMLファイルをダブルクリックで開くと、モジュールは安全上の理由で読み込めないことが多いです。Viteなどの開発サーバーで開きます。

? \`import yen from "./price.js"\` と書いたら、エラーになりました。なぜ?
= yen は名前つき export なので、波カッコが必要です。\`import { yen } from …\` にします。

* 名前つきは \`{ }\` あり、default はなし
* 読み込む側のHTMLに \`type="module"\``);
lesson('f2-4b', `\`localStorage\` は、ブラウザの中の小さなメモ帳です。ページを閉じても残ります。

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

! パスワードなど、秘密のものは入れません。そのページのJavaScriptなら、だれでも読めてしまいます。

? 別のスマホで同じサイトを開くと、保存した内容は出てくる?
= 出てきません。そのブラウザの中だけに残ります。端末をまたいで使うには、サーバーに保存します。

* しまうとき stringify、出すとき parse
* なかったときは null`);
lesson('f2-5a', `買い物リストのアプリを考えます。よくある失敗は、**画面を直接いじる**ことです。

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

! 画面の文字を読み取ってデータの代わりにするのも、食い違いのもとです。いつも状態のほうを見ます。

? 「まだ買っていない物だけ表示」のボタンをつけます。状態に足すのは?
= 「今、絞り込み中かどうか」だけです。絞り込んだ後の一覧は、render の中で filter を使って作ります。

* 状態を変える → 画面を作り直す
* 計算で出せるものは、状態に持たない`);
lesson('f2-5b', `## 1つの関数に、1つの役割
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

! 1回しか出てこないものまで、無理にまとめる必要はありません。同じ形が3回出てきたら考える、くらいで十分です。

? 「赤い枠のエラー表示」と「緑の枠の成功表示」が別々の関数になっています。どうまとめる?
= \`showMessage(text, type)\` のように、違う部分(文と種類)を引数にして、1つの関数にします。

* 1つの関数に1つの役割
* 違う部分を引数にして、共通化する`);

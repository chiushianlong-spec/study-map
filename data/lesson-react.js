// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f5-1a', `JavaScriptの最後のレッスンで、「データを変えて、画面を作り直す」という形を学びました。作り直す所を引き受けてくれるのが React です。あなたは「データがこうなら、画面はこう」と書くだけで済みます。

**React**は、画面を部品に分けて作るライブラリです。部品を**コンポーネント**と言います。レゴのように、小さな部品を組み合わせてページにします。

## コンポーネント=画面を返す関数
\`\`\`
function ShopInfo() {
  return (
    <section className="shop">
      <h2>もり食堂</h2>
      <p>10時から</p>
    </section>
  );
}
\`\`\`

使うときは、タグのように書きます:\`<ShopInfo />\`

名前は**大文字で始めます**。小文字だと、\`<section>\` のような普通のHTMLタグだと思われてしまいます。

## JSX
JavaScriptの中に書く、HTMLに似た書き方が**JSX**です。HTMLとは少し違います。
- \`class\` → \`className\`、\`for\` → \`htmlFor\`(元の言葉は、JavaScriptで別の意味があるため)
- 返すのは1つのまとまり。並べるなら \`<> … </>\` で包む
- \`<img />\` のように、必ず閉じる
- \`{ }\` の中に、変数や計算を書ける

## props=部品に渡す材料
\`\`\`
function Price({ item, yen }) {
  return <p>{item}は{yen * 2}円(2個)</p>;
}

<Price item="りんご" yen={150} />
\`\`\`

文字列は引用符、それ以外は \`{ }\` で渡します。受け取る側は \`{ item, yen }\` と分割代入で取り出します。

## 始め方
\`\`\`
npm create vite@latest my-react
\`\`\`
質問で \`React\` と \`TypeScript\`(または JavaScript)を選び、\`npm install\`、\`npm run dev\` と進めます。\`src/App.tsx\` を書きかえると、画面が変わります。

## 部品を1つずつ読む
~ function ShopInfo() :: ShopInfo という部品。中身は普通の関数
~ return ( … ) :: 画面に出すものを返す。カッコは、何行にも分けて書くため
~ className="shop" :: HTMLの class のこと
~ <ShopInfo /> :: 部品を使う。関数を呼ぶかわりに、タグの形で書く

## 部品を組み合わせる
\`\`\`
function App() {
  return (
    <main>
      <h1>お店の一覧</h1>
      <Shop name="もり食堂" open={10} />
      <Shop name="うみ喫茶" open={8} />
    </main>
  );
}

function Shop({ name, open }) {
  return <p>{name}:{open}時から</p>;
}
\`\`\`

~ <Shop name="もり食堂" open={10} /> :: Shop という部品に、名前と時間を渡す
~ function Shop({ name, open }) :: 渡されたものを、name と open で受け取る
~ {name} :: \`{ }\` の中は JavaScript。name の中身が出る

同じ部品を2回使い、渡す値だけを変えています。

## 出したり、出さなかったり
\`\`\`
{isNew && <span>新着</span>}
{stock > 0 ? <p>あり</p> : <p>売り切れ</p>}
\`\`\`

~ && :: 左が true のときだけ、右を出す
~ ? : :: どちらかを出す

\`{ }\` の中に if 文は書けないので、この2つをよく使います。

## TypeScript なら
\`\`\`
type ShopProps = { name: string; open: number };
function Shop({ name, open }: ShopProps) { … }
\`\`\`

## やってみよう
1. \`App.tsx\` を、自分の好きなお店の一覧に変える
2. \`Shop\` に「定休日」を足して渡す
3. 名前を小文字の \`shop\` にすると、どうなるか見る

## 実務ではここまで見る
部品の props は、**使う人への説明書**です。
- 数を少なく。10個を超えたら、分けられないかを考える
- \`isRed\` \`isBig\` \`isGhost\` を並べず、\`variant="danger"\` のように1つで選ばせる
- 中身を自由にしたいなら、\`children\` で受け取る
- 受け取った props を書きかえない

\`\`\`
type ButtonProps = {
  variant?: "primary" | "danger";
  children: React.ReactNode;
} & React.ComponentProps<"button">;

function Button({ variant = "primary", ...rest }: ButtonProps) {
  return <button type="button" className={\`btn \${variant}\`} {...rest} />;
}
\`\`\`
~ React.ComponentProps<"button"> :: 普通の button が持つもの(onClick、disabled など)を全部受け取れる
~ {...rest} :: children も含めて、残りをそのまま渡す

部品を別の部品の**中で定義しない**ことも大切です。描くたびに新しい部品と見なされ、入力中の文字が消えます。

! 受け取った props は、部品の中で書きかえません。親から借りたものだと考えます。

? 上の \`<Price />\` は、画面に何と出る?
= 「りんごは300円(2個)」です。\`{ }\` の中が計算されて表示されます。

* 名前は大文字で始める
* class は className
* 渡された値は \`{ }\` で表示する`);
lesson('f5-1b', `数を数えるボタンを、前に JavaScript で作りました。変数を増やし、画面の文字も書きかえる、2つの仕事が必要でした。React では、値を変えるだけで、画面があとからついてきます。

**state**は、部品が覚えている値です。state が変わると、Reactが画面を作り直してくれます。

\`\`\`
function Lamp() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)}>
      {on ? "点灯中" : "消灯中"}
    </button>
  );
}
\`\`\`

- \`on\`:今の値
- \`setOn\`:値を変えるための関数
- \`useState(false)\`:最初の値

\`on = true\` のように直接変えても、Reactは気づきません。必ず set の関数を使います。

## onClick には関数を渡す
\`onClick={setOn(!on)}\` と書くと、表示した瞬間に実行されてしまいます。\`() => …\` で包んで、「押されたらこれをして」と渡します。

## 値は「その表示のときの写真」
1回の表示の間、\`on\` の値はずっと同じです。set を呼んでも、変わるのは**次の表示**からです。

前の値をもとに続けて変えたいときは、関数を渡します。
\`\`\`
setScore(s => s + 10);
setScore(s => s + 10);   // 前の結果を受け取るので、合わせて +20
\`\`\`

## 配列とオブジェクトは、新しく作る
Reactは「別のものに入れ替わったか」で変化を見分けます。中身だけを変えると気づきません。

\`\`\`
setTags([...tags, "新しい"]);                // 足す
setTags(tags.filter(t => t !== "古い"));     // 消す
setUser({ ...user, name: "りく" });          // 一部を変える
\`\`\`

## 1つずつ読む
~ import { useState } from "react"; :: 使う前に、ファイルの上で取り込む(例では省いています)
~ const [on, setOn] :: useState が返す2つのものを、分割代入で受け取る
~ useState(false) :: 覚えておく場所を作る。最初は false
~ onClick={() => setOn(!on)} :: 押されたら、今と逆の値にする
~ {on ? "点灯中" : "消灯中"} :: 値によって、出す文字を変える

\`[値, set値]\` という名前のつけ方が、決まった形です。

## 押したときに起きること
1. ボタンを押す
2. \`setOn(true)\` が「次は true です」と React に伝える
3. React が \`Lamp\` をもう一度呼ぶ。今度の \`on\` は true
4. 返ってきた新しい画面と、前の画面の**違う所だけ**を直す

部品の関数は、何度も呼び直されます。普通の変数だと毎回最初に戻ってしまうので、\`useState\` で覚えてもらいます。

## 入力欄とつなぐ
\`\`\`
const [text, setText] = useState("");

<input value={text} onChange={e => setText(e.target.value)} />
<p>{text.length}文字</p>
\`\`\`

~ value={text} :: 欄に出す文字は、いつも text
~ onChange={e => …} :: 打つたびに呼ばれる
~ e.target.value :: 今、欄に入っている文字

## 小さなToDo
\`\`\`
function Todo() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function add() {
    if (text.trim() === "") return;
    setItems([...items, text]);
    setText("");
  }
  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={add}>追加</button>
      <p>{items.length}件</p>
    </>
  );
}
\`\`\`

件数は \`items.length\` で計算できるので、state にしません。前に学んだ「計算で出せるものは持たない」が、ここでも生きています。

## やってみよう
1. 数を数えるボタンを作る(+1、−1、0に戻す)
2. 上の Todo を打って、件数が増えるのを見る
3. \`setItems\` を \`items.push(text)\` に変えて、動かないことを確かめる

## 実務ではここまで見る
仕事でつまずきやすい点です。
\`\`\`
setCount(count + 1);
setCount(count + 1);        // 2回呼んでも、1しか増えない
setCount(c => c + 1);
setCount(c => c + 1);        // 2増える
\`\`\`
前の値から作るときは、\`c => c + 1\` の形にします。待ったあと(\`await\` の後ろ)で使うときも同じです。

- state を直接変えない:\`user.name = "x"; setUser(user)\` は、同じ実物なので画面が変わらない
- 描いている途中で \`setX\` を呼ばない:無限に描き直しになる
- いつも一緒に変わる値は、1つにまとめる

連打を防ぐときは、\`disabled\` に加えて、処理の最初でも「送信中なら何もしない」と確かめます。

! \`tags.push(…)\` のあとに \`setTags(tags)\` としても、同じ配列なので画面は変わりません。

? \`setOn(true)\` のすぐ次の行で \`console.log(on)\` とすると、何が出る?
= 前の値(false)です。新しい値が見えるのは、次に表示されるときです。

* 変えるのは set の関数で
* 続けて変えるなら \`set(前 => 新しい値)\`
* 配列は \`[...元, 追加]\` で新しく作る`);
lesson('f5-1c', `前のレッスンの Todo は、件数だけで、中身が出ていませんでした。配列の中身を、1つずつ画面に並べましょう。

一覧は、配列の \`map\` で**データ1つずつを、タグに変えて**表示します。

\`\`\`
const members = [
  { id: "m1", name: "はる" },
  { id: "m2", name: "なつ" },
];

<ol>
  {members.map(m => <li key={m.id}>{m.name}さん</li>)}
</ol>
\`\`\`

\`map\` は変換した新しい配列を返すので、そのまま画面に並びます。\`forEach\` は何も返さないので、画面には何も出ません。

絞り込みたいときは、\`members.filter(…).map(…)\` とつなげます。

## key=名札
\`key\` は、Reactが「どれがどれか」を見分けるための名札です。一番外側のタグにつけます。

教室で席替えをしても、名札があればだれかわかります。名札が「前から何番目」だったら、席替えのたびに別の人になってしまいます。

- よい:データが持つ \`id\`(重ならず、変わらない)
- 避けたい:並び順の番号。並べ替えや削除で、別の項目とまちがえる
- だめ:\`Math.random()\`。毎回変わるので、毎回作り直しになる

## 1つずつ読む
~ {members.map( … )} :: 配列を1つずつ変換する。\`{ }\` の中なので JavaScript
~ m => … :: 1人分のデータを m と呼ぶ
~ <li key={m.id}> :: 1人につき、li を1つ返す。key は名札
~ {m.name}さん :: その人の名前を出す

変換のようすです。
\`\`\`
{ id: "m1", name: "はる" }  →  <li>はるさん</li>
{ id: "m2", name: "なつ" }  →  <li>なつさん</li>
\`\`\`

## 部品にして並べる
1件分が大きくなったら、部品に分けます。
\`\`\`
{books.map(book => (
  <BookCard key={book.id} title={book.title} price={book.price} />
))}
\`\`\`

\`key\` は、map のすぐ内側、つまり \`<BookCard>\` につけます。BookCard の中の \`<div>\` ではありません。

## 0件のとき
\`\`\`
{books.length === 0 ? (
  <p>まだ本がありません</p>
) : (
  <ul>{books.map(b => <li key={b.id}>{b.title}</li>)}</ul>
)}
\`\`\`

何も出ないと、壊れているのか、0件なのかがわかりません。ひとこと添えましょう。

## 消すボタンをつける
\`\`\`
<li key={t.id}>
  {t.title}
  <button onClick={() => remove(t.id)}>削除</button>
</li>
\`\`\`
\`\`\`
function remove(id) {
  setTodos(todos.filter(t => t.id !== id));
}
\`\`\`

~ () => remove(t.id) :: 押されたときに、この項目の id を渡して呼ぶ
~ t.id !== id :: 消したいもの以外を残す

## よく出る注意
\`\`\`
Warning: Each child in a list should have a unique "key" prop.
\`\`\`
「一覧の1つ1つに、重ならない key をつけてください」という意味です。

## やってみよう
1. Todo の項目を \`{ id: crypto.randomUUID(), title: text }\` の形にする
2. 一覧を出し、削除ボタンをつける
3. 完了のチェックを足す(ヒント:map で、押されたものだけ \`{ ...t, done: !t.done }\` にする)

## 実務ではここまで見る
\`key\` に配列の番号(index)を使うと、**並べ替えや途中の削除**で、入力中の文字やチェックが別の行に移ります。
\`\`\`
{items.map((item, i) => <Row key={i} item={item} />)}       // 動く一覧では危ない
{items.map((item) => <Row key={item.id} item={item} />)}    // よい
\`\`\`
- DBの id を使う。なければ、**作ったときに1回だけ** \`crypto.randomUUID()\` でつける
- 描くたびに \`Math.random()\` を key にすると、毎回作り直しになり、遅く、入力も消える

一覧の処理は、しぼる → 並べる → \`map\` の順に、JSXの外で済ませます。JSXの中に長い計算を書くと、読めなくなります。

1000件を超えるなら、ページに分けるか、見えている分だけを描きます。

! 番号を key にした一覧で途中の項目を消すと、入力中の文字がとなりの欄にずれることがあります。

? データに id がないときは?
= 追加するときに \`crypto.randomUUID()\` などで id をつけて、データと一緒に持ちます。表示のたびに作るのではないところが大事です。

* 一覧は map で作る
* key は、重ならず変わらない id`);
lesson('f5-2a', `\`useState\` のほかにも、\`use\` で始まる道具があります。4つ出てきますが、最初に使うのは useEffect と useRef の2つです。useMemo と useCallback は「そういうものがある」で十分です。

\`use\` で始まる、Reactの特別な関数を**フック**と言います。

## useEffect:表示のあとにする仕事
データの取得やタイマーなど、画面の外とのやり取りに使います。

\`\`\`
useEffect(() => {
  document.title = \`\${count}件\`;
}, [count]);
\`\`\`

最後の配列は「**これが変わったら、もう一度**」という見張りのリストです。
- \`[count]\`:最初と、count が変わったとき
- \`[]\`:見張るものなし=最初の表示のあとだけ
- 書かない:表示のたびに毎回

開発中は、片付け忘れに気づけるように、わざと2回動くことがあります(StrictMode)。

## useRef:さわりたい要素や、メモを持つ
\`\`\`
const videoRef = useRef(null);

<video ref={videoRef} src="cat.mp4" />
<button onClick={() => videoRef.current.play()}>再生</button>
\`\`\`

中身は \`.current\` にあります。state と違い、変えても画面は作り直されません。

## useMemo と useCallback:覚えておく
- \`useMemo(() => 重い計算, [材料])\`:計算した**結果**を覚える
- \`useCallback(関数, [材料])\`:**関数**そのものを覚える

材料が変わらなければ、前のものを使い回します。遅いと感じてから使えば十分です。

## useEffect を1つずつ読む
~ useEffect(関数, 見張りのリスト) :: 形はいつもこの2つ組
~ () => { document.title = … } :: 画面を出したあとに、すること
~ [count] :: count が前と変わっていたら、もう一度する

## データを取ってくる
\`\`\`
const [users, setUsers] = useState([]);

useEffect(() => {
  async function load() {
    const res = await fetch("/api/users");
    setUsers(await res.json());
  }
  load();
}, []);
\`\`\`

~ async function load() :: useEffect に渡す関数そのものは async にできないので、中に作る
~ load(); :: 作って、すぐ呼ぶ
~ [] :: 最初の1回だけ

\`[]\` を忘れると、「取る → state が変わる → 描き直す → また取る」と止まらなくなります。

## 後片付け
タイマーなどは、部品が消えるときに止めます。\`return\` で片付けの関数を返します。
\`\`\`
useEffect(() => {
  const timer = setInterval(() => setSec(s => s + 1), 1000);
  return () => clearInterval(timer);
}, []);
\`\`\`

~ setInterval(関数, 1000) :: 1秒ごとにくり返す
~ return () => … :: 片付け。部品がなくなるときに呼ばれる

## useEffect がいらない場面
計算で出せるものに、useEffect は使いません。
\`\`\`
const total = price * count;   // これだけでよい
\`\`\`
ボタンを押したときの仕事も、onClick の中に書きます。「画面が出たこと」がきっかけのときだけ、useEffect です。

## useRef を1つずつ読む
~ useRef(null) :: 最初は空の入れ物を作る
~ ref={videoRef} :: この要素を、入れ物に入れてもらう
~ videoRef.current :: 入っている要素。\`querySelector\` で見つけたものと同じように使える

## やってみよう
1. 1秒ごとに増えるストップウォッチを作る
2. ページが開いたら、入力欄にカーソルが入るようにする(\`inputRef.current.focus()\`)
3. 見張りのリストを \`[]\`、\`[count]\`、なし、と変えて \`console.log\` の回数を比べる

## 実務ではここまで見る
\`useEffect\` を書く前に、「**外の世界とつなぐものか?**」と聞きます。計算なら描くときに、操作の結果ならイベントの中で行います。くわしくは「useEffect を減らす」で扱います。

\`useRef\` は、「変わっても描き直さなくてよいもの」を持ちます。
- タイマーの番号
- 前回の値
- 入力欄にフォーカスを移すための、要素そのもの

\`\`\`
const inputRef = useRef<HTMLInputElement>(null);
function onError() { inputRef.current?.focus(); }
\`\`\`
画面に出す値を ref に入れてはいけません。変わっても、画面が変わらないからです。

依存の配列の警告は、消すのではなく、作りを直す合図と考えます。

! useEffect の中で state を変え、その state を見張ると、終わらない繰り返しになります。

? 検索の文字 \`word\` が変わるたびに、データを取り直すには?
= \`useEffect(() => { … }, [word]);\` と、見張りのリストに word を入れます。

* \`[]\` なら最初だけ
* 要素をさわるなら useRef の \`.current\`
* 結果は useMemo、関数は useCallback`);
lesson('f5-2b', `料理で、よく使う手順に「下ごしらえA」と名前をつけておくと、レシピが短くなります。フックの組み合わせにも名前をつけて、使い回せます。新しい機能ではなく、**ただの関数**です。

同じフックの組み合わせを何度も書くようになったら、自分の関数にまとめられます。これが**カスタムフック**です。

\`\`\`
function useSwitch(first = false) {
  const [on, setOn] = useState(first);
  const flip = () => setOn(v => !v);
  return { on, flip };
}

function Menu() {
  const { on, flip } = useSwitch();
  return (
    <>
      <button onClick={flip}>メニュー</button>
      {on && <nav>…</nav>}
    </>
  );
}
\`\`\`

使う側は、「どうやって切り替えるか」を知らなくても使えます。

## 決まり
- 名前は \`use\` で始める。Reactの道具が「これはフックだ」とわかり、使い方のまちがいを調べられる
- フックは、部品やフックの**一番上**で呼ぶ。\`if\` や繰り返しの中では呼ばない

## 共有されるのは「やり方」だけ
カスタムフックは、料理の**レシピ**です。2つの部品が同じレシピを使っても、できあがる料理は別々です。片方の \`on\` を変えても、もう片方は変わりません。

同じ値を2か所で使いたいなら、共通の親で state を持つか、次で学ぶ Context を使います。

## 1つずつ読む
~ function useSwitch(first = false) :: 最初の値を受け取る。なければ false
~ const [on, setOn] = useState(first); :: 中で、普通のフックを使う
~ const flip = () => setOn(v => !v); :: 逆にする関数を用意する
~ return { on, flip }; :: 使う側に必要なものだけを渡す
~ const { on, flip } = useSwitch(); :: 使う側。分割代入で受け取る

## まとめる前と後
前:部品の中に、細かい手順が全部見えています。
\`\`\`
function Menu() {
  const [on, setOn] = useState(false);
  const flip = () => setOn(v => !v);
  …
}
\`\`\`
後:「スイッチを使う」という1行になります。
\`\`\`
function Menu() {
  const { on, flip } = useSwitch();
  …
}
\`\`\`

## 役に立つ例:保存される state
\`\`\`
function useSaved(key, first) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key);
    return text === null ? first : JSON.parse(text);
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

const [todos, setTodos] = useSaved("todos", []);
\`\`\`

~ useState(() => { … }) :: 最初の値を計算で決めるとき、関数を渡す。最初の1回だけ動く
~ useEffect(…, [key, value]) :: 値が変わるたびに、保存する
~ return [value, setValue] :: useState と同じ形で返すので、使い方も同じ

\`useState\` を \`useSaved\` に変えるだけで、閉じても残る Todo になります。

## なぜ if の中で呼べない?
React は、フックを**呼ばれた順番**で見分けています。表示のたびに順番や回数が変わると、どの state のことかわからなくなります。

## やってみよう
1. \`useSwitch\` を作り、2つのメニューで使う。別々に動くことを確かめる
2. \`useSaved\` を写して、Todo を保存できるようにする

## 実務ではここまで見る
カスタムフックに出すと、**部品は見た目、フックはやり方**と、役割が分かれます。
\`\`\`
function useDebounced<T>(value: T, ms = 300): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

const word = useDebounced(q);     // 打つのが止まってから変わる
\`\`\`
~ return () => clearTimeout(t); :: 次の文字が来たら、前の予約を片付ける

- 名前で「何をしてくれるか」がわかるようにする:\`useCart\`、\`useOnline\`
- \`useMount\` のように、useEffect を包んだだけのものは、かえって中が見えなくなる
- 2か所で使うか、部品が長くて読めないときに出す

! 1回しか使わないものを、急いでフックにする必要はありません。同じ形が2、3回出てきてからで十分です。

? 上の \`useSwitch\` を1つの部品の中で2回呼ぶと?
= 別々のスイッチが2つできます。呼ぶたびに、新しい state が作られるからです。

* 名前は \`use\` で始める
* 共有するのは処理。値は別々`);
lesson('f5-3a', `お店のサイトなら「トップ」「スタッフ紹介」「お問い合わせ」と、画面がいくつもあります。React だけでは画面は1つなので、URLごとに出すものを切り替える道具を足します。

普通の \`<a>\` で移動すると、ページ全体を読み込み直すので、state も消えてしまいます。**React Router**は、読み込み直さずに、URLに合わせて画面の一部を切り替える道具です。

\`\`\`
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/staff" element={<Staff />} />
  <Route path="/staff/:name" element={<Profile />} />
</Routes>
\`\`\`

\`path\` のURLに来たら \`element\` の部品を出す、という対応表です。

## 移動する
\`\`\`
<Link to="/staff">スタッフ紹介</Link>
\`\`\`

行き先は \`to\` に書きます。ボタンを押したあとなど、処理の中で移動するなら \`useNavigate\` を使います。

\`\`\`
const navigate = useNavigate();
navigate("/");
\`\`\`

## 変わる部分を受け取る
\`:name\` のようにコロンをつけた所には、何が来ても当てはまります。中身は \`useParams\` で取り出します。

\`\`\`
// /staff/hana を開いたとき
const { name } = useParams();   // "hana"
\`\`\`

コロンの後ろの名前と、取り出す名前は同じにします。値は必ず**文字列**です。\`/orders/12\` の 12 も \`"12"\` なので、数と比べるなら \`Number( )\` で変えます。

## 入れて、つなぐ
\`\`\`
npm install react-router
\`\`\`
\`\`\`
// main.tsx
import { BrowserRouter } from "react-router";

<BrowserRouter>
  <App />
</BrowserRouter>
\`\`\`

アプリ全体を \`BrowserRouter\` で包みます。これで、中のどこからでもURLを使えます。古い説明では \`react-router-dom\` と書かれていることがあります。

## 1つずつ読む
~ <Routes> :: 対応表の入れ物。URLに合うものを1つ選ぶ
~ path="/staff" :: このURLのとき
~ element={<Staff />} :: この部品を出す
~ path="/staff/:name" :: \`/staff/\` のあとは何でもよい。それを name と呼ぶ

## 詳しい画面を作る
\`\`\`
function Profile() {
  const { name } = useParams();
  const person = staff.find(s => s.slug === name);

  if (!person) return <p>見つかりませんでした</p>;
  return <h1>{person.title}</h1>;
}
\`\`\`

~ useParams() :: 今のURLの、変わる部分を取り出す
~ find(…) :: 一覧から、合う1人を探す
~ if (!person) :: URLは手で書きかえられるので、ない場合も必ず考える

## 一覧からリンクする
\`\`\`
{staff.map(s => (
  <li key={s.slug}><Link to={\`/staff/\${s.slug}\`}>{s.title}</Link></li>
))}
\`\`\`

## 見つからないページ
\`\`\`
<Route path="*" element={<NotFound />} />
\`\`\`
\`*\` は「どれにも合わなかったとき」です。

## 共通の枠
ヘッダーのように、どの画面でも同じものは \`<Routes>\` の**外**に置きます。
\`\`\`
<Header />
<Routes> … </Routes>
\`\`\`

## やってみよう
1. トップと一覧の2画面を作り、\`<Link>\` で行き来する
2. 一覧から、1件ずつの画面へ進めるようにする
3. \`<Link>\` を \`<a href>\` に変えて、画面のちらつきや state の違いを見る

## 実務ではここまで見る
画面移動での、実務の確認点です。
- しぼりこみやページ番号は、\`useSearchParams\` でURLに置く
- ログインの必要な画面は、**見せる前に**確かめる。ただし、本当の守りはAPI側
- 移動したら、上までスクロールし、ページの題名(\`document.title\`)も変える
- 書きかけのまま離れるときは、確認を出す
- 使う画面だけ読み込む(\`lazy\`)と、最初の表示が軽くなる

\`\`\`
const [params, setParams] = useSearchParams();
const page = Math.max(1, Number(params.get("page")) || 1);
\`\`\`
URLの \`:id\` も、だれでも書きかえられます。数でないとき、ないときの画面を用意します。

公開先で読み直すと404になるときは、「どの道でも index.html を返す」設定が抜けています。

! \`items.find(i => i.id === id)\` で見つからないときは、数値と文字列を \`===\` で比べていないかを確かめます。

? \`path="/shop/:area/:id"\` で、\`/shop/tokyo/7\` を開くと?
= \`useParams()\` は \`{ area: "tokyo", id: "7" }\` を返します。どちらも文字列です。

* 移動は \`<Link to="…">\`
* \`:名前\` の値は useParams で受け取る(文字列)`);
lesson('f5-3b', `部品が増えると、「この値は、どの部品が持つべき?」という悩みが出てきます。正解は「**使う部品の、一番近い共通の親**」です。まずはこの考え方から見ていきます。

## props のバケツリレー
一番上の部品が持つ「ログイン中の人」を、ずっと下の部品で使いたいとします。間の部品は使わないのに、受け取って渡すだけ。これを**バケツリレー**(prop drilling)と言います。

## Context=館内放送
**Context**を使うと、上で流した値を、下のどの部品でも直接聞けます。

\`\`\`
const ThemeContext = createContext("light");   // 1. 放送局を作る

<ThemeContext.Provider value="dark">           // 2. 流す
  <Page />
</ThemeContext.Provider>

function Deep() {
  const theme = useContext(ThemeContext);      // 3. 聞く
  return <p>{theme}</p>;
}
\`\`\`

テーマ、ログイン中の人、言語など、**広く使い、あまり変わらない値**に向いています。

## 状態管理ライブラリ
Zustand や Redux などは、共有する state が多く、よく変わるときに便利です。最初は使わなくて大丈夫です。

## どこに置くか、の順番
1. その部品だけで使う → その部品の \`useState\`
2. 兄弟の部品でも使う → **共通の親**の useState
3. あちこちで使う → Context やライブラリ

小さく始めて、必要になったら広げます。

## 共通の親に置く(state のリフトアップ)
検索欄と結果一覧が、同じ文字を使う例です。
\`\`\`
function Page() {
  const [word, setWord] = useState("");
  return (
    <>
      <SearchBox word={word} onChange={setWord} />
      <Result word={word} />
    </>
  );
}

function SearchBox({ word, onChange }) {
  return <input value={word} onChange={e => onChange(e.target.value)} />;
}
\`\`\`

~ const [word, setWord] :: 親の Page が持つ
~ word={word} :: 値を、下へ渡す
~ onChange={setWord} :: 変えるための関数も、下へ渡す

**値は上から下へ、変えたいという連絡は下から上へ**流れます。子が直接変えるのではなく、親にお願いします。

## Context を1つずつ読む
~ createContext("light") :: 放送局を作る。"light" は、だれも流していないときの値
~ <ThemeContext.Provider value="dark"> :: この中の部品に "dark" を流す
~ useContext(ThemeContext) :: 一番近い放送局の値を受け取る

新しい React では、\`.Provider\` を省いて \`<ThemeContext value="dark">\` とも書けます。

## state と組み合わせる
\`\`\`
function App() {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Header />
      <Page />
    </UserContext.Provider>
  );
}
\`\`\`

Context は**運ぶ道具**です。覚えておくのは、やはり \`useState\` の仕事です。

## 迷ったときの質問
1. 使うのは1つの部品だけ? → そこに置く
2. 2つ、3つで使う? → 共通の親
3. 遠く離れたいろいろな所で使う? → Context
4. 変わることが多く、Context では大変? → ライブラリを調べる

## やってみよう
1. 上の \`Page\` を作り、打った文字が Result に出るのを見る
2. 明るい・暗いを切り替えるボタンを、Context で作る

## 実務ではここまで見る
Context で困るのは、**値が変わると、使っている部品が全部描き直される**ことです。
- よく変わるもの(入力中の文字)と、あまり変わらないもの(テーマ、ログインの人)を、同じ Context に入れない
- \`value={{ user, setUser }}\` は、描くたびに新しいオブジェクトになる。\`useMemo\` で包む

置き場所の考え方です。
\`\`\`
サーバーから来たもの → TanStack Query(写しの管理を任せる)
URLで表せるもの     → URL
1つの画面の中        → useState / useReducer
本当に全体で使うもの → Context、Zustand など
\`\`\`
全体の状態に残るのは、思ったより少しです。APIの結果を自分で全体の状態に入れると、古くなったときの取り直しまで、自分で作ることになります。

! 何でも Context に入れると、どこで値が変わったのか追いにくくなり、関係のない部品まで作り直されます。

? となり合う「検索欄」と「結果一覧」で、検索の文字を共有したい。どこに置く?
= 2つを包んでいる共通の親の useState です。親から両方へ props で渡します。

* Context は props のバケツリレーをなくす
* まず useState、次に共通の親、最後に Context`);
lesson('f5-4a', `JavaScriptで、フォームの入力チェックを自分で書きました。欄が10個になると、同じようなコードが10回並びます。ここからは道具の力を借ります。

フォームは、入力欄が増えるほど大変になります。値の管理、チェック、エラーの表示…。そこで2つの道具を組み合わせます。
- **React Hook Form**:入力欄の値と、エラーの管理
- **Zod**:「どんな値なら正しいか」のルール

## Zod でルールを書く
\`\`\`
const schema = z.object({
  title: z.string().trim().min(3, "3文字以上で書いてください"),
  count: z.number().max(10),
});
type FormData = z.infer<typeof schema>;   // 型も作れる
\`\`\`

条件は \`.\` で続けて書きます。文字列の \`min\` は**文字の数**、数値の \`min\` は**数の大きさ**です。\`trim()\` を先に入れると、空白だけの入力を防げます。

## React Hook Form につなぐ
\`\`\`
const { register, handleSubmit, formState: { errors } } =
  useForm({ resolver: zodResolver(schema) });

<form onSubmit={handleSubmit(data => save(data))}>
  <input {...register("title")} />
  {errors.title && <p>{errors.title.message}</p>}
  <button>送信</button>
</form>
\`\`\`

- \`register("title")\`:\`name\` や \`onChange\` などを、まとめて返す。\`{...}\` で input に広げて渡す
- \`handleSubmit\`:チェックに通ったときだけ、中の関数を呼ぶ

## 入れる
\`\`\`
npm install react-hook-form zod @hookform/resolvers
\`\`\`

## Zod を1つずつ読む
~ z.object({ … }) :: オブジェクトの検査表を作る
~ title: z.string() :: title は文字列
~ .trim() :: 前後の空白を取る
~ .min(3, "…") :: 3文字以上。だめなら、この文を出す

検査表は、これだけでも試せます。
\`\`\`
const result = schema.safeParse({ title: "海", count: 3 });
result.success;                    // false
result.error.issues[0].message;    // "3文字以上で書いてください"
\`\`\`

## React Hook Form を1つずつ読む
~ useForm({ resolver: zodResolver(schema) }) :: 「チェックは、この検査表で」
~ register :: 欄を登録する関数
~ handleSubmit :: 送信のときに、先にチェックしてくれる
~ formState: { errors } :: 欄ごとのエラーが入っている

\`{...register("title")}\` は、広げるとこうなります。
\`\`\`
<input name="title" onChange={…} onBlur={…} ref={…} />
\`\`\`
これを自分で書かなくて済む、というのがありがたい所です。

## 数の欄に注意
入力欄の値は、いつも文字列です。\`count\` を数として扱うには、登録のときに伝えます。
\`\`\`
<input type="number" {...register("count", { valueAsNumber: true })} />
\`\`\`

## 送信中はボタンを止める
\`\`\`
const { formState: { errors, isSubmitting } } = useForm(…);

<button disabled={isSubmitting}>
  {isSubmitting ? "送信中…" : "送信"}
</button>
\`\`\`
二重に送るのを防げます。

## 流れのまとめ
1. ルールを Zod で書く
2. \`useForm\` に渡す
3. 各欄に \`{...register("名前")}\`
4. エラーを欄の近くに出す
5. \`handleSubmit\` で包んで送る

## やってみよう
1. 名前(必須)とメール(\`z.email()\`)のフォームを作る
2. 空のまま送り、エラーの文が出るのを見る
3. 「パスワードは8文字以上」を足す

## 実務ではここまで見る
仕事のフォームでは、送ったあとの動きまで作ります。
\`\`\`
const onSubmit = async (data) => {
  try {
    await api.post("/users", data);
    reset();
  } catch (e) {
    if (e.status === 409) setError("email", { message: "このメールは登録済みです" });
    else setError("root", { message: "保存できませんでした。もう一度お試しください" });
  }
};
\`\`\`
~ setError("email", …) :: サーバーが見つけたまちがいを、その欄のそばに出す
~ "root" :: 特定の欄ではない、全体の失敗

- Zod の決まりは、画面とサーバーで**同じものを使う**と、ずれない
- \`<label>\` を必ずつける。\`placeholder\` は代わりにならない
- 送信中は \`isSubmitting\` でボタンを止める
- 失敗しても入力は残す

! \`<input register="title">\` ではなく、\`{...register("title")}\` です。スプレッドを忘れると、つながりません。

? 「8文字以上のパスワード」のルールは?
= \`z.string().min(8)\` です。メッセージをつけるなら \`min(8, "8文字以上です")\` と書きます。

* 登録は \`{...register("名前")}\`
* ルールは \`z.string().min(数)\` のように続けて書く`);
lesson('f5-4b', `useEffect でデータを取るとき、読み込み中、エラー、データと、state が3つ必要でした。画面を移動して戻ると、また最初から取り直しです。よくある困りごとなので、専用の道具があります。

\`useEffect\` と \`fetch\` でデータを取ると、毎回同じものを書くことになります。読み込み中の state、エラーの state、取り直し、一度取ったものの使い回し…。**TanStack Query**は、これをまとめて引き受けてくれます。

\`\`\`
function Weather({ city }) {
  const { data, isPending, error } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => getWeather(city),
  });

  if (isPending) return <p>読み込み中…</p>;
  if (error) return <p>読み込めませんでした</p>;
  return <p>{data.temp}度</p>;
}
\`\`\`

- \`queryFn\`:データを取ってくる関数
- \`queryKey\`:取ってきたデータにつける**名札**

## 名札の働き
取ってきたデータは、名札をつけて棚(**キャッシュ**)にしまわれます。
- 同じ名札 → 棚のものをすぐ出せる
- 名札が変わる → 別のデータなので、取りに行く

だから、データを左右する値(ここでは city)は、必ず名札に入れます。

## データを変えたあと
棚のものは古くなります。「この名札はもう古い」と伝えると、取り直してくれます。
\`\`\`
queryClient.invalidateQueries({ queryKey: ["weather"] });
\`\`\`

## 比べてみる
自分で書くと、こうなります。
\`\`\`
const [data, setData] = useState(null);
const [error, setError] = useState(null);
const [loading, setLoading] = useState(true);
useEffect(() => { /* 取って、3つの state を変える */ }, [city]);
\`\`\`
TanStack Query なら、\`useQuery\` の1つで済みます。

## 準備
\`\`\`
npm install @tanstack/react-query
\`\`\`
\`\`\`
const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
\`\`\`
データをしまう棚(QueryClient)を1つ作り、アプリ全体で使えるようにします。

## 1つずつ読む
~ useQuery({ … }) :: データがほしい、と頼む
~ queryKey: ["weather", city] :: 名札。「東京の天気」「大阪の天気」を見分ける
~ queryFn: () => getWeather(city) :: 棚になければ、こうやって取ってきて
~ isPending :: まだデータがない
~ error :: 失敗したときのエラー
~ data :: 取ってきたもの

## 取ってくる関数
\`\`\`
async function getWeather(city) {
  const res = await fetch(\`/api/weather?city=\${encodeURIComponent(city)}\`);
  if (!res.ok) throw new Error("取得に失敗");
  return res.json();
}
\`\`\`

~ encodeURIComponent(city) :: 日本語や記号を、URLに入れられる形に変える

## 追加や変更は useMutation
\`\`\`
const add = useMutation({
  mutationFn: (title) => postTodo(title),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
});

<button onClick={() => add.mutate("牛乳を買う")}>追加</button>
\`\`\`

~ mutationFn :: 変える仕事をする関数
~ onSuccess :: うまくいったら、一覧の名札を「古い」にする → 自動で取り直す
~ add.mutate(…) :: 実行する

## 棚に入るもの、入らないもの
サーバーから来たデータは TanStack Query、入力中の文字や開閉の状態は \`useState\`、と分けると整理できます。

## やってみよう
1. JSONPlaceholder の \`/users\` を、useQuery で一覧にする
2. 画面を移動して戻り、すぐ出ることを確かめる
3. URLをまちがえて、エラーの表示を見る(何度かやり直してから出ます)

## 実務ではここまで見る
キーと、作り直しの約束をチームで決めておきます。
\`\`\`
const keys = {
  all: ["books"],
  list: (f) => ["books", "list", f],
  detail: (id) => ["books", "detail", id],
};

useMutation({
  mutationFn: updateBook,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.all }),
});
\`\`\`
~ ["books", "list", f] :: 条件もキーに入れる。入れ忘れると、条件を変えても前の結果が出る
~ keys.all :: 前の部分が同じキーを、まとめて古くする

- \`staleTime\`(新しいと見なす時間)を、データごとに決める。初めは0なので、画面に戻るたびに取り直す
- 自動のやり直しは、初めの設定で3回。404 や 401 では止める
- 取ってきたものを \`useState\` に写さない。写しの写しができて、ずれる

! fetch は404でもエラーにならないので、queryFn の中で \`res.ok\` を確かめて throw します。そうしないと \`error\` に入りません。

? 名札を \`["weather"]\` だけにして、city を東京から大阪に変えると?
= 名札が同じなので、東京のデータがそのまま出てしまいます。名札に city を入れます。

* queryKey は、データを見分ける名札
* 読み込み中・エラー・再取得・キャッシュを任せられる`);
lesson('f5-5a', `部品に見た目をつける方法は、いくつもあります。どれが正しいということはなく、仕事ではプロジェクトの決まりに合わせます。まず普通のCSSが書けることが土台なので、ここまでの知識は無駄になりません。

CSSは、普通に書くとページ全体に効きます。部品が増えると、別の人が作った \`.title\` と名前がぶつかります。これを防ぐ方法を2つ紹介します。

## CSS Modules:名前を自動で変える
\`\`\`
/* Menu.module.css */
.item { color: green; }
\`\`\`
\`\`\`
import styles from "./Menu.module.css";
<li className={styles.item}>カレー</li>
\`\`\`

できあがるHTMLでは \`Menu_item__x7f2\` のような、重ならない名前に変わります。だから、短い名前を安心して使えます。ファイル名は \`〜.module.css\` にします。

## Tailwind CSS:小さなクラスを組み合わせる
\`\`\`
<p class="p-4 text-lg font-bold text-red-600">セール</p>
\`\`\`

\`p-4\` は余白、\`text-lg\` は大きめの文字、というように、1つのクラスが1つの見た目を受け持ちます。CSSファイルに名前を考えなくて済みます。

## 画面の幅で変える
\`sm:\`、\`md:\`、\`lg:\` を前につけると、「**その幅以上のとき**」という意味になります。何もつけないものが、一番小さい画面の指定です。

\`\`\`
<div class="text-sm lg:text-xl">
\`\`\`

小さい画面では小さな文字、\`lg\`(1024px)以上で大きな文字です。モバイルファーストの考え方と同じです。

## CSS Modules を1つずつ読む
~ Menu.module.css :: \`.module\` が入ると、特別な扱いになる
~ import styles from … :: クラス名の対応表を取り込む。styles は自分で決めた名前
~ styles.item :: 対応表から、変換後の名前を取り出す

\`className="item"\` と文字で書くと、変換前の名前になるので効きません。\`{styles.item}\` と書きます。

2つつけるときは、テンプレートリテラルを使います。
\`\`\`
<li className={\`\${styles.item} \${styles.active}\`}>
\`\`\`

## Tailwind の読み方
名前は、CSSの短い言いかえです。
\`\`\`
p-4          padding: 1rem(16px)
px-4         左右の padding
mt-2         margin-top: 0.5rem(8px)
flex         display: flex
gap-4        gap: 1rem
text-lg      大きめの文字
font-bold    太字
bg-blue-600  青い背景(数が大きいほど濃い)
rounded-lg   角を丸く
\`\`\`

数字は「4で1rem」と覚えると計算できます。\`p-2\` は8px、\`p-8\` は32pxです。

## ボタンを作る
\`\`\`
<button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
  保存
</button>
\`\`\`

\`hover:\` は「マウスを乗せたとき」です。\`md:\` と同じように、前につけて条件を表します。

## 長くなって読みにくい?
部品にすれば、長いクラスは1か所だけです。
\`\`\`
function PrimaryButton({ children }) {
  return <button className="rounded-lg bg-blue-600 …">{children}</button>;
}
\`\`\`
\`children\` は、タグの間にはさんだ中身です。\`<PrimaryButton>保存</PrimaryButton>\` の「保存」が入ります。

## やってみよう
1. カードを1つ、CSS Modules で作る
2. 同じものを Tailwind で作り、書きやすさを比べる
3. \`md:\` を使って、広い画面だけ横並びにする

## 実務ではここまで見る
どの書き方でも、仕事で大切なのは**値をそろえる**ことです。
- 色、余白、文字の大きさは、決めた数種類から選ぶ(4、8、12、16、24…)
- \`mt-[13px]\` のような半端な値が増えたら、見直す合図
- 条件で変わるクラスは、\`clsx\` などで組み立てる

\`\`\`
<button className={clsx("btn", isActive && "btn-active", className)}>
\`\`\`

Tailwind では、クラス名を**文字のつなぎ合わせで作らない**ようにします。
\`\`\`
\`text-\${color}-600\`                           // 見つけてもらえず、色がつかない
{ red: "text-red-600", blue: "text-blue-600" }[color]   // よい
\`\`\`
使っているクラスを、書いてある文字から探す仕組みだからです。

キーボードで選んだときの枠(\`focus-visible\`)を消さない、文字と背景の差を十分にとる、も必ず見られます。

! \`md:\` は「md のときだけ」ではなく「md **以上**」です。lg の画面でも効きます。

? \`<div class="grid-cols-1 md:grid-cols-3 grid">\` は、スマホで何列?
= 1列です。md 以上の画面になると3列に変わります。

* CSS Modules は、クラス名のぶつかりを防ぐ
* Tailwind の \`md:\` は「その幅以上のとき」`);
lesson('f5-5b', `日付を選ぶカレンダーを一から作るのは、プロでも大変です。よくできた部品が無料で配られているので、上手に使うことも大切な力です。

ボタン、ダイアログ、カレンダーなど、よく使う部品をまとめたものが**UIライブラリ**です。見た目だけでなく、キーボード操作や読み上げにも配慮されたものが多くあります。

## 2つのタイプ
- **取り寄せて使う**(MUI など):パッケージとして入れる。中身は \`node_modules\` にあり、決められた方法で見た目を変える
- **コードをもらう**(shadcn/ui):コマンドを打つと、部品のコードが**自分のフォルダに**コピーされる

\`\`\`
npx shadcn@latest add button
→ components/ui/button.tsx ができる
\`\`\`

後者は自分のファイルなので、自由に書きかえられます。その代わり、書きかえた部分の面倒は、自分で見ます。

家具でいうと、前者は完成品、後者は設計図と材料つきの組み立て家具です。

## 学習中の付き合い方
先に、ボタンやカード、簡単な開閉メニューを一度自分で作ってみましょう。すると、ライブラリが裏でしてくれていること(フォーカスの移動、Escキーで閉じる など)がわかります。わかっていれば、困ったときに直せます。

ポートフォリオで使うのも問題ありません。「なぜ使ったか」「どこを自分で作ったか」を話せるようにしておきます。

## 使うかどうかの目安
- 自分で作ってみる:ボタン、カード、簡単な開閉
- 部品を借りる:ダイアログ、カレンダー、候補が出る入力欄、複雑な表

「見た目は簡単なのに、キーボードや読み上げまで考えると難しいもの」が、借りどきです。

## 取り寄せて使う例(MUI)
\`\`\`
import Button from "@mui/material/Button";

<Button variant="contained" onClick={save}>保存</Button>
\`\`\`

~ import Button from … :: 部品を取り込む
~ variant="contained" :: 用意された見た目から選ぶ(塗りつぶし)

どんな props があるかは、公式サイトの一覧で調べます。

## コードをもらう例(shadcn/ui)
\`\`\`
import { Button } from "@/components/ui/button";

<Button variant="outline">キャンセル</Button>
\`\`\`

~ @/components/… :: \`@/\` は、プロジェクトの決まった場所を指す短い書き方
~ variant="outline" :: 枠だけの見た目

中身が見たければ、\`components/ui/button.tsx\` を開けば全部書いてあります。Tailwind で見た目がついているので、前のレッスンの知識で直せます。

## 選ぶときに見ること
1. 最近も更新されているか
2. 説明書が読みやすいか
3. 使っている人が多いか(困ったときに、調べた答えが見つかる)
4. キーボードで操作できるか

## 自分で作ると見えること
ダイアログ1つにも、これだけの仕事があります。
- 開いたら、中にカーソルを移す
- 開いている間は、Tabが外へ出ない
- \`Esc\` で閉じる
- 閉じたら、元のボタンに戻る

HTMLの \`<dialog>\` を使うと、この多くをブラウザがしてくれます。

## やってみよう
1. \`<dialog>\` と \`showModal()\` で、確認の小窓を作る
2. shadcn/ui のサイトで Dialog を見て、自分のものとの違いを探す

## 実務ではここまで見る
仕事では、ライブラリの部品を**直接あちこちで使わず**、自分たちの部品で1枚包むことがよくあります。
\`\`\`
// components/ui/Button.tsx
import MuiButton from "@mui/material/Button";
export function Button(props) {
  return <MuiButton variant="contained" disableElevation {...props} />;
}
\`\`\`
見た目をそろえられ、別のライブラリに替えるときも、直す場所が少なくなります。

自分で作ると難しい部品は、任せるほうが安全です。
- ダイアログ(フォーカスを閉じこめる、Escapeで閉じる)
- 候補の出る入力欄
- 日付を選ぶカレンダー

ボタンや枠だけのために大きなものを入れるなら、重さも確かめます。決めた理由をREADMEに残すと、面接でも話せます。

! 1つのアプリに、いくつものUIライブラリを混ぜると、見た目がそろわず、重くもなります。

? 既製のダイアログの角の丸みを、思いどおりに変えたい。shadcn/ui ならどうする?
= 自分のフォルダにある、ダイアログのファイルを直接直します。

* shadcn/ui は、コードを自分のプロジェクトに取り込む
* 簡単なものは一度自分で作り、仕組みを知ってから使う`);

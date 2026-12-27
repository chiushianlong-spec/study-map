// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('f5-1a', `**React**は、画面を部品に分けて作るライブラリです。部品を**コンポーネント**と言います。レゴのように、小さな部品を組み合わせてページにします。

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

! 受け取った props は、部品の中で書きかえません。親から借りたものだと考えます。

? 上の \`<Price />\` は、画面に何と出る?
= 「りんごは300円(2個)」です。\`{ }\` の中が計算されて表示されます。

* 名前は大文字で始める
* class は className
* 渡された値は \`{ }\` で表示する`);
lesson('f5-1b', `**state**は、部品が覚えている値です。state が変わると、Reactが画面を作り直してくれます。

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

! \`tags.push(…)\` のあとに \`setTags(tags)\` としても、同じ配列なので画面は変わりません。

? \`setOn(true)\` のすぐ次の行で \`console.log(on)\` とすると、何が出る?
= 前の値(false)です。新しい値が見えるのは、次に表示されるときです。

* 変えるのは set の関数で
* 続けて変えるなら \`set(前 => 新しい値)\`
* 配列は \`[...元, 追加]\` で新しく作る`);
lesson('f5-1c', `一覧は、配列の \`map\` で**データ1つずつを、タグに変えて**表示します。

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

! 番号を key にした一覧で途中の項目を消すと、入力中の文字がとなりの欄にずれることがあります。

? データに id がないときは?
= 追加するときに \`crypto.randomUUID()\` などで id をつけて、データと一緒に持ちます。表示のたびに作るのではないところが大事です。

* 一覧は map で作る
* key は、重ならず変わらない id`);
lesson('f5-2a', `\`use\` で始まる、Reactの特別な関数を**フック**と言います。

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

! useEffect の中で state を変え、その state を見張ると、終わらない繰り返しになります。

? 検索の文字 \`word\` が変わるたびに、データを取り直すには?
= \`useEffect(() => { … }, [word]);\` と、見張りのリストに word を入れます。

* \`[]\` なら最初だけ
* 要素をさわるなら useRef の \`.current\`
* 結果は useMemo、関数は useCallback`);
lesson('f5-2b', `同じフックの組み合わせを何度も書くようになったら、自分の関数にまとめられます。これが**カスタムフック**です。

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

! 1回しか使わないものを、急いでフックにする必要はありません。同じ形が2、3回出てきてからで十分です。

? 上の \`useSwitch\` を1つの部品の中で2回呼ぶと?
= 別々のスイッチが2つできます。呼ぶたびに、新しい state が作られるからです。

* 名前は \`use\` で始める
* 共有するのは処理。値は別々`);
lesson('f5-3a', `普通の \`<a>\` で移動すると、ページ全体を読み込み直すので、state も消えてしまいます。**React Router**は、読み込み直さずに、URLに合わせて画面の一部を切り替える道具です。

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

! \`items.find(i => i.id === id)\` で見つからないときは、数値と文字列を \`===\` で比べていないかを確かめます。

? \`path="/shop/:area/:id"\` で、\`/shop/tokyo/7\` を開くと?
= \`useParams()\` は \`{ area: "tokyo", id: "7" }\` を返します。どちらも文字列です。

* 移動は \`<Link to="…">\`
* \`:名前\` の値は useParams で受け取る(文字列)`);
lesson('f5-3b', `## props のバケツリレー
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

! 何でも Context に入れると、どこで値が変わったのか追いにくくなり、関係のない部品まで作り直されます。

? となり合う「検索欄」と「結果一覧」で、検索の文字を共有したい。どこに置く?
= 2つを包んでいる共通の親の useState です。親から両方へ props で渡します。

* Context は props のバケツリレーをなくす
* まず useState、次に共通の親、最後に Context`);
lesson('f5-4a', `フォームは、入力欄が増えるほど大変になります。値の管理、チェック、エラーの表示…。そこで2つの道具を組み合わせます。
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

! \`<input register="title">\` ではなく、\`{...register("title")}\` です。スプレッドを忘れると、つながりません。

? 「8文字以上のパスワード」のルールは?
= \`z.string().min(8)\` です。メッセージをつけるなら \`min(8, "8文字以上です")\` と書きます。

* 登録は \`{...register("名前")}\`
* ルールは \`z.string().min(数)\` のように続けて書く`);
lesson('f5-4b', `\`useEffect\` と \`fetch\` でデータを取ると、毎回同じものを書くことになります。読み込み中の state、エラーの state、取り直し、一度取ったものの使い回し…。**TanStack Query**は、これをまとめて引き受けてくれます。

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

! fetch は404でもエラーにならないので、queryFn の中で \`res.ok\` を確かめて throw します。そうしないと \`error\` に入りません。

? 名札を \`["weather"]\` だけにして、city を東京から大阪に変えると?
= 名札が同じなので、東京のデータがそのまま出てしまいます。名札に city を入れます。

* queryKey は、データを見分ける名札
* 読み込み中・エラー・再取得・キャッシュを任せられる`);
lesson('f5-5a', `CSSは、普通に書くとページ全体に効きます。部品が増えると、別の人が作った \`.title\` と名前がぶつかります。これを防ぐ方法を2つ紹介します。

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

! \`md:\` は「md のときだけ」ではなく「md **以上**」です。lg の画面でも効きます。

? \`<div class="grid-cols-1 md:grid-cols-3 grid">\` は、スマホで何列?
= 1列です。md 以上の画面になると3列に変わります。

* CSS Modules は、クラス名のぶつかりを防ぐ
* Tailwind の \`md:\` は「その幅以上のとき」`);
lesson('f5-5b', `ボタン、ダイアログ、カレンダーなど、よく使う部品をまとめたものが**UIライブラリ**です。見た目だけでなく、キーボード操作や読み上げにも配慮されたものが多くあります。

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

! 1つのアプリに、いくつものUIライブラリを混ぜると、見た目がそろわず、重くもなります。

? 既製のダイアログの角の丸みを、思いどおりに変えたい。shadcn/ui ならどうする?
= 自分のフォルダにある、ダイアログのファイルを直接直します。

* shadcn/ui は、コードを自分のプロジェクトに取り込む
* 簡単なものは一度自分で作り、仕組みを知ってから使う`);

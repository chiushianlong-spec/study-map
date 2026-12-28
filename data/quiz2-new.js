// 実務の項目(あとから足した41項目)の確認テスト(q / w)と、実務テスト(p / pw / k)
// ---- f2-6 JavaScriptの深い理解 ----
q('f2-6a','`makeCounter()` が終わったあとも、返された関数が `count` を使えるのはなぜ?','function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}','関数は、生まれた場所の変数を持ち続けるから',[
 ['count がどこからでも見える変数だから','count は makeCounter の { } の中だけの変数です。外からは見えません。'],
 ['呼ぶたびに makeCounter がもう一度動くから','もう一度動くなら、毎回1に戻ってしまいます。実際は 1、2、3 と増えます。']],
 '返した関数が「どこで作られたか」を考えます。','これがクロージャです。関数は、作られた場所から見えていた変数を持ち続けます。');
w('f2-6a','何と表示される?','let n = 1;\nif (true) {\n  let n = 2;\n}\nconsole.log(n);',['1'],
 '`{ }` の中の `let n` は、外の n と同じものでしょうか。','中の n は、その { } の中だけの別の変数です。外の n は1のままです。');
p('f2-6a','検索欄の処理で、`last` に前回の言葉を覚えたいのに、いつも空です。原因は?','input.addEventListener("input", () => {\n  let last = "";\n  console.log("前回:", last);\n  last = input.value;\n});','last を処理の中で作っているので、毎回新しく作り直される',[
 ['let ではなく const にすべきだった','const にすると、入れ直す行でエラーになります。問題は作る場所です。'],
 ['input.value は、イベントの中では読めない','読めます。覚えておく場所が問題です。']],
 '`let last` が何回動くかを数えてみましょう。','覚えておきたいものは、処理の外側で作ります。`let last = "";` を addEventListener の前に出せば、クロージャで覚え続けます。');
k('f2-6a','`makeStock(初めの数)` を作りましょう。`take(n)` は、足りれば減らして `true`、足りなければ減らさず `false` を返します。`left()` は残りを返します。残りの数は、外から直接変えられないようにします。','function makeStock(count) {\n  return {\n    take(n) {\n      // ここを書く\n    },\n    left() {\n      // ここを書く\n    },\n  };\n}',[
 ['10個から3個取ると、残りは7','(()=>{const s=makeStock(10);const r=s.take(3);return [r,s.left()]})()','[true,7]'],
 ['足りないときは false で、減らない','(()=>{const s=makeStock(2);const r=s.take(3);return [r,s.left()]})()','[false,2]'],
 ['ちょうどの数は取れる','(()=>{const s=makeStock(2);return [s.take(2),s.left()]})()','[true,0]'],
 ['2つ作っても、混ざらない','(()=>{const a=makeStock(5),b=makeStock(5);a.take(1);return [a.left(),b.left()]})()','[4,5]'],
 ['外から count を変えても効かない','(()=>{const s=makeStock(5);s.count=100;return s.left()})()','5']],
 '引数の `count` も、この関数の中だけの変数です。`take` の中で `if (n > count) return false;` から始めてみましょう。',
 'function makeStock(count) {\n  return {\n    take(n) {\n      if (n > count) return false;\n      count -= n;\n      return true;\n    },\n    left() {\n      return count;\n    },\n  };\n}','count は返したオブジェクトに入れていないので、`take` を通してしか変えられません。「守りたい値を隠す」のがクロージャの実務での使い方です。');

w('f2-6b','何と表示される?','const a = { n: 1 };\nconst b = a;\nb.n = 5;\nconsole.log(a.n);',['5'],'b に入ったのは、中身の写しですか。それとも置き場所の札ですか。','a と b は同じ実物を指しています。b から変えると、a から見ても変わっています。');
q('f2-6b','`const copy = { ...order };` で、新しくなるのは?','const order = { id: 1, customer: { name: "はる" } };','1段目だけ。中の customer は同じ実物のまま',[
 ['中の中まで、全部','それは structuredClone の動きです。... は1段目だけを写します。'],
 ['何も新しくならない','外側の入れ物は新しくなります。copy.id を変えても order.id は変わりません。']],
 '`...` は「浅いコピー」と呼ばれます。','中まで変えるなら、`customer: { ...order.customer, name: "なつ" }` のように、変える所までの各段を作り直します。');
p('f2-6b','並べ替えのボタンを押すと、別の場所の「登録順」の一覧まで順番が変わりました。原因の行は?','function byPrice(items) {\n  return items.sort((a, b) => a.price - b.price);\n}','sort が、渡された元の配列そのものを並べ替えている',[
 ['a.price - b.price の向きが逆','向きは「安い順」として正しいです。別の一覧まで変わる理由になりません。'],
 ['return が要らない','返さないと使えません。問題は、元を変えていることです。']],
 '`map` や `filter` と違い、sort は新しい配列を作るでしょうか。','`items.toSorted(…)` か `[...items].sort(…)` にします。引数で受け取った配列は変えない、を作法にすると、この種の不具合はなくなります。');
k('f2-6b','`rename(users, id, name)` を作りましょう。その番号の人の `name` を変えた**新しい配列**を返します。元の配列も、中の人も変えてはいけません。','function rename(users, id, name) {\n  const user = users.find(u => u.id === id);\n  user.name = name;\n  return users;\n}',[
 ['名前が変わる','rename([{id:1,name:"A"},{id:2,name:"B"}],2,"C")','[{id:1,name:"A"},{id:2,name:"C"}]'],
 ['元のデータは変わらない','(()=>{const u=[{id:1,name:"A"}];rename(u,1,"Z");return u})()','[{id:1,name:"A"}]'],
 ['返すのは新しい配列','(()=>{const u=[{id:1,name:"A"}];return rename(u,1,"Z")===u})()','false'],
 ['変えない人は、同じ実物のまま','(()=>{const u=[{id:1,name:"A"},{id:2,name:"B"}];return rename(u,1,"Z")[1]===u[1]})()','true'],
 ['番号がなければ、同じ中身を返す','rename([{id:1,name:"A"}],9,"Z")','[{id:1,name:"A"}]']],
 '`map` で1人ずつ見て、番号が合う人だけ `{ ...u, name }` を返し、違う人は `u` をそのまま返します。',
 'function rename(users, id, name) {\n  return users.map(u => (u.id === id ? { ...u, name } : u));\n}','Reactのstateの更新と同じ形です。変えない人を同じ実物のままにしておくと、「変わった所だけ描き直す」が働きます。');

w('f2-6c','何と表示される?','const size = 0;\nconsole.log(size ?? 20);',['0'],'`??` は、左がどんな値のときだけ右を使うのでしたか。','`??` が右を使うのは、左が null か undefined のときだけです。0は正しい値として残ります。');
w('f2-6c','何と表示される?','console.log(Number(""));',['0'],'意外な結果になるので、落とし穴として覚えておく所です。','空の文字は0になります。未入力と0を分けたいなら、先に空かどうかを調べます。');
p('f2-6c','「0円」の商品だけ、値段の欄が空になります。原因の行は?','function priceText(price) {\n  if (!price) return "";\n  return `${price}円`;\n}','!price は、0のときも true になる',[
 ['`${price}円` が0のとき空になる','文字にすれば「0円」になります。そこまで進んでいません。'],
 ['引数の price が文字だから','文字の "0" なら true 扱いなので、「0円」と出ます。']],
 'false の仲間は6つ。0は入っていましたか。','「値がないとき」だけにしたいので、`if (price == null) return "";` とします。何を調べたいのかを、はっきり書くのが大切です。');
k('f2-6c','検索の条件 `size` を整える `toSize(text)` を作りましょう。1〜100の整数ならその数、それ以外(空、文字、範囲の外、小数)は `20` を返します。','function toSize(text) {\n  return Number(text) || 20;\n}',[
 ['"50" は 50','toSize("50")','50'],['空は 20','toSize("")','20'],['null は 20','toSize(null)','20'],['文字は 20','toSize("abc")','20'],
 ['0 は 20','toSize("0")','20'],['101 は 20','toSize("101")','20'],['マイナスは 20','toSize("-5")','20'],['小数は 20','toSize("2.5")','20'],['100 はそのまま','toSize("100")','100']],
 '数にしてから、`Number.isInteger(n)` と範囲の2つを確かめます。','function toSize(text) {\n  const n = Number(text);\n  return Number.isInteger(n) && n >= 1 && n <= 100 ? n : 20;\n}','`Number("")` も `Number(null)` も0ですが、「1以上」の条件で外れます。URLから来る値は、必ずこのように調べます。');

q('f2-6d','`button.addEventListener("click", cart.save)` で、save の中の this が cart にならないのはなぜ?',null,'関数だけを渡したので、cart とのつながりが切れたから',[
 ['cart が const だから','const かどうかは関係ありません。'],['addEventListener は、メソッドを受け取れないから','受け取れます。ただ、呼ばれるときの this が変わります。']],
 'this は「呼ぶときに、.の左にあるもの」で決まります。','`() => cart.save()` と包めば、呼ぶときに左が cart になります。');
q('f2-6d','クラスの `#items` の `#` の意味は?','class Cart {\n  #items = [];\n}','クラスの外からは見えない、という印',[
 ['HTMLの id を指している','CSSの # とは関係ありません。'],['変更できない、という印','中のメソッドからは変えられます。外から触れない、という意味です。']],
 '「外から勝手に変えられたくない」ときに使います。','変え方をメソッドだけにしぼれるので、「どこで変わったのか」を追いやすくなります。');
p('f2-6d','1秒後に保存する処理で「Cannot read properties of undefined」と出ます。直し方は?','class Editor {\n  text = "";\n  save() { localStorage.setItem("memo", this.text); }\n  later() { setTimeout(this.save, 1000); }\n}','setTimeout(() => this.save(), 1000) にする',[
 ['setTimeout(this.save(), 1000) にする','( ) をつけると、その場ですぐ動きます。1秒待ってくれません。'],['text を const にする','クラスの項目に const は書けません。原因は this です。']],
 '渡しているのは関数だけです。呼ばれるとき、.の左に何がありますか。','アロー関数は外側の this をそのまま使うので、`this.save()` の this は Editor のままです。');
k('f2-6d','HTTPの失敗を表す `HttpError` を作りましょう。`new HttpError(404, "ありません")` で、`status`・`message`・`name`("HttpError")を持ち、`Error` の仲間になるようにします。`canRetry` は、429 か 500以上なら `true` になります。','class HttpError {\n  constructor(status, message) {\n    // ここを書く\n  }\n}',[
 ['status と message','(()=>{const e=new HttpError(404,"ありません");return [e.status,e.message]})()','[404,"ありません"]'],
 ['name は HttpError','new HttpError(404,"x").name','"HttpError"'],['Error の仲間である','new HttpError(404,"x") instanceof Error','true'],
 ['404 は canRetry が false','new HttpError(404,"x").canRetry','false'],['503 は canRetry が true','new HttpError(503,"x").canRetry','true'],['429 も true','new HttpError(429,"x").canRetry','true']],
 '`class HttpError extends Error` とし、最初に `super(message)` を呼びます。canRetry は `get canRetry() { … }` と書けます。',
 'class HttpError extends Error {\n  constructor(status, message) {\n    super(message);\n    this.name = "HttpError";\n    this.status = status;\n  }\n  get canRetry() {\n    return this.status === 429 || this.status >= 500;\n  }\n}','extends を使う場面として、実務で一番よく出会うのがエラーです。文の内容ではなく、種類と番号で見分けられるようになります。');

w('f2-6e','表示される順に、数字を続けて答えると?','console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");',['1432','1 4 3 2','1,4,3,2'],'今の仕事 → Promiseの続き → setTimeout の順です。','まず 1 と 4。次に急ぎの列の 3。最後に普通の列の 2 です。');
q('f2-6e','重い計算の前に「計算中…」と書いたのに、画面に出ません。なぜ?','status.textContent = "計算中…";\nheavy();\nstatus.textContent = "完了";','計算が終わるまで、画面を描き直せないから',[
 ['textContent が遅いから','文字を変えること自体は一瞬です。'],['heavy に await がないから','await をつけても、計算そのものが同じ場所で動くなら、間は画面が止まったままです。']],
 'JavaScriptは、一度に1つのことしかできません。','量を減らす、小さく分けて間を空ける、Workerで計算する、のどれかで解決します。');
p('f2-6e','「async をつければ、画面が固まらなくなる」という意見。正しい?','async function heavy() {\n  let s = 0;\n  for (let i = 0; i < 3e9; i++) s += i;\n  return s;\n}','正しくない。中の計算は、同じ場所で続けて動く',[
 ['正しい。async は別の場所で動く','別の場所では動きません。待ち時間を譲れるだけです。'],['await をつけて呼べば正しい','await は「終わるのを待つ」だけで、計算の場所は変わりません。']],
 'async が役立つのは、通信のような「待つだけ」の仕事です。','計算が重いときは、Workerに移すか、少しずつに分けます。通信待ちと計算は、分けて考えます。');
pw('f2-6e','表示される順に、英字を続けて答えると?','async function f() {\n  console.log("A");\n  await null;\n  console.log("B");\n}\nf();\nconsole.log("C");',['ACB','A C B','A,C,B'],'await の「後ろ」は、急ぎの列に回ります。','f() は await まですぐ動くので A。後ろは後回しになり、先に C。今の仕事が終わってから B です。');

// ---- f2-7 データの加工 ----
w('f2-7a','何と表示される?','const s = new Set(["a", "b", "a"]);\nconsole.log(s.size);',['2'],'Set は、同じものを2つ持ちません。','"a" は1つにまとまるので、2つです。配列に戻すなら `[...s]` です。');
q('f2-7a','1000件の投稿に、1000人の会員から名前をつけます。速いのは?',null,'先に id → 会員 の Map を作り、get で引く',[
 ['投稿ごとに users.find で探す','毎回先頭から探すので、最大100万回比べることになります。'],['投稿ごとに users.filter で探す','見つかっても最後まで見るので、find よりさらに遅くなります。']],
 '繰り返しの中で、また全部を見ていないでしょうか。','Map なら作るのに1000回、引くのに1000回で済みます。');
p('f2-7a','重なりを消したつもりが、消えません。なぜ?','const list = [{ id: 1 }, { id: 1 }];\nconst uniq = [...new Set(list)];\nconsole.log(uniq.length); // 2','中身が同じでも、別の実物なので違うものと見なされる',[
 ['Set は数字しか入れられない','文字もオブジェクトも入れられます。'],['... で戻すと、重なりも戻る','戻りません。初めから消えていないだけです。']],
 '`{ id: 1 } === { id: 1 }` は true でしたか。','id で重なりを消すなら、`[...new Map(list.map(x => [x.id, x])).values()]` と、id をキーにします。');
k('f2-7a','売上の一覧から、店ごとの件数と合計を出す `summary(sales)` を作りましょう。返すのは `{ 東: { count: 2, total: 400 } }` の形です。','function summary(sales) {\n  const result = {};\n  for (const s of sales) {\n    // ここを書く\n  }\n  return result;\n}',[
 ['店ごとに、件数と合計が出る','summary([{shop:"東",yen:300},{shop:"西",yen:200},{shop:"東",yen:100}])','({"東":{count:2,total:400},"西":{count:1,total:200}})'],
 ['0件なら空','summary([])','({})'],['0円も1件と数える','summary([{shop:"東",yen:0}])','({"東":{count:1,total:0}})'],
 ['元のデータは変えない','(()=>{const s=[{shop:"東",yen:1}];summary(s);return s})()','[{shop:"東",yen:1}]']],
 'まだその店がなければ `{ count: 0, total: 0 }` を入れておきます。`result[s.shop] ??= { count: 0, total: 0 };` と書けます。',
 'function summary(sales) {\n  const result = {};\n  for (const s of sales) {\n    const r = (result[s.shop] ??= { count: 0, total: 0 });\n    r.count += 1;\n    r.total += s.yen;\n  }\n  return result;\n}','「なければ初めの形を入れる → 足す」は、集計のいつもの形です。件数と合計があれば、平均も出せます。');
k('f2-7a','投稿に、書いた人の名前をつける `withAuthor(posts, users)` を作りましょう。`author` を足した新しい配列を返します。会員が見つからないときは `"退会した人"` にします。繰り返しの中で `find` を使わずに書きます。','function withAuthor(posts, users) {\n  // ここを書く\n}',[
 ['名前がつく','withAuthor([{id:1,userId:9}],[{id:5,name:"はる"},{id:9,name:"なつ"}])','[{id:1,userId:9,author:"なつ"}]'],
 ['いない人は「退会した人」','withAuthor([{id:1,userId:7}],[{id:5,name:"はる"}])','[{id:1,userId:7,author:"退会した人"}]'],
 ['2万件ずつでも、すぐ終わる','(()=>{const u=Array.from({length:20000},(_,i)=>({id:i,name:"n"+i}));const p=u.map(x=>({id:x.id,userId:19999-x.id}));const t=Date.now();const r=withAuthor(p,u);return [r[0].author,Date.now()-t<150]})()','["n19999",true]'],
 ['元の投稿は変えない','(()=>{const p=[{id:1,userId:5}];withAuthor(p,[{id:5,name:"はる"}]);return p})()','[{id:1,userId:5}]']],
 '`const byId = new Map(users.map(u => [u.id, u]));` を先に作り、`byId.get(…)?.name ?? "退会した人"` とします。',
 'function withAuthor(posts, users) {\n  const byId = new Map(users.map(u => [u.id, u]));\n  return posts.map(p => ({ ...p, author: byId.get(p.userId)?.name ?? "退会した人" }));\n}','APIを2つ呼んで組み合わせる画面では、毎回この形になります。いない場合の表示まで決めておくのが実務です。');

w('f2-7b','何と表示される?','console.log([10, 9, 1].toSorted().join(","));',['1,10,9'],'比べ方を渡さないと、数も「文字」として比べます。','文字としては "10" が "9" より先です。数なら `(a, b) => a - b` を渡します。');
q('f2-7b','「1,200円」の形は、いつ作る?',null,'計算や並べ替えが終わって、表示する直前',[
 ['APIから受け取ったらすぐ','文字になると、足し算も並べ替えも正しくできません。'],['DBに保存する前','見せ方が変わるたびに、データを直すことになります。']],
 '「1,200円」と「900円」を足せるでしょうか。','データは数のまま持ち、見せ方は画面の仕事にします。');
p('f2-7b','並び順が、ブラウザによって変わります。直すべき所は?','items.sort((a, b) => a.price > b.price)','true / false ではなく、a.price - b.price のように数を返す',[
 ['sort を2回呼ぶ','呼ぶ回数の問題ではありません。'],['price を文字にしてから比べる','文字で比べると、10が9より先になってしまいます。']],
 '比べる関数が返すものの決まりは、「マイナス・0・プラス」でした。','true は1、false は0として扱われ、「b が先」を伝えるマイナスが返りません。そのため正しく並ばないことがあります。');
k('f2-7b','やることの一覧を並べる `sortTodos(todos)` を作りましょう。順番は、(1) 終わっていないものが先 (2) 締め切りの早い順。`due` が `null` のものは後ろ (3) 同じなら `title` の順。元の配列は変えません。','function sortTodos(todos) {\n  return todos.toSorted((a, b) => {\n    // ここを書く\n    return 0;\n  });\n}',[
 ['終わっていないものが先','sortTodos([{title:"a",done:true,due:"2026-01-01"},{title:"b",done:false,due:"2026-02-01"}]).map(t=>t.title).join("")','"ba"'],
 ['締め切りの早い順','sortTodos([{title:"a",done:false,due:"2026-03-01"},{title:"b",done:false,due:"2026-02-01"}]).map(t=>t.title).join("")','"ba"'],
 ['締め切りなしは後ろ','sortTodos([{title:"a",done:false,due:null},{title:"b",done:false,due:"2026-02-01"}]).map(t=>t.title).join("")','"ba"'],
 ['同じ日なら題名の順','sortTodos([{title:"b",done:false,due:"2026-02-01"},{title:"a",done:false,due:"2026-02-01"}]).map(t=>t.title).join("")','"ab"'],
 ['締め切りなしどうしも題名の順','sortTodos([{title:"b",done:false,due:null},{title:"a",done:false,due:null}]).map(t=>t.title).join("")','"ab"'],
 ['元の配列は変えない','(()=>{const t=[{title:"b",done:true,due:null},{title:"a",done:false,due:null}];sortTodos(t);return t[0].title})()','"b"']],
 '条件を `||` でつなぎます。`(a.done - b.done) || …` は、同じ(0)なら右へ進みます。空の日付は `(a.due === null) - (b.due === null)` で後ろに回せます。',
 'function sortTodos(todos) {\n  return todos.toSorted((a, b) =>\n    a.done - b.done ||\n    (a.due === null) - (b.due === null) ||\n    (a.due ?? "").localeCompare(b.due ?? "") ||\n    a.title.localeCompare(b.title));\n}','「同じだったら次の基準」を || でつなぐ形です。空の値をどこに置くかは、仕様に書かれていないことが多いので、確かめるべき点です。');

w('f2-7c','何と表示される?','console.log("7".padStart(2, "0"));',['07'],'2文字になるまで、前に0を足します。','日付や番号をそろえるときによく使います。');
q('f2-7c','郵便番号の形を調べます。`^` と `$` がないと、どうなる?','/^\\d{3}-\\d{4}$/','「x150-0001y」のように、前後に余分なものがあっても通る',[
 ['何も通らなくなる','条件がゆるくなるので、通るものは増えます。'],['数字以外も \\d に当てはまる','\\d の意味は変わりません。数字1文字です。']],
 '`^` は始まり、`$` は終わりの印です。','「全体がこの形」と調べるには、両方で囲みます。入力チェックでの付け忘れは、よくあるまちがいです。');
p('f2-7c','検索欄に `(` を入れると、画面が止まります。よい直し方は?','const re = new RegExp(input.value);\nitems.filter(i => re.test(i.name));','含むかを調べるだけなので、includes を使う',[
 ['try...catch で囲んで、だまって無視する','止まらなくはなりますが、( を含む商品を探せないままです。'],['input に ( を打てないようにする','使う人が探したい言葉を制限してしまいます。']],
 '正規表現では、( は特別な意味を持つ記号です。','使う人の入力を正規表現として扱うと、記号で壊れたり、とても遅くなったりします。普通の命令で足りるなら、そちらを選びます。');
k('f2-7c','検索欄の文字を、言葉の一覧に分ける `toWords(text)` を作りましょう。全角の英数字は半角に、大文字は小文字にします。空白(全角も)で分け、空の言葉と重なりは除きます。','function toWords(text) {\n  return text.split(" ");\n}',[
 ['空白で分ける','toWords("海 カフェ")','["海","カフェ"]'],['続いた空白と、前後の空白','toWords("  海   カフェ ")','["海","カフェ"]'],
 ['全角の空白','toWords("海　カフェ")','["海","カフェ"]'],['全角の英数字と大文字','toWords("ＡＢＣ Js")','["abc","js"]'],['重なりを除く','toWords("js JS css")','["js","css"]'],['空なら、空の配列','toWords("   ")','[]']],
 '`text.normalize("NFKC").toLowerCase()` でそろえ、`.split(/\\s+/)` で分け、`.filter(Boolean)` で空を除きます。重なりは Set です。',
 'function toWords(text) {\n  const words = text.normalize("NFKC").toLowerCase().split(/\\s+/).filter(Boolean);\n  return [...new Set(words)];\n}','「調べる側」と「調べられる側」の両方を同じ方法でそろえるのが、探しやすい検索のコツです。');
k('f2-7c','`fill("こんにちは、{name}さん", { name: "はる" })` のように、`{ }` の部分を置きかえる `fill(template, data)` を作りましょう。データにないものは、そのまま残します。','function fill(template, data) {\n  // ここを書く\n  return template;\n}',[
 ['1つ置きかえる','fill("こんにちは、{name}さん",{name:"はる"})','"こんにちは、はるさん"'],['2つ以上','fill("{a}と{b}と{a}",{a:"1",b:"2"})','"1と2と1"'],
 ['ないものは残す','fill("{x}です",{})','"{x}です"'],['0も入る','fill("残り{n}個",{n:0})','"残り0個"'],['空の文字も入る','fill("[{n}]",{n:""})','"[]"']],
 '`template.replace(/\\{(\\w+)\\}/g, (all, key) => …)` の形です。`||` ではなく `??` を使わないと、0が消えます。',
 'function fill(template, data) {\n  return template.replace(/\\{(\\w+)\\}/g, (all, key) => String(data[key] ?? all));\n}','replace に関数を渡すと、見つけたもの1つずつを計算して置きかえられます。画面のHTMLに使うときは、別にエスケープが必要です。');

q('f2-7d','`new Date().toISOString().slice(0, 10)` を「今日の日付」に使うと、日本の朝8時には?',null,'昨日の日付になる',[
 ['明日の日付になる','日本は世界標準時より進んでいるので、UTCでは「前」の時刻になります。'],['正しい日付になる','9時より前は、UTCではまだ前の日です。']],
 'toISOString は世界標準時(UTC)です。日本は9時間進んでいます。','8時から9時間引くと、前の日の23時です。手元の日付は、getFullYear・getMonth・getDate から作ります。');
w('f2-7d','何と表示される?','const d = new Date(2026, 0, 15);\nconsole.log(d.getMonth() + 1);',['1'],'月は0から数えます。0は何月でしょう。','月は0から始まるので、0が1月です。表示するときは1を足します。');
p('f2-7d','会員の誕生日を保存します。よい持ち方は?',null,'"1998-04-03" という日付の文字(DBなら DATE 型)',[
 ['new Date("1998-04-03") を時刻として','時差のある場所で見ると、4月2日と出ることがあります。'],['年齢の数字','来年には古くなります。計算できるものは、元の日付を持ちます。']],
 '誕生日に、時刻や時差は関係あるでしょうか。','「瞬間」ではなく「カレンダーの日付」なので、文字や DATE 型で持ちます。注文した瞬間のような時刻とは、分けて考えます。');
k('f2-7d','締め切りの日付 `due` と今日の日付 `today`(どちらも `"2026-05-01"` の形)から、表示の文を返す `dueText(due, today)` を作りましょう。過ぎていれば `"2日遅れ"`、今日なら `"今日まで"`、先なら `"あと3日"` です。','function dueText(due, today) {\n  // ここを書く\n}',[
 ['先の日','dueText("2026-05-04","2026-05-01")','"あと3日"'],['今日','dueText("2026-05-01","2026-05-01")','"今日まで"'],['過ぎた日','dueText("2026-04-29","2026-05-01")','"2日遅れ"'],
 ['月をまたぐ','dueText("2026-03-02","2026-02-27")','"あと3日"'],['年をまたぐ','dueText("2027-01-01","2026-12-31")','"あと1日"']],
 '`Date.parse(due)` は、日付だけの形ならUTCの0時のミリ秒になります。差を 86400000 で割ると日数です。',
 'function dueText(due, today) {\n  const days = Math.round((Date.parse(due) - Date.parse(today)) / 86400000);\n  if (days === 0) return "今日まで";\n  return days > 0 ? `あと${days}日` : `${-days}日遅れ`;\n}','`today` を引数で受け取っているので、いつ動かしても同じ結果になり、テストできます。中で `new Date()` を呼ぶと、明日には失敗するテストになります。');

w('f2-7e','true と false、どちらが表示される?','console.log(0.1 + 0.2 === 0.3);',['false'],'小数は、2進数ではぴったり表せないことがあります。','結果は 0.30000000000000004 です。お金は、一番小さい単位の整数で計算します。');
q('f2-7e','税の端数を「1個ずつ切り捨て」と「合計してから切り捨て」。どちらにする?',null,'結果が変わるので、仕様として確かめる',[
 ['計算が簡単なほうにする','金額が変わるので、書きやすさでは決められません。'],['どちらでも同じになる','198円×3個、税8%なら、639円と641円で違います。']],
 '請求の金額が変わることを、1人で決めてよいでしょうか。','お金の丸め方は、会社や取引の決まりがあります。確かめて、テストに書き残します。');
p('f2-7e','画面で計算した合計金額を、注文のAPIに送っています。サーバーはどうする?','{ "items": [{ "id": 3, "count": 2 }], "total": 2400 }','total は信じず、DBの単価から計算し直す',[
 ['total をそのまま請求する','使う人が書きかえて、1円で注文できてしまいます。'],['total が0より大きいかだけ調べる','1円でも通ってしまいます。']],
 'ブラウザから届く値は、だれでも変えられます。','サーバーが自分の持つ単価と個数で計算します。画面の合計とずれていたら、「値段が変わりました」と知らせるのも親切です。');
k('f2-7e','カートの合計を出す `cartTotal(items, coupon)` を作りましょう。`price` × `count` を足し、クーポン(`{ percent: 10 }`、なければ `null`)で割り引き、最後に1円未満を**切り捨て**ます。','function cartTotal(items, coupon) {\n  // ここを書く\n}',[
 ['クーポンなし','cartTotal([{price:200,count:2},{price:150,count:1}],null)','550'],['10%引き','cartTotal([{price:1000,count:1}],{percent:10})','900'],
 ['端数は切り捨て','cartTotal([{price:333,count:1}],{percent:10})','299'],['空のカートは0','cartTotal([],{percent:10})','0'],['100%引きは0','cartTotal([{price:500,count:2}],{percent:100})','0'],['割り切れる額が減らない','cartTotal([{price:4350,count:1}],{percent:42})','2523']],
 '小数の `0.9` をかけず、`total * (100 - percent) / 100` と、整数のまま計算してから最後に割ります。',
 'function cartTotal(items, coupon) {\n  const total = items.reduce((sum, i) => sum + i.price * i.count, 0);\n  const percent = coupon?.percent ?? 0;\n  return Math.floor(total * (100 - percent) / 100);\n}','掛け算を先に、割り算を最後に1回だけ。割合を整数で持つと、小数の誤差が入りません。');
k('f2-7e','金額を人数で分ける `split(total, n)` を作りましょう。割り切れないときは、前の人から1円ずつ多くします。`split(1000, 3)` は `[334, 333, 333]` です。','function split(total, n) {\n  // ここを書く\n}',[
 ['1000円を3人','split(1000,3)','[334,333,333]'],['割り切れる','split(900,3)','[300,300,300]'],['2円余る','split(11,3)','[4,4,3]'],['足し戻すと元の金額','split(9999,7).reduce((a,b)=>a+b,0)','9999'],['1人なら全部','split(500,1)','[500]']],
 '1人分は `Math.floor(total / n)`、余りは `total % n` です。余りの人数だけ1円足します。',
 'function split(total, n) {\n  const base = Math.floor(total / n);\n  const rest = total % n;\n  return Array.from({ length: n }, (_, i) => base + (i < rest ? 1 : 0));\n}','「足し戻すと元の金額」は、お金の計算でいつも書きたいテストです。1円でも消えたり増えたりしないことを確かめます。');

// ---- f2-8 通信と操作 ----
q('f2-8a','3つの通信のうち、1つが失敗しても、残りは見せたい。使うのは?',null,'Promise.allSettled',[
 ['Promise.all','1つでも失敗すると、全体が失敗になります。'],['Promise.race','一番早く終わった1つの結果だけになります。']],
 '「全部の決着がつくまで待つ」という意味の名前です。','結果は、それぞれ status が fulfilled(成功)か rejected(失敗)で返ります。');
q('f2-8a','この書き方の問題は?','items.forEach(async (item) => {\n  await save(item);\n});\nshowDone();','保存が終わる前に、showDone が動く',[
 ['forEach の中で async は使えない','使えますが、待ってくれません。'],['1件しか保存されない','全部始まります。終わるのを待たないのが問題です。']],
 'forEach は、返ってきた Promise をどう扱うでしょう。','forEach は返り値を無視します。順番なら for...of、同時なら `await Promise.all(items.map(save))` です。');
p('f2-8a','500件の商品の画像を、`Promise.all(ids.map(getImage))` で取っています。心配なのは?',null,'500個の通信が一斉に飛び、断られたり、遅くなったりする',[
 ['Promise.all は100件までしか使えない','件数の上限はありません。'],['順番がばらばらになる','終わる順はばらばらでも、結果は渡した順に並びます。']],
 '相手のサーバーの気持ちで考えます。','5件ずつなど、同時の数をしぼります。その前に、まとめて取れるAPIや、見えている分だけ取る方法を探します。');
k('f2-8a','マイページのデータを集める `loadPage(getUser, getNews)` を作りましょう。2つを**同時に**頼みます。会員(user)が失敗したら、そのエラーを投げます。お知らせ(news)が失敗したら、空の配列にします。返すのは `{ user, news }` です。','async function loadPage(getUser, getNews) {\n  const user = await getUser();\n  const news = await getNews();\n  return { user, news };\n}',[
 ['両方成功','await loadPage(async()=>"はる",async()=>["休業"])','({user:"はる",news:["休業"]})'],['お知らせの失敗は、空の配列','await loadPage(async()=>"はる",async()=>{throw new Error("x")})','({user:"はる",news:[]})'],
 ['会員の失敗は、投げる','await err(()=>loadPage(async()=>{throw new Error("会員なし")},async()=>[]))','"会員なし"'],['同時に頼んでいる','await (async()=>{const t=Date.now();await loadPage(async()=>{await sleep(80);return 1},async()=>{await sleep(80);return []});return Date.now()-t<140})()','true']],
 '`const [u, n] = await Promise.allSettled([getUser(), getNews()]);` から始め、`u.status` と `n.status` を調べます。',
 'async function loadPage(getUser, getNews) {\n  const [u, n] = await Promise.allSettled([getUser(), getNews()]);\n  if (u.status === "rejected") throw u.reason;\n  return { user: u.value, news: n.status === "fulfilled" ? n.value : [] };\n}','「必須のもの」と「なくても見せられるもの」を分ける、実務の画面の基本形です。');
k('f2-8a','同時に動く数を `size` 個までにして、全部に `fn` をする `inBatches(items, size, fn)` を作りましょう。結果は、渡した順の配列で返します。','async function inBatches(items, size, fn) {\n  // ここを書く\n}',[
 ['結果が順番どおり','await inBatches([1,2,3,4,5],2,async n=>{await sleep(12-n*2);return n*10})','[10,20,30,40,50]'],['空なら空','await inBatches([],2,async n=>n)','[]'],
 ['同時に動くのは2つまで','await (async()=>{let now=0,max=0;await inBatches([1,2,3,4,5],2,async()=>{now++;max=Math.max(max,now);await sleep(10);now--});return max})()','2']],
 '`for (let i = 0; i < items.length; i += size)` で区切り、`items.slice(i, i + size)` を Promise.all で待ちます。',
 'async function inBatches(items, size, fn) {\n  const out = [];\n  for (let i = 0; i < items.length; i += size) {\n    out.push(...await Promise.all(items.slice(i, i + size).map(x => fn(x))));\n  }\n  return out;\n}','相手にやさしい通信の、一番簡単な形です。もっと本格的にするなら、1つ終わるたびに次を始めるライブラリ(p-limit など)があります。');

q('f2-8b','検索で、たまに1つ前の言葉の結果が表示されます。原因は?',null,'先に送った通信の返事が、後から届いた',[
 ['検索の言葉が保存されていない','それなら、いつも起きるはずです。「たまに」が手がかりです。'],['fetch が2回呼べない','何回でも呼べます。']],
 '返事が届く順は、送った順と同じとは限りません。','競合と呼ばれる不具合です。番号札か AbortController で、古い返事を捨てます。');
q('f2-8b','時間切れになったとき、自動でやり直してよいのは?',null,'商品の一覧を取る GET',[
 ['注文を作る POST','前の注文が成功していたら、2件になります。'],['支払いをする POST','二重に請求してしまうかもしれません。']],
 '「2回しても困らないか」で考えます。','読むだけなら、何回しても大丈夫です。作る・払うものは、冪等キーなどの備えがあるときだけにします。');
p('f2-8b','`ac.abort()` で前の検索を止めたら、「検索に失敗しました」と画面に出ました。直し方は?','try {\n  render(await search(word, ac.signal));\n} catch (e) {\n  showError("検索に失敗しました");\n}','e.name が "AbortError" のときは、何も表示しない',[
 ['catch を消す','本当の失敗まで、伝わらなくなります。'],['abort するのをやめる','古い結果が残る、元の不具合に戻ります。']],
 '自分でわざと止めたことは、使う人にとって失敗でしょうか。','`if (e.name === "AbortError") return;` を先に置きます。わざと止めた場合と、本当の失敗を分けます。');
k('f2-8b','最後に呼んだ検索の結果だけを渡す `latestOnly(fetcher, onResult)` を作りましょう。返す関数に言葉を渡すと、`fetcher(言葉)` を待ち、**それが一番新しい呼び出しのときだけ** `onResult(結果)` を呼びます。','function latestOnly(fetcher, onResult) {\n  return async (word) => {\n    const result = await fetcher(word);\n    onResult(result);\n  };\n}',[
 ['1回なら、そのまま渡す','await (async()=>{const r=[];await latestOnly(async w=>w,x=>r.push(x))("海");return r})()','["海"]'],
 ['遅れて届いた古い結果は捨てる','await (async()=>{const r=[];const s=latestOnly(async w=>{await sleep(w==="古"?40:5);return w},x=>r.push(x));await Promise.all([s("古"),s("新")]);return r})()','["新"]'],
 ['順番どおりなら、両方渡す','await (async()=>{const r=[];const s=latestOnly(async w=>w,x=>r.push(x));await s("1");await s("2");return r})()','["1","2"]'],
 ['2つ作っても、混ざらない','await (async()=>{const r=[];const a=latestOnly(async w=>{await sleep(10);return w},x=>r.push(x)),b=latestOnly(async w=>w,x=>r.push(x));await Promise.all([a("A"),b("B")]);return r.sort()})()','["A","B"]']],
 '返す関数の**外**に `let latest = 0;` を置きます。呼ばれたら `const my = ++latest;`、待ったあとに `my === latest` を確かめます。',
 'function latestOnly(fetcher, onResult) {\n  let latest = 0;\n  return async (word) => {\n    const my = ++latest;\n    const result = await fetcher(word);\n    if (my !== latest) return;\n    onResult(result);\n  };\n}','クロージャで番号を覚えています。TanStack Query などのライブラリも、中では同じ考え方で古い返事を捨てています。');
k('f2-8b','失敗したらやり直す `retry(fn, times)` を作りましょう。`fn` を最大 `times` 回まで試し、成功したらその値を返します。全部失敗したら、**最後の**エラーを投げます。','async function retry(fn, times) {\n  return fn();\n}',[
 ['1回で成功すれば、1回だけ','await (async()=>{let n=0;const v=await retry(async()=>{n++;return "ok"},3);return [v,n]})()','["ok",1]'],
 ['3回目で成功','await (async()=>{let n=0;const v=await retry(async()=>{n++;if(n<3)throw new Error("x");return "ok"},3);return [v,n]})()','["ok",3]'],
 ['全部失敗なら、最後のエラー','await (async()=>{let n=0;const m=await err(()=>retry(async()=>{n++;throw new Error("失敗"+n)},3));return [m,n]})()','["失敗3",3]']],
 '`for` の中で try...catch。`return await fn();` の **await を忘れると**、失敗を catch できません。最後の回なら `throw e` します。',
 'async function retry(fn, times) {\n  for (let i = 1; ; i++) {\n    try {\n      return await fn();\n    } catch (e) {\n      if (i >= times) throw e;\n    }\n  }\n}','実務では、間に待ち時間を入れ、1秒、2秒、4秒と広げます。400や404のように、何度送っても同じ失敗はやり直しません。');

q('f2-8c','入力が止まってから1回だけ検索したい。使うのは?',null,'debounce',[
 ['throttle','一定の間隔で動くので、打っている途中でも検索が飛びます。'],['setInterval','入力に関係なく、ずっとくり返します。']],
 '「落ち着くまで待つ」のは、どちらでしたか。','debounce は、呼ばれるたびに予約を取り直します。');
q('f2-8c','送信ボタンを元に戻す処理を `finally` に書くのはなぜ?',null,'失敗したときも、必ず戻すため',[
 ['成功したときだけ戻すため','失敗すると、二度と押せないボタンになります。'],['送信を速くするため','速さは変わりません。']],
 'try と catch のどちらに進んでも、動く場所です。','失敗のあとに「もう一度お試しください」と出しても、ボタンが押せなければ意味がありません。');
p('f2-8c','debounce をつけたのに、1文字ごとに検索が飛びます。原因は?','input.addEventListener("input", () => {\n  debounce(search, 300)();\n});','毎回新しい debounce を作っていて、前の予約を取り消せない',[
 ['300ミリ秒が短すぎる','長くしても、1文字ごとに別々に飛びます。'],['input ではなく change を使うべき','change は欄を離れたときです。直接の原因ではありません。']],
 '`timer` を覚えている箱は、何個できているでしょう。','`const run = debounce(search, 300);` を外で1回だけ作り、`addEventListener("input", run)` とします。');
k('f2-8c','`debounce(fn, ms)` を自分で作りましょう。続けて呼ばれたら前の予約を取り消し、最後の呼び出しから `ms` ミリ秒後に、**最後の引数で**1回だけ `fn` を動かします。','function debounce(fn, ms) {\n  // ここを書く\n}',[
 ['続けて呼ぶと、最後の1回だけ','await (async()=>{const r=[];const f=debounce(x=>r.push(x),20);f("と");f("とう");f("とうきょう");await sleep(60);return r})()','["とうきょう"]'],
 ['すぐには動かない','(()=>{const r=[];debounce(x=>r.push(x),20)("a");return r})()','[]'],
 ['間があけば、2回動く','await (async()=>{const r=[];const f=debounce(x=>r.push(x),10);f(1);await sleep(40);f(2);await sleep(40);return r})()','[1,2]'],
 ['引数が2つでも渡る','await (async()=>{const r=[];debounce((a,b)=>r.push(a+b),5)(1,2);await sleep(30);return r})()','[3]']],
 '外に `let timer;` を置き、返す関数で `clearTimeout(timer)` → `timer = setTimeout(…)` の順です。引数は `(...args) =>` で受け取ります。',
 'function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}','クロージャ、タイマー、残余引数が全部入った、よい練習です。面接で聞かれることもあります。');
k('f2-8c','二重に動かないようにする `once(fn)` を作りましょう。`fn` が動いている間にもう一度呼ばれたら、`fn` を動かさず `null` を返します。終わったら(**失敗しても**)、また呼べるようにします。','function once(fn) {\n  return async () => {\n    return fn();\n  };\n}',[
 ['続けて2回呼んでも、動くのは1回','await (async()=>{let n=0;const f=once(async()=>{n++;await sleep(10);return "ok"});const r=await Promise.all([f(),f()]);return [n,r]})()','[1,["ok",null]]'],
 ['終われば、また動く','await (async()=>{let n=0;const f=once(async()=>{n++});await f();await f();return n})()','2'],
 ['失敗は、呼んだ側に伝わる','await err(once(async()=>{throw new Error("通信")}))','"通信"'],
 ['失敗したあとも、また動く','await (async()=>{let n=0;const f=once(async()=>{n++;throw new Error("x")});await err(f);await err(f);return n})()','2']],
 '外に `let busy = false;`。動いていたら `return null`。`try { return await fn(); } finally { busy = false; }` の形です。',
 'function once(fn) {\n  let busy = false;\n  return async () => {\n    if (busy) return null;\n    busy = true;\n    try {\n      return await fn();\n    } finally {\n      busy = false;\n    }\n  };\n}','`return await fn()` の await がないと、終わる前に finally が動き、守りが外れてしまいます。');

w('f2-8d','何と表示される?','const p = new URLSearchParams("?q=js&page=2");\nconsole.log(p.get("page"));',['2'],'`get` に名前を渡すと、その値が返ります。','返るのは文字の "2" です。計算するなら Number で数にして、範囲も調べます。');
q('f2-8d','URLに置くのがよいのは?',null,'検索の言葉と並び順',[
 ['ログインのトークン','履歴やログに残り、送った相手にも渡ってしまいます。'],['打っている途中のパスワード','絶対に置いてはいけません。']],
 '「この画面を人に送ったら、同じものが見えてほしいか」で考えます。','しぼりこみやページ番号をURLに置くと、共有、戻る、読み直しが自然に動きます。');
p('f2-8d','5ページ目を見ているときに種類でしぼりこむと、「0件」と出ます。3件あるはずです。直し方は?',null,'条件を変えたら、ページを1に戻す',[
 ['1ページの件数を増やす','件数によっては、また同じことが起きます。'],['しぼりこみを取り消す','しぼりこみ自体は正しく動いています。']],
 '3件しかないのに、5ページ目を見ています。','条件を変える処理で page を1に戻します。さらに、範囲の外のページは最後のページに寄せておくと、URLを直接書かれても安全です。');
k('f2-8d','今のURLの文字と、変えたい条件から、新しい文字を作る `nextQuery(search, changes)` を作りましょう。値が `""` か `null` のものは消します。`page` 以外を変えたら、`page` を消して1ページ目に戻します。','function nextQuery(search, changes) {\n  const p = new URLSearchParams(search);\n  // ここを書く\n  return p.toString();\n}',[
 ['足す','nextQuery("",{q:"js"})','"q=js"'],['変えると、page が消える','nextQuery("?q=js&page=5",{q:"css"})','"q=css"'],['page だけ変えるなら、ほかは残る','nextQuery("?q=js&page=5",{page:6})','"q=js&page=6"'],
 ['空の値は消す','nextQuery("?q=js&sort=new",{q:""})','"sort=new"'],['& を含む言葉も壊れない','new URLSearchParams(nextQuery("",{q:"a&b"})).get("q")','"a&b"']],
 '`Object.entries(changes)` を1つずつ見て、空なら `p.delete(key)`、あれば `p.set(key, value)`。そのあと、`"page" in changes` でなければ page を消します。',
 'function nextQuery(search, changes) {\n  const p = new URLSearchParams(search);\n  for (const [key, value] of Object.entries(changes)) {\n    if (value === "" || value == null) p.delete(key);\n    else p.set(key, value);\n  }\n  if (!("page" in changes)) p.delete("page");\n  return p.toString();\n}','「条件を変えたらページを戻す」を1か所に集めておくと、どの操作でも忘れません。');

// ---- f2-9 実務の進め方 ----
q('f2-9a','一覧の取得に失敗したとき、`return []` とすると困るのは?',null,'使う人には「データがない」と見えてしまう',[
 ['配列は返せないから','返せます。意味が変わるのが問題です。'],['画面が止まるから','止まらないので、かえって気づきにくくなります。']],
 '「0件」と「失敗」は、次にすることが違います。','失敗は失敗として伝え、「もう一度」のボタンを出します。だまって空にすると、原因の調査も遅れます。');
q('f2-9a','エラーは、どこで受け止めるのがよい?',null,'対応を決められる場所(画面の処理など)',[
 ['起きた関数の中で、必ず','その関数は、画面に何を出すべきか知らないことが多いです。'],['どこでも受け止めない','使う人が、真っ白な画面で困ります。']],
 '「何をすればよいか」がわかるのは、だれでしょう。','下の関数は意味をつけて投げ、画面側で表示ややり直しを決めます。');
p('f2-9a','レビューで見つけたこのコード。一番の問題は?','async function saveOrder(order) {\n  try {\n    await api.post("/orders", order);\n  } catch (e) {\n    console.log(e);\n  }\n}\nawait saveOrder(order);\nshowMessage("注文しました");','失敗しても「注文しました」と出る',[
 ['console.log は本番で使えない','使えます。もっと大きな問題があります。'],['try の中で await は使えない','使えます。']],
 '失敗したあと、呼んだ側は何を知っているでしょう。','catch で飲み込んだので、呼んだ側は成功と思って進みます。catch を外すか、記録したあとに `throw e` します。');
k('f2-9a','エラーを、使う人への文にする `messageFor(e)` を作りましょう。時間切れ(`name` が `"TimeoutError"`)は「時間がかかっています」、`status` が 401 は「ログインし直してください」、404 は「見つかりませんでした」、500以上は「こちらの問題です」、それ以外は「問題が起きました」。何も渡されなくても、止まらないようにします。','function messageFor(e) {\n  return e.message;\n}',[
 ['時間切れ','messageFor(Object.assign(new Error("x"),{name:"TimeoutError"}))','"時間がかかっています"'],['401','messageFor({status:401})','"ログインし直してください"'],['404','messageFor({status:404})','"見つかりませんでした"'],
 ['503','messageFor({status:503})','"こちらの問題です"'],['普通のエラーの中身は見せない','messageFor(new Error("x is null"))','"問題が起きました"'],['undefined でも止まらない','messageFor(undefined)','"問題が起きました"']],
 '`e?.name` `e?.status` と書けば、e がないときも止まりません。上から順に if で返します。',
 'function messageFor(e) {\n  if (e?.name === "TimeoutError") return "時間がかかっています";\n  if (e?.status === 401) return "ログインし直してください";\n  if (e?.status === 404) return "見つかりませんでした";\n  if (e?.status >= 500) return "こちらの問題です";\n  return "問題が起きました";\n}','内部のエラーの文をそのまま見せると、使う人は困り、攻撃する人には手がかりになります。くわしい内容はログに残します。');

q('f2-9b','不具合を直すとき、最初にすることは?',null,'必ず起きる手順を見つける(再現する)',[
 ['あやしい所を、いくつか同時に直す','何が効いたのか、わからなくなります。'],['ライブラリを全部新しくする','原因が増えるだけです。']],
 '直ったことを確かめるには、何が必要でしょう。','再現できないと、直ったかどうかも確かめられません。');
q('f2-9b','`git bisect` は、何をする道具?',null,'いつの変更から壊れたかを、半分ずつしぼって探す',[
 ['壊れた変更を自動で直す','探すだけで、直すのは人です。'],['2つの枝を合わせる','それは merge です。']],
 'bi は「2つ」、sect は「切る」という意味です。','100個の変更でも、7回ほど試せば見つかります。');
p('f2-9b','合計が NaN になります。APIの返事 → 変換 → 計算 → 表示 の4段階です。最初に見る場所は?',null,'変換のあとの値。正しいかどうかで、調べる範囲が半分になる',[
 ['表示の1行目から、全部の行','見つかりますが、時間がかかります。'],['計算の式を、思いつく形に書き直す','原因がわからないまま変えると、不具合が増えるかもしれません。']],
 '「半分にする」探し方です。','真ん中が正しければ右側、おかしければ左側に原因があります。くり返すと、すぐに1か所にしぼれます。');
k('f2-9b','不具合の報告:「税込みの合計が `NaN` や、変な大きさの数になる」。APIの `price` が、文字のことも、`null` のこともあるようです。`total(items)` を直しましょう。`price` が数にできないものは**0円**として足します。税は10%、1円未満は切り捨てです。','function total(items) {\n  let sum = 0;\n  for (const item of items) {\n    sum += item.price;\n  }\n  return Math.floor(sum * 1.1);\n}',[
 ['数だけのとき','total([{price:100},{price:200}])','330'],['文字の数','total([{price:"100"},{price:200}])','330'],['null は0円','total([{price:null},{price:200}])','220'],['文字の「未定」は0円','total([{price:"未定"},{price:100}])','110'],
 ['項目がない','total([{},{price:100}])','110'],['空','total([])','0'],['割り切れる額が、1円ずれない','total([{price:10}])','11']],
 'まず `console.log(typeof item.price, item.price)` を入れて動かし、値を見てみましょう。文字との `+` は、足し算になりません。',
 'function total(items) {\n  let sum = 0;\n  for (const item of items) {\n    const price = Number(item.price);\n    if (Number.isFinite(price)) sum += price;\n  }\n  return Math.floor(sum * 110 / 100);\n}','文字が混ざると `+` は連結になります。直したら、報告された形(文字、null)をテストに残します。APIがなぜ文字を返すのか、元の原因も確かめます。');

q('f2-9c','リファクタリングとは?',null,'動きを変えずに、中を読みやすく直すこと',[
 ['新しい機能を足すこと','それは機能の追加です。同時にすると、壊れたときに原因がわかりません。'],['不具合を直すこと','動きが変わるので、別の作業として分けます。']],
 '使う人から見て、何か変わるでしょうか。','動きを変えないので、テストが前と同じく全部通ることで確かめます。');
q('f2-9c','テストのない古い関数を整理します。最初にするのは?',null,'今の動きを確かめるテストを書く',[
 ['全部新しく書き直す','前の動きを、いくつも落としてしまいがちです。'],['名前を全部変える','変えて壊れても、気づけません。']],
 '「変えていない」ことを、どう確かめますか。','代表的な入力と境目の結果を残してから、小さく変えていきます。');
p('f2-9c','レビューで「この呼び出しは意味がわからない」と言われました。よい直し方は?','saveMemo(memo, true, false);','saveMemo(memo, { notify: true, draft: false }) と、名前をつけて渡す',[
 ['// 通知あり、下書きではない とコメントをつける','呼ぶ場所全部に必要になり、古くなることもあります。'],['true と false を変数 a と b に入れる','名前に意味がないので、わかりにくいままです。']],
 '呼ぶ側の1行だけで、意味が伝わる形を考えます。','オブジェクトで渡すと、順番のまちがいも防げます。');
k('f2-9c','入れ子の if を、**動きを変えずに**読みやすくしましょう。早く返す形にして、`else` を使わず、`if` の中に `if` を書かないようにします。','function fee(user) {\n  let result;\n  if (user) {\n    if (user.isMember) {\n      result = 0;\n    } else {\n      if (user.age < 13) {\n        result = 300;\n      } else {\n        result = 600;\n      }\n    }\n  } else {\n    result = null;\n  }\n  return result;\n}',[
 ['いない人は null','fee(null)','null'],['会員は0円','fee({isMember:true,age:30})','0'],['12歳は300円','fee({isMember:false,age:12})','300'],['13歳は600円','fee({isMember:false,age:13})','600'],['子どもの会員も0円','fee({isMember:true,age:5})','0'],['else を使っていない','/\\belse\\b/.test(fee.toString())','false']],
 '`if (!user) return null;` から始めます。返したらそこで終わるので、else は要りません。',
 'function fee(user) {\n  if (!user) return null;\n  if (user.isMember) return 0;\n  if (user.age < 13) return 300;\n  return 600;\n}','動きは同じで、18行が6行になりました。特別な場合を先に帰し、普通の場合を最後に残すのがコツです。');
k('f2-9c','今の時刻や通知が混ざっていて、テストできない関数です。**計算だけの関数** `isExpired(item, now)` に作り直しましょう。`limit`(ミリ秒の数)が `now` より前なら `true`、`limit` が `null` なら期限なしで `false` です。','function isExpired(item) {\n  const now = Date.now();\n  if (item.limit < now) {\n    alert("期限切れです");\n    return true;\n  }\n}',[
 ['過ぎていれば true','isExpired({limit:100},200)','true'],['まだなら false','isExpired({limit:300},200)','false'],['ちょうどは false','isExpired({limit:200},200)','false'],['期限なしは false','isExpired({limit:null},200)','false']],
 '`now` を引数で受け取り、alert は呼ぶ側に任せます。`null < 200` は true になるので、null を先に調べます。',
 'function isExpired(item, now) {\n  return item.limit !== null && item.limit < now;\n}','時刻を外から渡すと、いつでも同じ結果になります。お知らせを出すかどうかは、呼んだ側が決めます。');

q('f2-9d','「検索欄が空のときの動き」が仕様に書かれていません。どうする?',null,'自分の案を添えて、選べる形で確かめる',[
 ['だまって、自分の好きな動きにする','あとで「違う」となると、作り直しです。'],['「空のときはどうしますか?」とだけ聞く','相手が一から考えることになります。案があると早く決まります。']],
 '相手が「はい」で答えられる聞き方を考えます。','「全件を新しい順に出そうと思います。よいですか?」のように、案と理由を添えます。');
q('f2-9d','受け入れ条件とは?',null,'「これができれば完成」と確かめられる文の一覧',[
 ['会員登録で同意する規約','別のものです。'],['使うライブラリの一覧','作り方ではなく、できあがりの動きを書きます。']],
 'そのままテストの一覧にもなります。','先に書いておくと、「できた」の判断が人によって違う、ということがなくなります。');
p('f2-9d','「会員名の一覧を出す」画面。レビューで見つかりそうな、もれは?','<ul>\n  {members.map(m => <li key={m.id}>{m.name}</li>)}\n</ul>','0件、読み込み中、失敗、とても長い名前のときの見え方',[
 ['li ではなく div を使うべき','一覧なので、li が合っています。'],['名前の文字の色','見た目の好みより、先に確かめることがあります。']],
 '「9つの問い」を、上から当てはめてみましょう。','データがきれいに3件ある場合だけでなく、空、多い、長い、失敗を考えるのが実務の画面です。');
k('f2-9d','仕様:「会員登録の入力を調べて、まちがいの一覧を返す」。`validate(input)` を、下の確認する内容を読んで作りましょう。名前は前後の空白を除いて1〜20文字、メールは `@` を含む、年齢は**なくてもよい**が、あれば0〜150の整数です。','function validate(input) {\n  const errors = [];\n  // ここを書く。まちがいがあれば errors.push("name") のように、項目の名前を入れる\n  return errors;\n}',[
 ['正しければ空','validate({name:"はる",email:"a@b.c",age:20})','[]'],['空白だけの名前はだめ','validate({name:"   ",email:"a@b.c"})','["name"]'],['20文字はよい','validate({name:"あ".repeat(20),email:"a@b.c"})','[]'],['21文字はだめ','validate({name:"あ".repeat(21),email:"a@b.c"})','["name"]'],
 ['名前がなくても止まらない','validate({email:"a@b.c"})','["name"]'],['全部だめなら、順に3つ','validate({name:"",email:"x",age:-1})','["name","email","age"]'],['年齢はなくてもよい','validate({name:"はる",email:"a@b.c"})','[]'],['0歳はよい','validate({name:"はる",email:"a@b.c",age:0})','[]'],['小数はだめ','validate({name:"はる",email:"a@b.c",age:1.5})','["age"]']],
 '`const name = (input.name ?? "").trim();` とすると、名前がないときも止まりません。年齢は `input.age != null` のときだけ調べます。',
 'function validate(input) {\n  const errors = [];\n  const name = (input.name ?? "").trim();\n  if (name.length < 1 || name.length > 20) errors.push("name");\n  if (!(input.email ?? "").includes("@")) errors.push("email");\n  if (input.age != null && !(Number.isInteger(input.age) && input.age >= 0 && input.age <= 150)) errors.push("age");\n  return errors;\n}','確認する内容の1行1行が、受け入れ条件です。境目(20と21)、ない場合、0を先に書き出してから作ると、もれが減ります。');

q('f2-9e','一覧の画面で、持っておくべき状態は?',null,'元の一覧と、条件(言葉・並び順・ページ)',[
 ['しぼりこんだ結果も、別に保存する','元と条件から計算できます。持つと、ずれます。'],['画面に出ている文字だけ','元に戻せなくなります。']],
 '「計算できるものは、持たない」でした。','結果は毎回計算します。持つものが少ないほど、ずれる所も減ります。');
q('f2-9e','しぼりこみの計算を、DOMやfetchのない関数に分ける一番の利点は?',null,'データを渡すだけで、すぐにテストできる',[
 ['通信が速くなる','速さは変わりません。'],['CSSを書かなくてよくなる','関係ありません。']],
 '画面を開かなくても、確かめられますか。','計算だけの関数なら、入力と結果を並べるだけでテストになります。');
p('f2-9e','商品が5万件に増え、一覧が重くなりました。よい方針は?',null,'しぼりこみと並べ替えをサーバー(SQL)で行い、1ページ分だけ受け取る',[
 ['5万件を受け取り、CSSで隠す','受け取る時間も、描く時間も変わりません。'],['setTimeout で少し遅らせる','重さは変わりません。']],
 '使う人が一度に見るのは、20件くらいです。','手元でしぼるのは、数千件くらいまでが目安です。条件の形を決めてあれば、計算の中身をAPIに替えるだけで済みます。');
k('f2-9e','総合問題です。`query(items, c)` を作りましょう。`c` は `{ q, inStock, sort, page }`。(1) 名前に `q` を含む(大文字小文字を区別しない) (2) `inStock` が true なら `stock` が1以上 (3) `sort` は `"low"` 安い順、`"high"` 高い順、それ以外は元の順 (4) **2件ずつ**に分ける。返すのは `{ names, total, page, pages }`。ページは範囲の中に寄せます。','function query(items, c) {\n  const size = 2;\n  // 1. しぼる\n  // 2. 並べる\n  // 3. ページに分ける\n}\n\n// 手元で試すとき\nconst sample = [\n  { name: "Tea", price: 300, stock: 1 },\n  { name: "Green tea", price: 200, stock: 0 },\n];\nconsole.log(query(sample, { q: "tea", inStock: false, sort: "low", page: 1 }));',[
 ['言葉でしぼる','query([{name:"Tea",price:3,stock:1},{name:"Cake",price:1,stock:1}],{q:"TEA",inStock:false,sort:"",page:1})','({names:["Tea"],total:1,page:1,pages:1})'],
 ['在庫でしぼる','query([{name:"a",price:3,stock:0},{name:"b",price:1,stock:1}],{q:"",inStock:true,sort:"",page:1}).names','["b"]'],
 ['安い順','query([{name:"a",price:3,stock:1},{name:"b",price:1,stock:1}],{q:"",inStock:false,sort:"low",page:1}).names','["b","a"]'],
 ['高い順','query([{name:"a",price:3,stock:1},{name:"b",price:10,stock:1}],{q:"",inStock:false,sort:"high",page:1}).names','["b","a"]'],
 ['2ページ目','query([1,2,3].map(n=>({name:"n"+n,price:n,stock:1})),{q:"",inStock:false,sort:"",page:2})','({names:["n3"],total:3,page:2,pages:2})'],
 ['大きすぎるページは、最後に寄せる','query([1,2,3].map(n=>({name:"n"+n,price:n,stock:1})),{q:"",inStock:false,sort:"",page:9}).page','2'],
 ['0件でも、1ページ','query([],{q:"",inStock:false,sort:"",page:1})','({names:[],total:0,page:1,pages:1})'],
 ['元の一覧の順番は変えない','(()=>{const a=[{name:"a",price:3,stock:1},{name:"b",price:1,stock:1}];query(a,{q:"",inStock:false,sort:"low",page:1});return a[0].name})()','"a"']],
 '`filter` → `toSorted` → `slice` の順です。並べ方を `{ low: …, high: … }` の表にして、なければ並べ替えないようにします。pages は `Math.max(1, Math.ceil(数 / size))` です。',
 'const SORT = {\n  low: (a, b) => a.price - b.price,\n  high: (a, b) => b.price - a.price,\n};\nfunction query(items, c) {\n  const size = 2;\n  const word = c.q.trim().toLowerCase();\n  let hit = items.filter(i =>\n    i.name.toLowerCase().includes(word) && (!c.inStock || i.stock > 0));\n  if (SORT[c.sort]) hit = hit.toSorted(SORT[c.sort]);\n  const pages = Math.max(1, Math.ceil(hit.length / size));\n  const page = Math.min(Math.max(1, c.page), pages);\n  return {\n    names: hit.slice((page - 1) * size, page * size).map(i => i.name),\n    total: hit.length, page, pages,\n  };\n}','これが解けたら、「検索・しぼりこみ・並べ替え・ページ分け」のロジックを自分で組めます。次は、実際に画面をつけて動かしてみましょう。');

// ---- f3-5 チームでの仕事 ----
q('f3-5a','プルリクエストは、どんな大きさがよい?',null,'1つの目的で、読み切れる大きさ',[
 ['1か月分をまとめて','見る人が読み切れず、不具合を見逃します。'],['1行ごとに1つ','目的が伝わらず、見る回数だけが増えます。']],'見る人が、集中して読める量を考えます。','目安は200〜300行まで。大きくなりそうなら、1つずつ取り込んでも動く順に分けます。');
q('f3-5a','レビューの伝え方として、よいのは?',null,'「items が空だとエラーになりそうです。初めの値を入れるのはどうでしょう?」',[
 ['「ここ、おかしいです」','何が、なぜ、がわからず、直せません。'],['「私ならこう書きません」','好みなのか、不具合なのかが伝わりません。']],'何が・なぜ・どうするとよいか、の3つです。','直してほしい強さ(必ず、できれば、質問)も添えると、相手が迷いません。');
p('f3-5a','名前の変更200か所と、新しい計算1つが、同じプルリクエストに入っています。レビューで何を頼む?',null,'名前の変更と、計算の追加を、別々に分けてもらう',[
 ['名前の変更が多いので、読まずに承認する','計算のまちがいが、200行の中に隠れてしまいます。'],['名前の変更をやめてもらう','変更自体はよいことかもしれません。混ざっているのが問題です。']],'見るべき大事な変更は、どこに隠れているでしょう。','「動きを変えない整理」と「動きを変える追加」を分けると、見る側の注意を大事な所に向けられます。');
q('f3-5b','みんなが使う main に入った変更を取り消します。使うのは?',null,'git revert',[
 ['git reset --hard と強制のpush','歴史が変わり、仲間の手元とずれます。'],['git stash','まだ commit していない変更を、よけておくものです。']],'歴史を変えずに、打ち消す commit を足すものです。','revert は、取り消したことも記録に残るので、あとから経緯がわかります。');
q('f3-5b','作業の途中で、急ぎの修正を頼まれました。書きかけをよけておくには?',null,'git stash',[
 ['git restore .','書きかけが消えて、戻せません。'],['git reset --hard','同じく、書きかけが消えます。']],'「しまっておく」という意味の言葉です。','終わったら `git stash pop` で戻します。途中の commit を自分の枝に作っておく方法でもかまいません。');
p('f3-5b','コンフリクトを直しました。commit する前に、必ずすることは?','<<<<<<< HEAD\nconst tax = 0.1;\n=======\nconst TAX_RATE = 0.1;\n>>>>>>> origin/main','両方の意図が残っているかを見て、動かしてテストする',[
 ['印の3行が消えたことだけを確かめる','名前が片方だけ変わり、ほかの場所が動かないかもしれません。'],['いつも自分のほうを残す','仲間の変更を、だまって消すことになります。']],'相手は、なぜ名前を変えたのでしょう。','この例なら、TAX_RATE を選び、自分が tax を使っている場所も直します。印を消すのは作業の一部でしかありません。');
q('f3-5c','「いつできますか?」への、よい答えは?',null,'「10〜16時間です。返金の部分がまだ不確かなので、明日もう一度お伝えします」',[
 ['「たぶん、すぐできます」','相手が予定を立てられず、遅れたときに信頼を失います。'],['「わかりません」','わかる部分と、わからない部分を分けて伝えられます。']],'幅と、不確かな理由を伝えます。','小さく分けて足し、わからない所は「まず1時間調べる」と置くと、答えやすくなります。');
q('f3-5c','予定に間に合わないと、気づきました。いつ伝える?',null,'気づいた日に、選べる案と一緒に',[
 ['締め切りの当日','相手が、もう手を打てません。'],['できあがってから、おわびする','影響が一番大きくなります。']],'相手に、選べる時間を残します。','「月曜に全部」か「金曜に一部だけ先に」のように案を出すと、相手が決められます。');
p('f3-5c','質問の文です。足りないものは?','S3に写真を保存したいのですが、動きません。教えてください。','エラーの全文、試したこと、自分の予想',[
 ['もっと丁寧なあいさつ','あいさつより、状況のほうが必要です。'],['使っているPCの色','関係ありません。']],'答える人が、最初に聞き返しそうなことは何でしょう。','やりたいこと、起きていること、試したこと、予想、聞きたいこと。この形なら、1往復で終わることが多くなります。');

// ---- f4-3 型設計 ----
q('f4-3a','この型の問題は?','type State = {\n  loading: boolean;\n  error?: string;\n  items?: Item[];\n};','「読み込み中なのに、エラーもある」など、ありえない組み合わせを書ける',[
 ['? は2つ以上使えない','使えます。意味がはっきりしないのが問題です。'],['boolean は型として使えない','使えます。']],'いくつの組み合わせができるか、数えてみましょう。','`status` で分けたユニオンにすると、ありえる形だけになります。');
q('f4-3a','`s.status === "success"` を調べたあと、`s.items` が使えるのはなぜ?','type State =\n  | { status: "error"; message: string }\n  | { status: "success"; items: Item[] };','status の値で、どちらの形かをTypeScriptが見分けるから',[
 ['items が全部の形にあるから','error のほうにはありません。'],['as で変えたから','as は使っていません。']],'2つの形を見分ける「印」は、どの項目でしょう。','判別できるユニオンと言います。`?.` も `!` も要らなくなります。');
p('f4-3a','あとで `"canceled"` を足したとき、直し忘れた switch を教えてもらうには?','type Status = "waiting" | "shipped" | "canceled";','default で、残りを never の変数に入れる',[
 ['default で "その他" を返す','直し忘れても、だまって動いてしまいます。'],['Status を string にする','どんな文字でも通り、もっと気づけなくなります。']],'「ここには来ないはず」を表す型がありました。','全部扱っていれば何も残らず、残っていれば `never` に入らないので型エラーになります。`Record<Status, string>` の表にする方法もあります。');
k('f4-3a','「判別できるユニオン」を使う側を、JavaScriptで書いてみましょう。`view(s)` は、`status` が `"loading"` なら「読み込み中」、`"error"` なら `message`、`"success"` なら件数(0件なら「まだありません」、あれば「3件」)を返します。知らない `status` は、`知らない状態: x` というエラーを投げます。','function view(s) {\n  switch (s.status) {\n    // ここを書く\n  }\n}',[
 ['読み込み中','view({status:"loading"})','"読み込み中"'],['失敗','view({status:"error",message:"通信できません"})','"通信できません"'],['3件','view({status:"success",items:[1,2,3]})','"3件"'],['0件','view({status:"success",items:[]})','"まだありません"'],['知らない状態は、投げる','await err(()=>view({status:"x"}))','"知らない状態: x"']],
 '`case "loading": return "読み込み中";` のように、それぞれで return します。`default:` で throw します。',
 'function view(s) {\n  switch (s.status) {\n    case "loading": return "読み込み中";\n    case "error": return s.message;\n    case "success": return s.items.length === 0 ? "まだありません" : `${s.items.length}件`;\n    default: throw new Error(`知らない状態: ${s.status}`);\n  }\n}','TypeScriptなら、`case "success"` の中でだけ `s.items` が使えることまで確かめてくれます。書く形は、JavaScriptと同じです。');
q('f4-3b','User から id だけを除いた型は?',null,'Omit<User, "id">',[
 ['Pick<User, "id">','id だけを「選ぶ」型です。'],['Partial<User>','全部を「なくてもよい」にする型です。']],'「除く、省く」という意味の言葉です。','登録のときは id がまだないので、`Omit<User, "id">` がよく使われます。');
q('f4-3b','`as const` をつけると、`Size` はどうなる?','const SIZES = ["S", "M", "L"] as const;\ntype Size = (typeof SIZES)[number];','"S" | "M" | "L"',[
 ['string','as const がないときの結果です。'],['number','[number] は「何番目でも」という意味で、中身は文字です。']],'「変わらない値」として、文字そのものが型になります。','一覧と型が、いつもそろいます。選択肢を足すのは1か所で済みます。');
p('f4-3b','`Status` に値を足したとき、`LABEL` の書き忘れを型エラーにできるのは?',null,'const LABEL: Record<Status, string> = { … }',[
 ['const LABEL: Record<string, string> = { … }','どんなキーでもよいので、足りなくても気づけません。'],['const LABEL: any = { … }','何も調べてくれません。']],'「Status の全部に、文字がある」という型です。','Record のキーをユニオン型にすると、もれも、余分なつづりまちがいも見つかります。');
q('f4-3c','`JSON.parse(text) as User` の心配な点は?',null,'中身を何も調べず、「User だ」と決めつけている',[
 ['実行が遅くなる','as は実行時には何もしません。'],['JSON.parse と as は一緒に使えない','書けてしまいます。だから危険です。']],'as は、確かめる命令でしょうか。','中身が違えば、使った所で初めて止まります。Zod などで形を確かめます。');
q('f4-3c','`document.querySelector("#total")!` の `!` の意味は?',null,'「絶対に null ではない」と、人が約束している',[
 ['null なら作ってくれる','何も作りません。なければ、使った所で止まります。'],['真偽を逆にする','前につける ! の意味です。後ろの ! は別のものです。']],'TypeScriptが調べてくれるのではありません。','`if (!el) throw new Error("#total がありません");` としておくと、なかったときの原因がすぐわかります。');
p('f4-3c','型エラーを `as unknown as Item` で消した変更が、レビューに来ました。何と伝える?',null,'なぜ型が合わないのかを聞き、絞り込みか、型の修正を提案する',[
 ['赤い線が消えているので承認する','実行時に止まる可能性が、隠れたままです。'],['any にするよう頼む','もっと何も調べなくなります。']],'2段の as は、TypeScriptが強く反対している印です。','外から来た値なら Zod で確かめる、型の書き方が古いなら型を直す、のように、本当の原因を直します。');
k('f4-3c','外から来た値が正しい形かを調べる `isUser(v)` を作りましょう。`id` が**整数**、`name` が**空でない文字**のオブジェクトなら `true` です。何を渡されても、止まってはいけません。','function isUser(v) {\n  return v.id && v.name;\n}',[
 ['正しい形','isUser({id:1,name:"はる"})','true'],['id が0でもよい','isUser({id:0,name:"はる"})','true'],['id が文字はだめ','isUser({id:"1",name:"はる"})','false'],['名前が空はだめ','isUser({id:1,name:""})','false'],['null でも止まらない','isUser(null)','false'],['文字でも false','isUser("はる")','false'],['名前がない','isUser({id:1})','false']],
 '`typeof v === "object" && v !== null` を最初に確かめます。`typeof null` は "object" になるので、2つとも必要です。',
 'function isUser(v) {\n  return typeof v === "object" && v !== null\n    && Number.isInteger(v.id)\n    && typeof v.name === "string" && v.name !== "";\n}','TypeScriptでは、`function isUser(v: unknown): v is User` と書くと、true のあとは User として扱えます。必ず true / false を返す形にします。');

// ---- f5-6 React ----
q('f5-6a','state に**持たなくてよい**のは?','const [items, setItems] = useState([]);\nconst [total, setTotal] = useState(0);','total。items から計算できる',[
 ['items。total があればよい','total から中身は戻せません。'],['どちらも必要','両方持つと、片方の直し忘れでずれます。']],'もう一方から計算できるものは、どちらでしょう。','`const total = items.reduce(…)` と、描くたびに計算すれば、いつも正しい値です。');
q('f5-6a','選んだ商品を覚えておくとき、よいのは?',null,'商品の id を持ち、使うときに一覧から探す',[
 ['商品そのものを、state に写す','一覧の値段が変わっても、写しは古いままです。'],['画面の文字から読み取る','見た目が変わると壊れます。']],'同じ情報が2か所にあると、どうなりますか。','持つのは番号だけにして、`items.find(…)` で計算します。');
p('f5-6a','別の人の編集画面に移っても、入力欄に前の人の名前が残ります。直し方は?','function Editor({ user }) {\n  const [name, setName] = useState(user.name);\n  return <input value={name} onChange={e => setName(e.target.value)} />;\n}','<Editor key={user.id} user={user} /> として、人が変わったら作り直す',[
 ['useState(user.name) を2回書く','初めの値は、部品が最初に出たときだけ使われます。'],['input の value を消す','Reactで入力を管理できなくなります。']],'useState の初めの値は、いつ使われるでしょう。','key が変わると、別の部品として作り直され、初めの値も新しくなります。');
k('f5-6a','カートの `reducer(cart, action)` を作りましょう。`{ type: "add", item }` は、同じ `id` があれば `count` を1増やし、なければ `count: 1` で足します。`{ type: "remove", id }` は除きます。知らない `type` はエラーを投げます。**元の cart は変えません**。','function reducer(cart, action) {\n  switch (action.type) {\n    case "add":\n      cart.push({ ...action.item, count: 1 });\n      return cart;\n  }\n}',[
 ['足す','reducer([],{type:"add",item:{id:1,name:"豆"}})','[{id:1,name:"豆",count:1}]'],['同じものは、数が増える','reducer([{id:1,count:1},{id:2,count:1}],{type:"add",item:{id:1}})','[{id:1,count:2},{id:2,count:1}]'],['除く','reducer([{id:1,count:1},{id:2,count:1}],{type:"remove",id:1})','[{id:2,count:1}]'],
 ['元の cart は変わらない','(()=>{const c=[{id:1,count:1}];reducer(c,{type:"add",item:{id:1}});reducer(c,{type:"add",item:{id:2}});return c})()','[{id:1,count:1}]'],['新しい配列を返す','(()=>{const c=[];return reducer(c,{type:"add",item:{id:1}})===c})()','false'],['知らない操作は、投げる','(await err(()=>reducer([],{type:"x"})))!=="エラーになりませんでした"','true']],
 '`cart.some(i => i.id === action.item.id)` であるかを調べ、あれば `map`、なければ `[...cart, 新しいもの]` です。',
 'function reducer(cart, action) {\n  switch (action.type) {\n    case "add": {\n      const has = cart.some(i => i.id === action.item.id);\n      return has\n        ? cart.map(i => (i.id === action.item.id ? { ...i, count: i.count + 1 } : i))\n        : [...cart, { ...action.item, count: 1 }];\n    }\n    case "remove":\n      return cart.filter(i => i.id !== action.id);\n    default:\n      throw new Error(`知らない操作: ${action.type}`);\n  }\n}','このまま `useReducer(reducer, [])` で使えます。画面がなくてもテストできるのが、reducer のよい所です。');
q('f5-6b','useEffect が**いらない**のは?',null,'姓と名をつないで、氏名を作る',[
 ['1秒ごとに時計を進める','タイマーは外の仕組みなので、useEffect の出番です。'],['ウィンドウの大きさの変化を聞く','addEventListener と片付けに必要です。']],'「外の世界とつなぐもの」かどうかで考えます。','計算で済むものは、描くときにそのまま計算します。');
q('f5-6b','useEffect で `return () => clearInterval(id)` を書くのはなぜ?',null,'画面から消えるときなどに片付けて、増えていくのを防ぐため',[
 ['タイマーをすぐ止めるため','すぐではなく、片付けの時に動きます。'],['書かないとReactが動かないから','動きますが、タイマーが残り続けます。']],'画面を10回開いたら、タイマーはいくつになりますか。','addEventListener、WebSocket、通信も同じです。始めたものは、終わらせ方と一組にします。');
p('f5-6b','1から先に増えません。原因は?','useEffect(() => {\n  const t = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(t);\n}, []);','最初に描いたときの count(0)を覚えたままだから',[
 ['clearInterval で止めているから','片付けは、画面から消えるときだけ動きます。'],['setInterval は1回しか動かないから','くり返し動いています。毎回「0+1」をしています。']],'クロージャを思い出しましょう。この関数は、いつ作られましたか。','`setCount(c => c + 1)` とすると、いつも最新の値から作れます。');
q('f5-6c','「まだ1件もない」と「しぼりこんで0件」を分けるのはなぜ?',null,'次にしてほしいことが違うから',[
 ['Reactの決まりだから','決まりではなく、使う人のためです。'],['0件のときは、何も出してはいけないから','何も出ないと、壊れたのか0件なのかわかりません。']],'それぞれの人に、どのボタンを見せたいですか。','前者には「最初の1つを作る」、後者には「条件を消す」を見せます。');
q('f5-6c','グラフの部品の中で例外が起きても、ほかの部分は使えるようにするには?',null,'グラフを Error Boundary で包む',[
 ['ページ全体を try...catch で包む','部品を描いている途中のエラーは、try...catch では受けられません。'],['グラフに key をつける','key は、部品を見分けるためのものです。']],'壊れる範囲を区切る部品です。','ただし、クリックの処理や await のあとのエラーは拾えないので、そこは try...catch を使います。');
p('f5-6c','検索の言葉を変えるたびに、一覧が灰色の枠に戻り、ちらつきます。よい直し方は?',null,'新しい結果が来るまで、前の結果を残しておく',[
 ['読み込み中の表示を全部やめる','最初の1回は、何も出ずに待つことになります。'],['検索のたびに、ページを読み直す','もっと大きくちらつきます。']],'「最初の1回」と「2回目から」は、分けて考えられます。','TanStack Query なら `placeholderData: keepPreviousData` が使えます。少し薄くするなどして、更新中だと伝えます。');
q('f5-6d','Reactの画面が遅いと感じたら、最初にすることは?',null,'Profiler で、どこに時間がかかっているかを測る',[
 ['全部の部品に memo をつける','効果がないうえに、読みにくくなることが多いです。'],['useMemo を全部の計算につける','軽い計算では、覚える手間のほうが大きくなります。']],'勘で直す前に、することがあります。','原因が、Reactではなく、通信や画像のこともよくあります。');
q('f5-6d','`memo(Row)` にしたのに、毎回描き直されます。なぜ?','<Row item={item} onSelect={() => select(item.id)} />','onSelect に、毎回新しい関数を渡しているから',[
 ['item が変わらないから','変わらなければ、飛ばせるはずです。'],['memo は一覧では使えないから','使えます。']],'`() => {}` を2回書くと、それは同じ実物でしょうか。','`onSelect={select}` を渡し、中で `onSelect(item.id)` と呼ぶなどして、同じ関数を渡します。');
p('f5-6d','入力欄に1文字打つたびに、隣の重いグラフまで描き直されます。まず試すのは?','function Page() {\n  const [q, setQ] = useState("");\n  return <><input value={q} onChange={e => setQ(e.target.value)} /><HeavyChart /></>;\n}','入力欄と state を、1つの小さな部品に分ける',[
 ['グラフをやめる','必要なものを削る前に、できることがあります。'],['input を useRef だけの形にして、検索もやめる','動きが変わってしまいます。']],'state が変わると、どの部品が描き直されるでしょう。','state を使う場所の近くに下げれば、Page は描き直されず、グラフにも影響しません。道具を足すより先に試します。');
q('f5-6e','「エラーが**出ていない**こと」を確かめるのに使うのは?',null,'queryByText',[
 ['getByText','見つからない時点で、テストが失敗します。'],['findByText','出てくるまで待ち、出なければ失敗します。']],'見つからないとき、null を返すものです。','`expect(screen.queryByText("エラー")).not.toBeInTheDocument()` と書きます。');
q('f5-6e','ボタンの探し方として、一番よいのは?',null,'getByRole("button", { name: "追加" })',[
 ['container.querySelector(".btn-primary")','見た目のクラス名を変えただけで、テストが壊れます。'],['画面の3番目の要素','並びが変わると、すぐ壊れます。']],'使う人は、何を見てボタンを見つけますか。','役目と名前で探すと、読み上げで使えるかも一緒に確かめられます。');
p('f5-6e','テストはいつも成功するのに、画面は壊れています。あやしい所は?','test("追加できる", () => {\n  const user = userEvent.setup();\n  render(<TodoApp />);\n  user.click(screen.getByRole("button", { name: "追加" }));\n});','await がなく、結果を確かめる expect もない',[
 ['render が2回必要','1回で足ります。'],['ボタンの名前が日本語だから','日本語でも探せます。']],'このテストは、何が起きたら失敗しますか。','await して操作を待ち、`expect(…)` で結果を確かめます。書いたあとに、わざと壊して赤くなるかを見ると気づけます。');

// ---- f6-5 Next.js ----
q('f6-5a','写しを使うかを決めるとき、最初に考えることは?',null,'その情報が、どれくらい古くてもよいか',[
 ['どの書き方が新しいか','書き方の前に、必要な動きを決めます。'],['全部を毎回取りに行けるか','遅く、費用もかかります。']],'会社概要と在庫数では、答えが違います。','「1日古くてもよい」「5分まで」「いつも新しく」を決めてから、書き方を選びます。');
q('f6-5a','管理画面で商品を直しました。DBは新しいのに、一覧が古いままです。足すのは?',null,'更新の処理の最後に、revalidatePath("/items")',[
 ['ブラウザの入れ直しを頼む','使う人全員には頼めません。'],['DBをもう一度更新する','DBは、もう新しくなっています。']],'古い写しを「捨てる」命令です。','書きかえた処理が、どの画面に影響するかを知っています。そこで一緒に写しを捨てます。');
p('f6-5a','ログインした人の注文一覧を、速くするために全員で共有する写しに入れました。何が起きる?',null,'ほかの人の注文が見えてしまう',[
 ['速くなるだけで、問題ない','1人目の結果が、2人目にも返ります。'],['注文が2回作られる','読むだけなので、増えることはありません。']],'写しの名前に「だれの」が入っているでしょうか。','人によって違う内容は、共有の写しに入れません。どうしても必要なら、名前に利用者の番号を必ず入れます。');
q('f6-5b','管理者だけのページから呼ぶ Server Action。中でも権限を確かめる?',null,'確かめる。ページを通らずに呼べるから',[
 ['ページで確かめたので不要','関数だけを直接呼ばれると、素通りになります。'],['ボタンを隠せば不要','隠しても、呼び方を知れば送れます。']],'Server Action は「だれでも呼べる窓口」です。','だれ → 形 → 権限 → する → 写しを捨てる、の順を毎回守ります。');
q('f6-5b','Server Action の引数に `id: number` と型を書きました。これで安全?',null,'安全ではない。実際に届く値は、型では調べられない',[
 ['安全。TypeScriptが止めてくれる','型は、書いている時だけの確認です。'],['number なら、危ない値は入らない','他人のデータの番号かもしれません。形と権限の両方を確かめます。']],'TypeScriptが調べるのは、いつでしょう。','外から来た値として、Zodなどで形を確かめ、さらに自分のものかも確かめます。');
p('f6-5b','この Server Action の直し方は?','export async function deleteMemo(id) {\n  "use server";\n  await db.memo.delete({ where: { id } });\n}','ログインの人を調べ、{ id, userId: user.id } の両方で消す',[
 ['id を長い文字にする','当てにくくはなりますが、知られたら消せます。'],['確認の画面を出す','本人には親切ですが、直接呼ぶ人は止められません。']],'だれの、どのメモを消せる命令になっていますか。','`deleteMany({ where: { id, userId: user.id } })` とし、0件なら「見つかりません」と返します。');

// ---- b3-6 API設計 ----
q('b3-6a','冪等(べきとう)とは?',null,'何回しても、1回したのと同じ結果になること',[
 ['必ず成功すること','成功するかどうかとは別の話です。'],['1回しか送れないこと','何回送っても大丈夫、という性質です。']],'エレベーターのボタンを、何回押しても1階に行く、のと似ています。','PUT や DELETE はこの性質を持ちますが、POST は工夫が必要です。');
q('b3-6a','冪等キーは、だれが作る?',null,'送る側。やり直すときも同じものを使う',[
 ['受け取る側。届くたびに新しく作る','やり直しが別の注文に見えてしまいます。'],['DBが連番で作る','これも、届くたびに別の番号になります。']],'「これは、さっきと同じお願いです」と伝えるための番号です。','サーバーは、その番号に UNIQUE をつけて保存し、2回目は前の結果を返します。');
p('b3-6a','このコードで、同じキーの注文が2件できました。なぜ?','const old = await findByKey(key);\nif (old) return old;\nreturn await insertOrder(key, order);','2つのお願いが同時に来て、両方が「ない」と判断した',[
 ['findByKey が遅いから','速くしても、すき間はなくなりません。'],['return が2つあるから','問題ありません。']],'調べてから足すまでの間に、何が起こりえますか。','キーに UNIQUE の決まりをつけ、`INSERT … ON CONFLICT DO NOTHING` で足します。0行なら前のものを返します。');
k('b3-6a','冪等な注文を、メモリの中で作ってみましょう。`makeShop()` が返す `order(key, item)` は、新しいキーなら `{ id, item }` を作って返し(id は1から)、**同じキーなら前と同じ結果**を返します。`count()` は注文の数です。','function makeShop() {\n  const orders = [];\n  return {\n    order(key, item) {\n      const o = { id: orders.length + 1, item };\n      orders.push(o);\n      return o;\n    },\n    count: () => orders.length,\n  };\n}',[
 ['新しい注文','makeShop().order("a","豆")','({id:1,item:"豆"})'],['同じキーなら、1件のまま','(()=>{const s=makeShop();s.order("a","豆");const r=s.order("a","豆");return [r.id,s.count()]})()','[1,1]'],['違うキーなら、2件','(()=>{const s=makeShop();s.order("a","豆");const r=s.order("b","豆");return [r.id,s.count()]})()','[2,2]'],['同じキーなら、最初の内容を返す','(()=>{const s=makeShop();s.order("a","豆");return s.order("a","茶").item})()','"豆"']],
 '`const byKey = new Map();` を用意し、`byKey.has(key)` なら前のものを返します。',
 'function makeShop() {\n  const byKey = new Map();\n  return {\n    order(key, item) {\n      if (byKey.has(key)) return byKey.get(key);\n      const o = { id: byKey.size + 1, item };\n      byKey.set(key, o);\n      return o;\n    },\n    count: () => byKey.size,\n  };\n}','考え方はこれだけです。本番では、Map の代わりにDBと UNIQUE を使い、サーバーが何台あっても1件になるようにします。同じキーで内容が違うなら、エラーを返す設計もよく使われます。');
q('b3-6b','外のサービスを呼ぶとき、必ずつけるものは?',null,'時間切れ(タイムアウト)',[
 ['大きな文字のログ','役立つこともありますが、待ち続けるのを防げません。'],['無限のやり直し','相手も自分も、もっと苦しくなります。']],'一番こわいのは、止まることより「遅い」ことでした。','返事を待つお願いがたまると、関係のないページまで動かなくなります。');
q('b3-6b','やり直してもむだなのは?',null,'400(送った内容がまちがい)',[
 ['503(一時的に使えない)','少し待てば、直ることがあります。'],['時間切れ','一時的な混雑かもしれません。ただし、作る処理なら冪等キーが必要です。']],'同じものを、もう一度送って結果が変わるのは?','4xx の多くは、送る側を直さないと何度でも同じです。例外は429で、待てば通ることがあります。');
p('b3-6b','この処理の、一番の問題は?','BEGIN\n  在庫を減らす\n  決済サービスを呼ぶ(3〜5秒)\n  注文を保存する\nCOMMIT','外を待つ間、在庫の行をつかんだままで、失敗しても決済は戻らない',[
 ['BEGIN と COMMIT は要らない','複数の変更をまとめるには必要です。中で外を呼ぶのが問題です。'],['在庫を減らすのが早すぎるだけ','順番を変えても、外を待つ間つかむ問題は残ります。']],'ROLLBACK で、相手の会社の決済は取り消せるでしょうか。','「支払い待ち」で保存して COMMIT → 決済 → 結果で状態を変える、と分けます。途中で止まったものを照らし合わせる処理も用意します。');
k('b3-6b','時間切れをつける `withTimeout(promise, ms)` を作りましょう。`ms` ミリ秒までに終わればその結果、終わらなければ `時間切れ` というエラーになります。','function withTimeout(promise, ms) {\n  return promise;\n}',[
 ['間に合えば、結果を返す','await withTimeout(sleep(5).then(()=>"ok"),60)','"ok"'],['間に合わなければ、時間切れ','await err(()=>withTimeout(sleep(120),20))','"時間切れ"'],['元の失敗は、そのまま伝える','await err(()=>withTimeout(Promise.reject(new Error("元の失敗")),60))','"元の失敗"']],
 '`Promise.race([promise, 時間切れになるPromise])` です。後者は `new Promise((_, reject) => setTimeout(() => reject(new Error("時間切れ")), ms))` です。',
 'function withTimeout(promise, ms) {\n  let timer;\n  const limit = new Promise((_, reject) => {\n    timer = setTimeout(() => reject(new Error("時間切れ")), ms);\n  });\n  return Promise.race([promise, limit]).finally(() => clearTimeout(timer));\n}','待つのをやめるだけで、相手の処理は止まりません。だから、作る処理では「成功したかもしれない」と考える必要があります。fetch なら `AbortSignal.timeout(ms)` が使えます。');
q('b3-6c','使っている人がいるAPIで、**壊れない**変更は?',null,'返事に、新しい項目を足す',[
 ['項目の名前を変える','前の名前を読んでいる画面が壊れます。'],['必須の引数を増やす','送っていない側が、全部断られます。']],'使う側が何も直さなくても、動き続けるのは?','足すのは安全、消す・名前や型や意味を変えるのは危険、が目安です。');
q('b3-6c','返事の項目を**消す**とき、公開の順番は?',null,'先に画面(使う側)、あとからAPI',[
 ['先にAPI、あとから画面','まだ使っている画面が壊れます。'],['どちらでも同じ','公開の間には、必ず時間の差があります。']],'消える瞬間に、だれも読んでいない状態にします。','足すときは逆で、APIが先です。どちらも「先に受け入れの準備をする」と考えます。');
p('b3-6c','スマホアプリも使うAPIで、`price` を「税抜き」から「税込み」に変えたい。よい方法は?',null,'priceWithTax を新しく足し、price はそのまま残す',[
 ['price の中身を、税込みに変える','形が同じなのでエラーも出ず、古いアプリが二重に税を足してしまいます。'],['アプリの更新を待ってから、同じ日に変える','更新しない人が、必ず残ります。']],'名前も型も同じまま、意味だけが変わると、だれが気づけるでしょう。','意味の変更は、一番気づきにくい「壊れる変更」です。新しい名前で足し、使われなくなったことをログで確かめてから、古いものを消します。');

// ---- b4-6 DB ----
q('b4-6a','残り1個の商品が2つ売れました。原因は?',null,'2人が同時に「残り1」を読み、それぞれ減らした',[
 ['在庫の列が INTEGER だから','型は合っています。'],['インデックスがないから','遅くなるだけで、数は狂いません。']],'「読む → 考える → 書く」の間に、だれかが入れます。','1つの命令で `SET stock = stock - 1 WHERE … AND stock >= 1` とし、0行なら売り切れとします。');
q('b4-6a','楽観的ロックで、`version` を条件に入れるのはなぜ?','UPDATE docs SET body = $1, version = version + 1\nWHERE id = 5 AND version = 3;','読んだあとに、だれかが変えていたら気づくため',[
 ['検索を速くするため','速さのためではありません。'],['古い版を残すため','残りません。番号で変化に気づくだけです。']],'ほかの人が先に保存すると、version は4になっています。','0行なら、だれかが先に変えたということです。だまって上書きせず、知らせます。');
p('b4-6a','会員のポイントを使う処理です。安全な形は?',null,'UPDATE members SET points = points - 500 WHERE id = $1 AND points >= 500',[
 ['SELECT して、足りるか確かめてから UPDATE','同時に2回来ると、2回とも「足りる」と判断します。'],['BEGIN と COMMIT で囲むだけ','普通の設定では、2人とも同じ値を読めてしまいます。']],'確かめるのと減らすのを、1つの命令にできますか。','変わった行が0なら「ポイントが足りません」と返します。CHECK (points >= 0) も、最後の守りとしてつけておきます。');
k('b4-6a','「版の番号で気づく」を、JavaScriptで作りましょう。`save(doc, body, version)` は、`doc.version` が渡された `version` と同じなら、`body` を変えて `version` を1増やした**新しい doc** を返します。違えば `ほかの人が変更しました` というエラーを投げます。','function save(doc, body, version) {\n  return { ...doc, body };\n}',[
 ['保存できる','save({id:1,body:"a",version:3},"b",3)','({id:1,body:"b",version:4})'],['先に変えられていたら、投げる','await err(()=>save({id:1,body:"a",version:4},"b",3))','"ほかの人が変更しました"'],['元の doc は変わらない','(()=>{const d={id:1,body:"a",version:1};save(d,"b",1);return d})()','({id:1,body:"a",version:1})'],['続けて保存できる','(()=>{let d={id:1,body:"a",version:1};d=save(d,"b",1);d=save(d,"c",2);return [d.body,d.version]})()','["c",3]']],
 '最初に `if (doc.version !== version) throw new Error(…)`。返すときに `version: version + 1` も足します。',
 'function save(doc, body, version) {\n  if (doc.version !== version) throw new Error("ほかの人が変更しました");\n  return { ...doc, body, version: version + 1 };\n}','画面は、開いたときの version を持っておき、保存のときに送ります。APIでは 409 を返すのが合っています。');
q('b4-6b','`Seq Scan` と出て、99万行が捨てられています。何が起きている?','Seq Scan on orders\n  Filter: (user_id = 5)\n  Rows Removed by Filter: 999660','先頭から全部の行を見て、合わないものを捨てている',[
 ['99万行が、表から消えた','検索なので消えません。結果に入れなかった、という意味です。'],['インデックスを使っている','使っていれば Index Scan と出ます。']],'Seq は「順番に」という意味です。','`user_id` のインデックスがあれば、合う行だけを見られます。');
q('b4-6b','`WHERE user_id = 5 ORDER BY created_at DESC LIMIT 20` に合うインデックスは?',null,'(user_id, created_at)',[
 ['(created_at) だけ','新しい順にたどり、5番の人かを1行ずつ確かめることになります。'],['(created_at, user_id)','先に日付で並ぶので、1人分がまとまりません。']],'しぼる列 → 並べる列、の順です。','5番の人の注文が、日付の順に並んでいるので、端から20件取るだけです。');
p('b4-6b','`created_at` にインデックスがあるのに、遅いままです。直し方は?','WHERE created_at::date = \'2026-05-01\'','created_at >= \'2026-05-01\' AND created_at < \'2026-05-02\' と、範囲で書く',[
 ['インデックスをもう1つ、同じ列に作る','同じものが2つになるだけです。'],['LIMIT を外す','もっと遅くなります。']],'列を加工すると、目次の並びが使えなくなります。','列はそのまま、比べる側を工夫します。`< 翌日` の形なら、23時59分59秒の取りこぼしもありません。');
q('b4-6c','使われている列の名前を、すぐに RENAME すると?',null,'まだ動いている古いコードが、エラーになる',[
 ['古いコードも、自動で新しい名前を使う','コードは、自動では変わりません。'],['データが全部消える','データは残りますが、古い名前では読めません。']],'公開の途中は、新旧のコードが同時に動いています。','足す → 両方に書く → 写す → 読む先を替える → 古いものを消す、と分けます。');
q('b4-6c','使わなくなった列を消します。先に公開するのは?',null,'その列を使わないコード',[
 ['列を消すマイグレーション','まだ使っているコードが、すぐに壊れます。'],['どちらでも同じ','順番をまちがえると、公開の間エラーになります。']],'消える瞬間に、だれも使っていない状態を作ります。','コードを先に公開し、様子を見てから、列を消します。');
p('b4-6c','100万行の `phone` を埋めます。よい方法は?',null,'1000件ずつに分け、「まだ空のものだけ」を条件にしてくり返す',[
 ['UPDATE users SET phone = tel; を一度に','終わるまで、ほかの更新を待たせてしまいます。'],['手作業で1行ずつ直す','終わりません。まちがいも増えます。']],'途中で止まっても、続きからできる形がよいですね。','終わったら、`COUNT(*)` で埋まっていない行が0になったかを確かめます。');

// ---- b5-5 ログイン ----
q('b5-5a','パスワード再設定の画面で、会員でないアドレスが入力されました。返事は?',null,'「登録があれば、メールを送りました」と、いつも同じ文',[
 ['「登録されていません」','だれが会員かを、外から調べられてしまいます。'],['エラー番号だけを出す','会員のときと違う返事なら、やはり見分けられます。']],'攻撃する人が、何を知れるかを考えます。','文だけでなく、返事の早さにも差が出ないようにします。');
q('b5-5a','再設定のトークンの作り方として、よいのは?',null,'crypto の安全な乱数で、長いものを作る',[
 ['Math.random() で作る','予想できることがあるので、安全のためには使えません。'],['会員番号と日付をつなげる','だれでも作れてしまいます。']],'当てられないことが、一番大事です。','`randomBytes(32)` などを使い、短い期限をつけ、1回使ったら無効にします。');
p('b5-5a','パスワードを変えたあと、サーバーがするべきことは?',null,'その人の、ほかのセッションを全部無効にして、変更をメールで知らせる',[
 ['何もしない。次から新しいパスワードになる','乗っ取った人が、ログインしたまま残ります。'],['新しいパスワードをメールで送る','メールを見た人に知られます。パスワードは、どこにも書いて送りません。']],'変えた理由が「乗っ取られたから」だったら?','ログイン中の端末は、パスワードを変えただけでは追い出されません。心当たりのない変更に、本人が気づけるようにもします。');
q('b5-5b','1人につき1回ずつ、1万人分のログインを試す攻撃。「1人5回まで」の制限は?',null,'効かない。IPごとの制限なども必要',[
 ['効く。5回で止まる','1人には1回しか試していないので、だれも5回になりません。'],['効く。1万人全員が止まる','だれも制限の回数に届きません。']],'どこかから漏れた「メールとパスワードの組」を使う攻撃です。','アカウントとIPの2つの軸で数え、二段階認証も用意します。');
q('b5-5b','監査ログに、残してはいけないものは?',null,'入力されたパスワード',[
 ['だれが操作したか','一番大事な情報です。'],['いつ操作したか','これも必要です。']],'ログを見られる人は、意外と多いものです。','まちがえて打ったパスワードも、本物に近いので残しません。トークンやカード番号も同じです。');
p('b5-5b','5回まちがえたら、アカウントを完全に止める仕組みにしました。困るのは?',null,'他人が、わざとまちがえて、本人を締め出せる',[
 ['本人が、まちがえにくくなる','困ることではありません。'],['総当たりが、かえって速くなる','速くはなりません。別の嫌がらせに使われます。']],'メールアドレスは、他人も知っていることがあります。','待ち時間を少しずつ延ばす、いつもと違う場所だけ確認を足す、といった形にします。');

// ---- b6-4 テスト ----
q('b6-4a','テストを書く順番として、よいのは?',null,'お金や権限など、壊れたら困る所から',[
 ['ファイルの名前の順','大事な所が、後回しになるかもしれません。'],['一番簡単な所だけ','数は増えますが、守れるものが少なくなります。']],'全部は書けないとき、何を守りたいですか。','次の目安は「不具合が起きた所」です。直す前に、赤くなるテストを書きます。');
q('b6-4a','にせもの(モック)にするのがよいのは?',null,'メールの送信',[
 ['自分の計算の関数','本物を試さないと、意味がありません。'],['自分が書いたSQL','DBもにせものにすると、SQLのまちがいに気づけません。']],'テストのたびに、本当に起きると困るのは?','外のサービスは、にせものにします。自分のDBは、テスト用の本物を使うのがおすすめです。');
p('b6-4a','`>=` を `>` に変えても、テストが全部通りました。どういうこと?','if (age >= 20) return "大人";','ちょうど20のテストがなく、境目を守れていない',[
 ['コードが正しい証拠','20歳の結果が変わったのに、気づけていません。'],['テストの道具が壊れている','道具は正しく動いています。書いた内容が足りません。']],'2つの書き方で、結果が変わる年齢はいくつでしょう。','19、20、21 を試します。わざと壊して赤くなるかを見るのは、テストのよさを確かめる、よい方法です。');
k('b6-4a','テストを書く練習です。`check(isAdult)` は、渡された関数が正しければ `true`、まちがっていれば `false` を返します。「20歳以上なら true」が正しい動きです。下の**まちがった関数を全部見つけられる**ように、`cases` を足しましょう。','function check(isAdult) {\n  const cases = [\n    [30, true],\n    // [年齢, 正しい答え] を足す\n  ];\n  return cases.every(([age, want]) => isAdult(age) === want);\n}',[
 ['正しい関数は通る','check(a=>a>=20)','true'],['「20より大きい」を見つける','check(a=>a>20)','false'],['「18以上」を見つける','check(a=>a>=18)','false'],['「19以上」を見つける','check(a=>a>=19)','false'],['いつも true を見つける','check(()=>true)','false'],['「20と30だけ」を見つける','check(a=>a===20||a===30)','false']],
 '境目の「ちょうど」と「1つ下」と「1つ上」を入れてみましょう。',
 'function check(isAdult) {\n  const cases = [\n    [30, true],\n    [19, false],\n    [20, true],\n    [21, true],\n  ];\n  return cases.every(([age, want]) => isAdult(age) === want);\n}','たった4つで、いろいろなまちがいを見つけられました。境目の3つ(1つ下、ちょうど、1つ上)が、一番よく効きます。');

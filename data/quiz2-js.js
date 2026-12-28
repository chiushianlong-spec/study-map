// 実務テスト:JavaScript(今までの項目)
p('f2-1a','レビューで「単位がわからない」と言われました。よい名前は?','const timeout = 3000;','timeoutMs',[
 ['t','短すぎて、何の値かもわかりません。'],['timeoutNumber','数なのは見ればわかります。知りたいのは単位です。']],
 '3000は、秒でしょうか、ミリ秒でしょうか。','単位を名前に入れると、秒を渡してしまうまちがいを防げます。`3 * 1000` と書くのも、よく使う工夫です。');
k('f2-1a','入力欄の文字2つを、数として足す `add(a, b)` を直しましょう。どちらかが数にできないとき(空の文字も)は `null` を返します。','function add(a, b) {\n  return a + b;\n}',[
 ['"5" と "3" は 8','add("5","3")','8'],['小数','add("1.5","2")','3.5'],['文字が混ざれば null','add("5","abc")','null'],['空は null','add("","3")','null'],['0は数として扱う','add("0","0")','0']],
 '`Number("")` は 0 になるので、先に空かどうかを調べます。数かどうかは `Number.isNaN(…)` で調べます。',
 'function add(a, b) {\n  if (a === "" || b === "") return null;\n  const sum = Number(a) + Number(b);\n  return Number.isNaN(sum) ? null : sum;\n}','入力欄の値は、いつも文字です。「数にする」「できないときを決める」が、入力を扱う最初の仕事です。');
p('f2-1b','仕様は「65歳以上、または会員は割引」。このコードのまちがいは?','if (age > 65 || isMember) discount();','ちょうど65歳が、割引にならない',[
 ['|| ではなく && にする','&& だと、両方そろった人だけになります。'],['isMember === true と書かないと動かない','true か false なら、そのまま書けます。']],
 '「以上」は、その数を含みます。','`>=` にします。境目(64、65、66)をテストに書くと、このまちがいはすぐ見つかります。');
k('f2-1b','動物園の入園料を返す `fee(age, isMember)` を作りましょう。会員は年齢に関係なく0円。3歳**未満**は0円、12歳**以下**は500円、65歳**以上**は700円、それ以外は1000円です。','function fee(age, isMember) {\n  // ここを書く\n}',[
 ['会員は0円','fee(30,true)','0'],['2歳は0円','fee(2,false)','0'],['3歳は500円','fee(3,false)','500'],['12歳は500円','fee(12,false)','500'],['13歳は1000円','fee(13,false)','1000'],['64歳は1000円','fee(64,false)','1000'],['65歳は700円','fee(65,false)','700']],
 '「未満」は `<`、「以下」は `<=`、「以上」は `>=` です。会員を最初に返すと、あとが楽になります。',
 'function fee(age, isMember) {\n  if (isMember) return 0;\n  if (age < 3) return 0;\n  if (age <= 12) return 500;\n  if (age >= 65) return 700;\n  return 1000;\n}','上から順に「違う人を先に帰す」形です。未満・以下・以上は、仕様書の言葉をそのまま記号にします。');
pw('f2-1c','何と表示される?','const list = [2, 2, 3];\nfor (let i = 0; i < list.length; i++) {\n  if (list[i] === 2) list.splice(i, 1);\n}\nconsole.log(list.join(","));',['2,3'],
 '1つ消すと、後ろが前に詰まります。そのあと i はどうなりますか。','i=0 で消すと [2,3] になり、次は i=1 の3を見ます。先頭の2は見られません。回しながら消さず、`filter` で新しく作ります。');
k('f2-1c','`fizz(n)` を作りましょう。1からnまでを配列にします。3の倍数は `"Fizz"`、5の倍数は `"Buzz"`、両方なら `"FizzBuzz"`、それ以外は数のままです。採用の試験でも出る、定番の問題です。','function fizz(n) {\n  const out = [];\n  // ここを書く\n  return out;\n}',[
 ['5まで','fizz(5)','[1,2,"Fizz",4,"Buzz"]'],['15番目は FizzBuzz','fizz(15)[14]','"FizzBuzz"'],['数の個数','fizz(20).length','20'],['0なら空','fizz(0)','[]']],
 '「両方の倍数」を最初に調べます。割り切れるかは `i % 3 === 0` です。',
 'function fizz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push("FizzBuzz");\n    else if (i % 3 === 0) out.push("Fizz");\n    else if (i % 5 === 0) out.push("Buzz");\n    else out.push(i);\n  }\n  return out;\n}','先に3を調べると、15でも "Fizz" で終わってしまいます。せまい条件から先に、が基本です。');
p('f2-1d','呼ぶ側が困る、この関数の問題は?','function findUser(id) {\n  if (!id) return false;\n  const u = users.find(u => u.id === id);\n  if (!u) return "見つかりません";\n  return u;\n}','返すものの種類が、場合によってばらばら',[
 ['return が3つあること','早く返すのは、よい書き方です。'],['find を使っていること','1件を探すのに合っています。']],
 '呼んだ側は、受け取ったものを `if (user)` で調べられるでしょうか。','"見つかりません" という文字も true 扱いなので、会員がいると思ってしまいます。「ないときは null」とそろえるか、エラーを投げます。');
k('f2-1d','送料を返す `shippingFee({ total, isRemote })` を作りましょう。合計が5000円以上なら基本は0円、それより下なら500円。離島(`isRemote`)なら、どちらの場合も300円を足します。`isRemote` は省略でき、省略したら離島ではありません。','function shippingFee({ total }) {\n  // ここを書く\n}',[
 ['3000円','shippingFee({total:3000})','500'],['5000円ちょうど','shippingFee({total:5000})','0'],['4999円','shippingFee({total:4999})','500'],['離島','shippingFee({total:3000,isRemote:true})','800'],['無料でも、離島は300円','shippingFee({total:9000,isRemote:true})','300']],
 '引数の形を `{ total, isRemote = false }` とすると、省略したときの値を決められます。',
 'function shippingFee({ total, isRemote = false }) {\n  const base = total >= 5000 ? 0 : 500;\n  return isRemote ? base + 300 : base;\n}','「基本の額を決める → 足す」と2段に分けると、条件を4通り書かずに済みます。');
p('f2-1e','検索が0件のとき、画面が真っ白になります。原因は?','const items = await search(word);\ntitle.textContent = items[0].name;','0件だと items[0] が undefined で、.name を見て止まる',[
 ['items が null になるから','search は空の配列を返しています。配列はあり、1件目がありません。'],['textContent に文字を入れられないから','入れられます。']],
 '空の配列の0番目は、何でしたか。','先に `if (items.length === 0)` で、0件の画面を出します。0件は「失敗」ではなく、普通に起きることです。');
k('f2-1e','`moveUp(list, index)` を作りましょう。その場所のものを、1つ前と入れかえた**新しい配列**を返します。先頭や、範囲の外なら、同じ中身を返します。元の配列は変えません。','function moveUp(list, index) {\n  // ここを書く\n}',[
 ['入れかえる','moveUp(["a","b","c"],2)','["a","c","b"]'],['先頭はそのまま','moveUp(["a","b"],0)','["a","b"]'],['範囲の外はそのまま','moveUp(["a","b"],5)','["a","b"]'],['元は変わらない','(()=>{const l=["a","b"];moveUp(l,1);return l})()','["a","b"]']],
 '`const next = [...list];` で写しを作り、`[next[i - 1], next[i]] = [next[i], next[i - 1]];` で入れかえられます。',
 'function moveUp(list, index) {\n  const next = [...list];\n  if (index < 1 || index >= next.length) return next;\n  [next[index - 1], next[index]] = [next[index], next[index - 1]];\n  return next;\n}','並べ替えのできるToDoなどで使います。範囲の外を先に帰すと、`undefined` が混ざる不具合を防げます。');
p('f2-1f','APIの項目名が `user_name` から `name` に変わりました。直す所を少なくするには、最初からどう作っておく?',null,'受け取った所で、画面用の形に直す関数を1つ通しておく',[
 ['画面のあちこちで、直接 api.user_name を使う','使っている場所を全部探して直すことになります。'],['APIの返事を、文字のまま持つ','使うたびに変換が必要になります。']],
 '変わりやすいものを、何か所で受け止めるか、です。','`toUser(api)` のような関数を通しておけば、直すのは1か所です。ないときの初めの値も、ここで決められます。');
k('f2-1f','APIの返事を画面用に直す `toUser(api)` を作りましょう。`user_name` は `name` に、`tel` はなければ `"未登録"`、`address.city` は `city` に(住所がなければ `""`)。`password` は含めません。','function toUser(api) {\n  return api;\n}',[
 ['形を直す','toUser({id:1,user_name:"はる",tel:"090",address:{city:"東京"}})','({id:1,name:"はる",tel:"090",city:"東京"})'],['電話がない','toUser({id:1,user_name:"はる",tel:null,address:{city:"東京"}}).tel','"未登録"'],['住所がなくても止まらない','toUser({id:1,user_name:"はる",tel:"1",address:null}).city','""'],['password を出さない','"password" in toUser({id:1,user_name:"a",tel:"1",address:null,password:"x"})','false']],
 '必要な項目だけを、1つずつ書いた新しいオブジェクトを返します。`api.address?.city ?? ""` で、住所がない場合を受けます。',
 'function toUser(api) {\n  return {\n    id: api.id,\n    name: api.user_name,\n    tel: api.tel ?? "未登録",\n    city: api.address?.city ?? "",\n  };\n}','「消す項目を選ぶ」より「出す項目を選ぶ」ほうが安全です。あとでAPIに項目が増えても、勝手に出ていきません。');
p('f2-1g','0件のときだけエラーになります。直し方は?','const total = items.reduce((sum, i) => sum + i.price);','reduce の2つ目に、初めの値の 0 を渡す',[
 ['reduce を map に変える','map は配列を返すので、合計になりません。'],['items を const にする','入れ直しの問題ではありません。']],
 '空の配列だと、最初の sum に入れるものがありません。','初めの値がないと、1件目のオブジェクトが sum になり、0件では TypeError になります。`, 0` を忘れないようにします。');
k('f2-1g','支払い済み(`paid` が true)の注文だけを使い、**商品ごとの合計**が多い順に `["豆:1200", …]` の形で返す `ranking(orders)` を作りましょう。','function ranking(orders) {\n  // ここを書く\n}',[
 ['合計して、多い順','ranking([{item:"茶",yen:500,paid:true},{item:"豆",yen:900,paid:true},{item:"豆",yen:300,paid:true}])','["豆:1200","茶:500"]'],['払っていないものは除く','ranking([{item:"茶",yen:500,paid:false},{item:"豆",yen:1,paid:true}])','["豆:1"]'],['0件','ranking([])','[]'],['10と9を、数として比べる','ranking([{item:"a",yen:9,paid:true},{item:"b",yen:10,paid:true}])','["b:10","a:9"]']],
 'しぼる → 商品ごとに足す(オブジェクトか Map)→ `Object.entries(…)` で配列にして並べる → 文字にする、の4段です。',
 'function ranking(orders) {\n  const totals = {};\n  for (const o of orders.filter(o => o.paid)) {\n    totals[o.item] = (totals[o.item] ?? 0) + o.yen;\n  }\n  return Object.entries(totals)\n    .sort((a, b) => b[1] - a[1])\n    .map(([item, yen]) => `${item}:${yen}`);\n}','文字にするのは最後です。先に "豆:1200" にすると、数として並べられません。');
p('f2-1h','会員の情報から、`password` を除いて渡したい。よい書き方は?',null,'const { password, ...safe } = user;',[
 ['delete user.password;','元の user からも消えて、ほかの処理が困ります。'],['const safe = { ...user, password: "" };','項目が残ります。「空のパスワード」と見えてしまいます。']],
 '「1つ取り出して、残り全部」という形です。','元を変えずに、除いた写しを作れます。APIの返事では、出す項目だけを選ぶ書き方も安全です。');
k('f2-1h','設定を重ねる `mergeSettings(defaults, settings)` を作りましょう。`settings` にある値で上書きしますが、**値が `undefined` のものは無視**します。`defaults` は変えません。','function mergeSettings(defaults, settings) {\n  return { ...defaults, ...settings };\n}',[
 ['上書きする','mergeSettings({size:20,theme:"light"},{size:50})','({size:50,theme:"light"})'],['undefined は無視','mergeSettings({size:20},{size:undefined})','({size:20})'],['0や空の文字は、上書きする','mergeSettings({size:20,name:"a"},{size:0,name:""})','({size:0,name:""})'],['null も上書きする','mergeSettings({size:20},{size:null})','({size:null})'],['defaults は変わらない','(()=>{const d={size:20};mergeSettings(d,{size:1});return d})()','({size:20})']],
 '`const out = { ...defaults };` のあと、`for (const [key, value] of Object.entries(settings))` で、undefined でないものだけを入れます。',
 'function mergeSettings(defaults, settings) {\n  const out = { ...defaults };\n  for (const [key, value] of Object.entries(settings)) {\n    if (value !== undefined) out[key] = value;\n  }\n  return out;\n}','`...` は undefined でも上書きします。「渡していない」と「undefined を渡した」が混ざるので、設定の不具合でよく出会います。');
p('f2-2a','検索のたびに、入力欄も含めて画面全体を作り直しています。使う人が困ることは?','app.innerHTML = html;','打っている途中で、フォーカスとカーソルの位置が失われる',[
 ['文字の色が変わる','CSSが同じなら変わりません。'],['一度しか書きかえられない','何度でもできます。']],
 '入力欄そのものが、新しいものに取り替えられます。','一覧の部分だけを描き直します。変わった所だけを直す仕事を、自動でしてくれるのがReactです。');
p('f2-2b','「追加」を1回押すと、2つ、3つと増えていきます。原因は?','function render() {\n  drawList();\n  addButton.addEventListener("click", addItem);\n}','描き直すたびに、同じ処理を登録している',[
 ['click は2回起きるもの','1回押せば、1回です。'],['addItem に ( ) をつけていないから','つけると、登録のときに動いてしまいます。今の書き方が正しいです。']],
 'render が3回動いたら、登録は何個になっていますか。','addEventListener は、描き直しの外で1回だけ呼びます。一覧の中のボタンなら、親でまとめて受け取る方法が合います。');
p('f2-2c','削除ボタンの中のアイコンを押したときだけ、消えません。直し方は?','if (e.target.dataset.action === "delete") remove(id);','e.target.closest("[data-action]") で、ボタンまでさかのぼる',[
 ['アイコンにも data-action をつける','動きますが、つけ忘れる所が増えていきます。'],['click を2回登録する','同じことが2回起きるだけです。']],
 'アイコンを押したとき、`e.target` は何になりますか。','target は「一番内側の、押されたもの」です。closest なら、中に何を入れても動きます。');
p('f2-2d','会員登録のフォームです。使う人に親切なのは?',null,'送ったとき、まちがいのある最初の欄へ移動し、直し方を欄のそばに出す',[
 ['1文字打つたびに「メールの形が違います」と出す','まだ途中なのに、叱られてしまいます。'],['「入力エラーです」とだけ、上に出す','どこを、どう直せばよいかわかりません。']],
 '自分が使う側だったら、どれが直しやすいでしょう。','入力は消さずに残します。直したら、文をすぐ消すことも忘れずに。');
k('f2-2d','電話番号を整える `toTel(text)` を作りましょう。全角の数字は半角に直し、空白・ハイフン(`-` と `ー` と `‐`)・カッコを取り除きます。結果が**0から始まる10桁か11桁の数字**ならその文字、違えば `null` を返します。','function toTel(text) {\n  return text;\n}',[
 ['ハイフンを取る','toTel("090-1234-5678")','"09012345678"'],['全角と空白','toTel("０９０ １２３４ ５６７８")','"09012345678"'],['長音の記号','toTel("03ー1234ー5678")','"0312345678"'],['カッコ','toTel("03(1234)5678")','"0312345678"'],['短すぎる','toTel("0901234")','null'],['0から始まらない','toTel("9012345678")','null'],['文字が混ざる','toTel("090-abcd-5678")','null']],
 '`text.normalize("NFKC")` で全角を半角にし、`.replace(/[\\s()ー‐-]/g, "")` で取り除きます。形は `/^0\\d{9,10}$/` で調べます。',
 'function toTel(text) {\n  const t = text.normalize("NFKC").replace(/[\\s()ー‐-]/g, "");\n  return /^0\\d{9,10}$/.test(t) ? t : null;\n}','「ハイフンなしで入力してください」と叱るより、こちらで直すほうが親切です。最初の0が消えるので、電話番号は数ではなく文字で持ちます。');
p('f2-3a','だれでも管理画面に入れてしまいます。原因は?','async function isAdmin(id) { /* DBで調べる */ }\n\nif (isAdmin(user.id)) {\n  showAdminPage();\n}','await がなく、Promise(いつも true 扱い)を調べている',[
 ['isAdmin の名前がよくない','名前はわかりやすいです。'],['if の中では、関数を呼べない','呼べます。']],
 'async 関数を呼ぶと、すぐ返ってくるものは何でしょう。','`if (await isAdmin(user.id))` とします。エラーが出ないまま、権限の確認が素通りする、とても危ないまちがいです。');
k('f2-3a','`loadBoth(getA, getB)` を、**同時に**頼むように直しましょう。結果は `[a, b]` です。どちらかが失敗したら、そのエラーがそのまま伝わるようにします。','async function loadBoth(getA, getB) {\n  const a = await getA();\n  const b = await getB();\n  return [a, b];\n}',[
 ['結果の順番','await loadBoth(async()=>{await sleep(20);return "A"},async()=>"B")','["A","B"]'],['同時に頼んでいる','await (async()=>{const t=Date.now();await loadBoth(()=>sleep(90),()=>sleep(90));return Date.now()-t<160})()','true'],['失敗が伝わる','await err(()=>loadBoth(async()=>"A",async()=>{throw new Error("Bの失敗")}))','"Bの失敗"']],
 '`Promise.all([…])` に、呼んだ結果(Promise)を2つ渡します。',
 'function loadBoth(getA, getB) {\n  return Promise.all([getA(), getB()]);\n}','関係のない2つなら、合計の時間が半分ほどになります。片方の結果がもう片方に必要なときは、順番に待ちます。');
p('f2-3b','サーバーがエラーを返しても、画面には「保存しました」と出ます。原因は?','try {\n  await fetch("/api/memos", { method: "POST", body });\n  showMessage("保存しました");\n} catch {\n  showMessage("失敗しました");\n}','fetch は 500 でも失敗扱いにならず、res.ok を見ていない',[
 ['catch に (e) がないから','使わないなら省略できます。'],['POST は await できない','できます。']],
 'fetch が失敗(catch)になるのは、どんなときだけでしたか。','通信そのものができたら、500でも成功として進みます。`if (!res.ok) throw …` が必要です。');
k('f2-3b','返事を調べて中身を返す `readJson(res)` を作りましょう。`res.ok` が false なら、サーバーの `message`(なければ `"通信に失敗しました"`)のエラーを投げ、エラーには `status` もつけます。`status` が 204 なら `null` を返します。','async function readJson(res) {\n  return res.json();\n}',[
 ['成功','await readJson({ok:true,status:200,json:async()=>({id:1})})','({id:1})'],['204 は null','await readJson({ok:true,status:204,json:async()=>{throw new Error("空")}})','null'],['失敗の文','await err(()=>readJson({ok:false,status:400,json:async()=>({message:"題名が必要です"})}))','"題名が必要です"'],['JSONでない失敗','await err(()=>readJson({ok:false,status:502,json:async()=>{throw new Error("x")}}))','"通信に失敗しました"'],['status がつく','await readJson({ok:false,status:404,json:async()=>({})}).catch(e=>e.status)','404']],
 '204を先に帰します。失敗のときは `const body = await res.json().catch(() => null);` とすると、JSONでなくても止まりません。',
 'async function readJson(res) {\n  if (res.status === 204) return null;\n  if (res.ok) return res.json();\n  const body = await res.json().catch(() => null);\n  const e = new Error(body?.message ?? "通信に失敗しました");\n  e.status = res.status;\n  throw e;\n}','このまま、自分のアプリの通信の部品として使えます。502 のときは、HTMLのエラーページが返ることがよくあります。');
p('f2-3c','通信に失敗すると、「読み込み中…」が出たままになります。直し方は?','showLoading();\nconst data = await load();\nhideLoading();\nrender(data);','try…finally にして、finally で hideLoading を呼ぶ',[
 ['showLoading を消す','待っていることが伝わらなくなります。'],['load を2回呼ぶ','失敗したら、やはり残ります。']],
 '失敗すると、2行目から先は動くでしょうか。','await が失敗すると、そこで抜けます。`finally` は、成功でも失敗でも必ず通ります。失敗の文と「もう一度」も出しましょう。');
k('f2-3c','読み込みの流れを作る `run(load, show)` を書きましょう。始めに `show({ status: "loading" })`、成功したら `show({ status: "success", data })`、失敗したら `show({ status: "error", message })`(`message` はエラーの文)を呼びます。失敗しても、外へはエラーを投げません。','async function run(load, show) {\n  const data = await load();\n  show({ status: "success", data });\n}',[
 ['成功の流れ','await (async()=>{const s=[];await run(async()=>5,x=>s.push(x));return s})()','[{status:"loading"},{status:"success",data:5}]'],['失敗の流れ','await (async()=>{const s=[];await run(async()=>{throw new Error("切れました")},x=>s.push(x));return s})()','[{status:"loading"},{status:"error",message:"切れました"}]'],['待っている間は、読み込み中','await (async()=>{const s=[];const p=run(()=>sleep(20),x=>s.push(x.status));const now=[...s];await p;return now})()','["loading"]']],
 '最初に show を1回。そのあと try…catch で囲みます。',
 'async function run(load, show) {\n  show({ status: "loading" });\n  try {\n    const data = await load();\n    show({ status: "success", data });\n  } catch (e) {\n    show({ status: "error", message: e.message });\n  }\n}','3つの状態が、必ずどれか1つになります。TanStack Query などが、この流れを代わりにしてくれます。');
p('f2-4a','読み込んだはずの関数が `undefined` になります。`a.js` は `b.js` を、`b.js` は `a.js` を読み込んでいます。よい直し方は?',null,'両方が使うものを、別のファイルに出す',[
 ['import の行を、下に移す','import は先に処理されるので、変わりません。'],['同じ関数を、両方に書き写す','片方だけ直し忘れる原因になります。']],
 'お互いに「相手が先に準備できている」と思っています。','循環と呼ばれる形です。共通のものを `c.js` に出し、a も b も c を読む、と一方向にします。');
p('f2-4b','アプリを新しくしたら、前から使っている人だけ画面が止まります。原因として考えられるのは?','const todos = JSON.parse(localStorage.getItem("todos"));\ntodos.forEach(t => t.tags.map(show));','前の版で保存したデータに、tags がない',[
 ['localStorage が自動で消えた','消えていれば null で、新しい人でも同じになります。'],['JSON.parse が遅い','速さではなく、中身の形の問題です。']],
 '新しい人は動き、前からの人だけ止まるのが手がかりです。','読むときに `tags: t.tags ?? []` のように、足りないものを補います。保存したデータは、昔の自分のアプリが書いたものだと考えます。');
k('f2-4b','保存した文字を安全に読む `loadTodos(text)` を作りましょう。壊れた文字、`null`、配列でないものなら `[]`。それぞれの項目は `{ title, done, tags }` にそろえ、ないものは `done: false`、`tags: []` を補います。`title` が文字でない項目は捨てます。','function loadTodos(text) {\n  return JSON.parse(text);\n}',[
 ['普通に読む','loadTodos(\'[{"title":"a","done":true,"tags":["x"]}]\')','[{title:"a",done:true,tags:["x"]}]'],['古い形を補う','loadTodos(\'[{"title":"a"}]\')','[{title:"a",done:false,tags:[]}]'],['壊れた文字','loadTodos("{{{")','[]'],['初めての人(null)','loadTodos(null)','[]'],['配列でない','loadTodos(\'{"a":1}\')','[]'],['おかしな項目は捨てる','loadTodos(\'[null,{"title":3},{"title":"b"}]\')','[{title:"b",done:false,tags:[]}]']],
 'try…catch で囲み、`Array.isArray(data)` を確かめます。`filter(t => typeof t?.title === "string")` のあとに `map` で形をそろえます。',
 'function loadTodos(text) {\n  try {\n    const data = JSON.parse(text);\n    if (!Array.isArray(data)) return [];\n    return data\n      .filter(t => typeof t?.title === "string")\n      .map(t => ({ title: t.title, done: t.done ?? false, tags: t.tags ?? [] }));\n  } catch {\n    return [];\n  }\n}','`JSON.parse(null)` はエラーではなく null を返すので、配列かの確認も必要です。外から来るデータは、いつもこの構えで読みます。');
p('f2-5a','合計だけ、たまに古い数が出ます。よい直し方は?','state.items.push(item);\nstate.total += item.price;\n// 削除のときに total を直し忘れた','total を状態から外し、描くときに items から計算する',[
 ['削除の所にも、total の計算を足す','直りますが、操作が増えるたびに忘れる危険が残ります。'],['1秒ごとに、total を計算し直す','1秒は、まちがった数が出てしまいます。']],
 '同じ情報を2か所に持っています。','計算できるものは持たない、が原則です。items だけを直せば、合計はいつも正しくなります。');
k('f2-5a','状態を変える関数を作りましょう。`update(state, action)` は**新しい状態**を返します。`{ type: "add", title }` で `{ id, title, done: false }` を足す(id は今の最大+1、空なら1)。`{ type: "toggle", id }` で done を逆に。`{ type: "remove", id }` で除きます。元の state は変えません。','function update(state, action) {\n  // state は { todos: [...] }\n  return state;\n}',[
 ['空に足す','update({todos:[]},{type:"add",title:"a"})','({todos:[{id:1,title:"a",done:false}]})'],['番号は最大+1','update({todos:[{id:5,title:"a",done:false},{id:2,title:"b",done:false}]},{type:"add",title:"c"}).todos[2].id','6'],['切りかえる','update({todos:[{id:1,title:"a",done:false}]},{type:"toggle",id:1}).todos[0].done','true'],['除く','update({todos:[{id:1,title:"a",done:false}]},{type:"remove",id:1})','({todos:[]})'],['元は変わらない','(()=>{const s={todos:[{id:1,title:"a",done:false}]};update(s,{type:"toggle",id:1});update(s,{type:"add",title:"b"});return s})()','({todos:[{id:1,title:"a",done:false}]})']],
 '`Math.max(0, ...state.todos.map(t => t.id)) + 1` で次の番号が出ます。切りかえは map、除くのは filter です。',
 'function update(state, action) {\n  const { todos } = state;\n  switch (action.type) {\n    case "add": {\n      const id = Math.max(0, ...todos.map(t => t.id)) + 1;\n      return { ...state, todos: [...todos, { id, title: action.title, done: false }] };\n    }\n    case "toggle":\n      return { ...state, todos: todos.map(t => (t.id === action.id ? { ...t, done: !t.done } : t)) };\n    case "remove":\n      return { ...state, todos: todos.filter(t => t.id !== action.id) };\n    default:\n      return state;\n  }\n}','変え方が1か所に集まり、画面なしで確かめられます。そのまま、Reactの useReducer の考え方につながります。');
p('f2-5b','似た処理を1つにまとめ続けた結果です。レビューで何と伝える?','function show(item, isCart, isOrder, withTax, compact) { … }','使い方ごとに分け、共通の小さな部分だけを共有する',[
 ['引数の順番を、五十音順にする','読みにくさは変わりません。'],['引数をもう1つ足して、対応する','組み合わせが増え、直すのがさらに怖くなります。']],
 'true / false の引数が5つ。組み合わせは何通りでしょう。','「たまたま似ている」ものを1つにすると、片方だけ変えたいときに困ります。変わる理由が違うなら、分けておきます。');
k('f2-5b','1つの関数に、計算と文章作りが混ざっています。`calcTotal(items)`(合計の数)と `receipt(items)`(文)の2つに分けましょう。`receipt` は `calcTotal` を使い、`"豆 x2 / 茶 x1 / 合計 2500円"` の形にします。0件なら `"カートは空です"` です。','function receipt(items) {\n  let text = "";\n  let total = 0;\n  for (const i of items) {\n    text += i.name + " x" + i.count + " / ";\n    total += i.price * i.count;\n  }\n  return text + "合計 " + total + "円";\n}',[
 ['calcTotal だけを使える','calcTotal([{name:"豆",price:900,count:2},{name:"茶",price:700,count:1}])','2500'],['0件の合計','calcTotal([])','0'],['文を作る','receipt([{name:"豆",price:900,count:2},{name:"茶",price:700,count:1}])','"豆 x2 / 茶 x1 / 合計 2500円"'],['0件の文','receipt([])','"カートは空です"']],
 '`calcTotal` は reduce で。`receipt` は、`items.map(…)` で作った配列の最後に合計を足して、`join(" / ")` でつなげます。',
 'function calcTotal(items) {\n  return items.reduce((sum, i) => sum + i.price * i.count, 0);\n}\nfunction receipt(items) {\n  if (items.length === 0) return "カートは空です";\n  const lines = items.map(i => `${i.name} x${i.count}`);\n  return [...lines, `合計 ${calcTotal(items)}円`].join(" / ");\n}','お金の計算だけを取り出せたので、テストも使い回しもしやすくなりました。');

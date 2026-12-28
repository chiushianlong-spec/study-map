// レッスン。書き方は app.js の lessonHtml() を参照(## 見出し / - 箇条書き / ! 注意 / ? 考えてみよう / = その答え / * 覚えること)
lesson('b4-1a', `Excelのような表を思い浮かべてください。行と列があって、データが並んでいます。データベースも似ていますが、何百万行あってもすぐに探せて、たくさんの人が同時に使っても壊れません。

**データベース(DB)**は、大量のデータを安全にしまい、すばやく取り出す仕組みです。表(**テーブル**)の形で持つものを、リレーショナルDBと言います。横1行が1件、縦の列が項目です。

DBに頼むための言葉が**SQL**です。

\`\`\`
books
 id | title    | price
  1 | 海の本   | 900
  2 | 山の本   | 1200
\`\`\`

## 4つの命令
\`\`\`
SELECT title, price FROM books;                       -- 読む
INSERT INTO books (title, price) VALUES ('空の本', 700); -- 足す
UPDATE books SET price = 1000 WHERE id = 1;           -- 変える
DELETE FROM books WHERE id = 2;                       -- 消す
\`\`\`

- \`SELECT\` の後ろは**列**の名前、\`FROM\` の後ろはテーブルの名前
- \`*\` は「全部の列」。試すときは便利だが、アプリでは必要な列だけを書く
- 文字は**シングルクォート** \`' '\` で囲む

## WHERE は「どの行を」
UPDATE と DELETE で \`WHERE\` を書き忘れると、条件なし、つまり**全部の行**が対象になります。確認の画面は出ません。

安全な手順は、先に SELECT で見ることです。
\`\`\`
SELECT * FROM books WHERE id = 1;   -- 狙った行だけ出るか
UPDATE books SET price = 1000 WHERE id = 1;
\`\`\`

## すぐに試すには
ブラウザで動く「SQLite の練習サイト」を検索すると、何も入れずに試せます。自分のPCなら、「DB Browser for SQLite」という無料のアプリが、表を目で見られて便利です。

まず表を作り、データを入れます。
\`\`\`
CREATE TABLE books (
  id    INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  price INTEGER NOT NULL
);
INSERT INTO books (title, price) VALUES ('海の本', 900), ('山の本', 1200);
\`\`\`

## 4つの命令を1つずつ読む
~ SELECT title, price :: title と price の列を見せて
~ FROM books :: books の表から
~ INSERT INTO books (title, price) :: books の、この2つの列に
~ VALUES ('空の本', 700) :: この値を入れる。順番をそろえる
~ UPDATE books :: books を変える
~ SET price = 1000 :: price を1000にする
~ WHERE id = 1 :: id が1の行だけ
~ DELETE FROM books WHERE id = 2 :: id が2の行を消す

\`id\` を書かずに INSERT すると、番号は自動でつきます。

## 書き方の決まり
- 命令は大文字、名前は小文字で書くことが多い(小文字でも動く)
- 1つの命令の終わりに \`;\`
- 文字は \`' '\`。\`" "\` は、列の名前などに使う別の意味になる
- \`--\` から後ろは、説明

## 実行すると、どう変わる?
\`\`\`
UPDATE books SET price = 1000 WHERE id = 1;

前:  1 | 海の本 | 900      後:  1 | 海の本 | 1000
     2 | 山の本 | 1200          2 | 山の本 | 1200
\`\`\`

\`WHERE\` がなければ、2行とも1000になります。

## 2つを同時に変える
\`\`\`
UPDATE books SET title = '夏の海の本', price = 950 WHERE id = 1;
\`\`\`
カンマで並べます。\`AND\` ではありません。

## やってみよう
1. books の表を作り、好きな本を3冊入れる
2. 1冊の値段を変える
3. 1冊を消して、\`SELECT * FROM books;\` で確かめる

## 実務ではここまで見る
本番のデータを変えるときの、手順を身につけます。
\`\`\`
SELECT id, status FROM orders WHERE status = 'waiting' AND created_at < '2026-01-01';
BEGIN;
UPDATE orders SET status = 'canceled'
WHERE status = 'waiting' AND created_at < '2026-01-01';
-- 変わった件数を見る。思った数なら
COMMIT;      -- 違ったら ROLLBACK;
\`\`\`
先に**同じ条件の SELECT** で件数と中身を見る。変えた件数が同じかを確かめてから、決定します。

- \`INSERT … ON CONFLICT (id) DO UPDATE\` で、「あれば変える、なければ足す」を1つでできる
- \`RETURNING *\` で、変わった行をその場で受け取れる
- 同じ \`UPDATE\` を2回動かしても大丈夫な条件にしておくと、途中で止まっても安心

! \`DELETE FROM books;\` は、テーブルの中身をすべて消します。末尾まで読んでから実行しましょう。

? 「山の本」の題名を「高い山の本」に直すSQLは?
= \`UPDATE books SET title = '高い山の本' WHERE id = 2;\` です。

* 読む SELECT、足す INSERT、変える UPDATE、消す DELETE
* UPDATE と DELETE には WHERE`);
lesson('b4-1b', `図書館で「1000円より安くて、新しい順に、10冊だけ」と頼むように、SQLでは条件を細かく伝えられます。全部を持ってきてから選ぶより、頼む時点でしぼるほうが、ずっと速くなります。

SELECT に条件を足して、ほしい行だけを、ほしい順に取り出します。

\`\`\`
SELECT title, price
FROM books
WHERE price < 1000
ORDER BY price ASC
LIMIT 5;
\`\`\`

「1000円未満を、安い順に、5件」です。

- \`WHERE\`:しぼる。\`AND\`、\`OR\` でつなげる
- \`ORDER BY 列 ASC\`:小さい順(ASC は省略できる)
- \`ORDER BY 列 DESC\`:大きい順
- \`LIMIT 数\`:その件数まで

**書く順番が決まっています**:WHERE → GROUP BY → ORDER BY → LIMIT。

\`<\` は未満、\`<=\` は以下です。境目の数を含むかどうかに注意します。

## 集計
- \`COUNT(*)\` 件数、\`SUM(列)\` 合計、\`AVG(列)\` 平均、\`MAX\` / \`MIN\` 最大と最小

\`GROUP BY\` は、「同じ値のものを1つの山にまとめる」命令です。

\`\`\`
visits
 day | shop | people
 月  | 東店 | 30
 月  | 西店 | 20
 火  | 東店 | 10

SELECT shop, SUM(people) FROM visits GROUP BY shop;

 東店 | 40
 西店 | 20
\`\`\`

shop は東店と西店の2種類なので、山は2つ、結果も2行です。**結果の行数=種類の数**になります。

## 1つずつ読む
~ SELECT title, price :: 出す列
~ FROM books :: どの表から
~ WHERE price < 1000 :: 1000円より安いものだけ
~ ORDER BY price ASC :: 値段の、小さい順に
~ LIMIT 5; :: 5件まで

「どの表の → どの行を → どの順で → 何件」と読みます。

## WHERE の書き方いろいろ
\`\`\`
WHERE price >= 500 AND price <= 1000    -- 両方
WHERE price BETWEEN 500 AND 1000        -- 上と同じ意味
WHERE author = '森' OR author = '林'     -- どちらか
WHERE author IN ('森', '林')             -- 上と同じ意味
WHERE title LIKE '海%'                   -- 「海」で始まる
WHERE title LIKE '%海%'                  -- 「海」を含む
WHERE memo IS NULL                       -- 空のもの
\`\`\`

SQLでは、「同じ」は \`=\` 1つです。JavaScriptの \`===\` と違うので注意しましょう。

AND と OR を混ぜるときは、カッコをつけると安全です。
\`\`\`
WHERE price < 1000 AND (author = '森' OR author = '林')
\`\`\`

## GROUP BY を、手で動かす
\`\`\`
visits
 月 | 東店 | 30
 月 | 西店 | 20
 火 | 東店 | 10
\`\`\`
1. shop が同じものを、山にする → 東店の山(30、10)、西店の山(20)
2. 山ごとに、people を足す → 40、20
3. 山1つを、1行にする

SELECT に書けるのは、**山の名前**(shop)と、**山ごとの計算**(SUM など)です。\`day\` を書くと、「東店の山には月と火があって、どちらを出せばいい?」となり、エラーになります。

## 名前をつける、山をしぼる
\`\`\`
SELECT shop, SUM(people) AS total
FROM visits
GROUP BY shop
HAVING SUM(people) >= 30
ORDER BY total DESC;
\`\`\`

~ AS total :: 計算した列に、名前をつける
~ HAVING :: 山にしたあとで、しぼる。WHERE は山にする前

## やってみよう
1. visits の表を作り、上のデータを入れる
2. 曜日ごとの合計を出す
3. 一番人が多かった1行だけを出す(ORDER BY と LIMIT)

## 実務ではここまで見る
集計で、まちがいやすい点です。
- \`COUNT(*)\` は行の数、\`COUNT(phone)\` は **NULLでない**数
- \`AVG\` や \`SUM\` は NULL を無視する。1件もないと、結果は0ではなく **NULL**。\`COALESCE(SUM(x), 0)\` とする
- \`= NULL\` は、いつも当てはまらない。\`IS NULL\` を使う
- \`status <> 'done'\` は、status が NULL の行を**含まない**
- \`NOT IN (…)\` の中に NULL が1つでもあると、1件も返らない。\`NOT EXISTS\` が安全

1日の売上を出すときは、**どの国の1日か**を決めます。
\`\`\`
SELECT (created_at AT TIME ZONE 'Asia/Tokyo')::date AS day, SUM(total)
FROM orders GROUP BY day ORDER BY day;
\`\`\`

! \`WHERE name = NULL\` は、エラーにはなりませんが、1行も出てきません。空かどうかは \`IS NULL\` で調べます。

? 上の表で \`GROUP BY day\` にすると、何行?
= 2行です。月(50)と火(10)の2種類です。

* WHERE → ORDER BY → LIMIT の順
* 大きい順は DESC
* GROUP BY の結果は、種類の数だけ`);
lesson('b4-1c', `「飼い主の表」と「ペットの表」を別々に持っていると、「はるさんのペットの名前」は、2つの表を見比べないとわかりません。その見比べを、データベースにしてもらうのが JOIN です。

データは、テーブルを分けてしまいます。使うときに、つながりをもとに**横につなげる**のが JOIN です。

\`\`\`
owners            pets
 id | name        id | owner_id | name
  1 | はる         1 |        1 | ポチ
  2 | なつ         2 |        1 | タマ
  3 | あき         3 |        3 | ハナ
\`\`\`

\`pets.owner_id\` が、飼い主の id を指しています。

## INNER JOIN:両方にあるものだけ
\`\`\`
SELECT owners.name, pets.name
FROM owners
INNER JOIN pets ON pets.owner_id = owners.id;

 はる | ポチ
 はる | タマ
 あき | ハナ
\`\`\`

\`ON\` の後ろが、つなげる条件です。
- はるは2匹いるので**2行**出る
- なつはペットがいないので**出ない**

結果の行数は、「条件に合う組がいくつあるか」です。1つずつ線で結んで、線の数を数えるとまちがえません。

## LEFT JOIN:左は全部残す
\`\`\`
SELECT owners.name, pets.name
FROM owners
LEFT JOIN pets ON pets.owner_id = owners.id;

 はる | ポチ
 はる | タマ
 なつ | NULL
 あき | ハナ
\`\`\`

\`FROM\` に書いたほう(左)は、相手がいなくても残り、空いた所が NULL になります。

## 試すための準備
\`\`\`
CREATE TABLE owners (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE pets (id INTEGER PRIMARY KEY, owner_id INTEGER, name TEXT);
INSERT INTO owners VALUES (1, 'はる'), (2, 'なつ'), (3, 'あき');
INSERT INTO pets VALUES (1, 1, 'ポチ'), (2, 1, 'タマ'), (3, 3, 'ハナ');
\`\`\`

## 1つずつ読む
~ SELECT owners.name, pets.name :: 両方の表に name があるので、「表.列」で区別する
~ FROM owners :: まず、飼い主の表を置く
~ INNER JOIN pets :: ペットの表を、横につなげる
~ ON pets.owner_id = owners.id :: つなげる条件。「ペットの飼い主番号と、飼い主の番号が同じ」

## 手で動かしてみる
飼い主を1人ずつ見て、合うペットを探します。
\`\`\`
はる(id 1)→ owner_id が 1 → ポチ、タマ → 2行
なつ(id 2)→ owner_id が 2 → いない     → INNER なら0行、LEFT なら NULL で1行
あき(id 3)→ owner_id が 3 → ハナ       → 1行
\`\`\`
INNER は 2+0+1=3行、LEFT は 2+1+1=4行です。

## 短い名前をつける
\`\`\`
SELECT o.name AS owner, p.name AS pet
FROM owners AS o
JOIN pets AS p ON p.owner_id = o.id
WHERE o.name = 'はる'
ORDER BY p.name;
\`\`\`

~ owners AS o :: この命令の中だけ、o と呼ぶ
~ JOIN :: INNER を省いたもの。意味は同じ

つなげたあとは、1つの表のように、WHERE や ORDER BY が使えます。

## 飼い主ごとの、ペットの数
\`\`\`
SELECT o.name, COUNT(p.id) AS pets
FROM owners AS o
LEFT JOIN pets AS p ON p.owner_id = o.id
GROUP BY o.id, o.name;

 はる | 2
 なつ | 0
 あき | 1
\`\`\`

\`COUNT(p.id)\` は、NULL を数えません。\`COUNT(*)\` だと行そのものを数えるので、なつが1になってしまいます。

## 選び方
- 相手がいるものだけ見たい → INNER JOIN
- 相手がいなくても、全員を出したい → LEFT JOIN

## やってみよう
1. 上の準備をして、INNER と LEFT の結果を見比べる
2. なつのペットを1匹足し、もう一度見る
3. ペットを飼っていない人だけを出す

## 実務ではここまで見る
JOIN で一番多い事故は、**行が増えて、合計が倍になる**ことです。
\`\`\`
SELECT o.id, SUM(o.total)
FROM orders o
JOIN items i ON i.order_id = o.id     -- 商品が3つなら、注文が3行に増える
GROUP BY o.id;                        -- total が3倍に
\`\`\`
1対多をつないだら、「1」のほうの数を足してはいけません。先に別々に集計してから、つなぎます。

- LEFT JOIN の右側の条件を \`WHERE\` に書くと、**ない行が消えて** INNER と同じになる。\`ON\` に書く
- 件数が思ったより多いとき、\`DISTINCT\` でごまかさず、なぜ増えたかを調べる

「注文のない会員」を探すなら、\`WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id)\` が、読みやすく安全です。

! ON を忘れたり、条件をまちがえたりすると、行が何倍にも増えます。「多すぎる」と思ったら ON を見ます。

? ペットを飼っていない人だけを探すには?
= LEFT JOIN したあと、\`WHERE pets.id IS NULL\` でしぼります。

* INNER は両方にあるものだけ、LEFT は左を全部残す
* 行数は、合う組の数`);
lesson('b4-2a', `学校で、出席番号があると、同じ名前の人がいても区別できますね。表の1行1行にも、そうした番号をつけます。そして、別の表からその番号を指すことで、表どうしがつながります。

## 主キー
行を1つに決めるための番号です。普通は \`id\` で、重ならず、空にもなりません。同じ名前の人が2人いても、id で区別できます。

## 外部キー
**別のテーブルの主キーを指す**列です。

\`\`\`
CREATE TABLE owners (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE pets (
  id       INTEGER PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES owners(id),
  name     TEXT NOT NULL,
  born_on  DATE
);
\`\`\`

\`REFERENCES owners(id)\` で、「owner_id は owners の id を指す」とDBに教えます。すると、いない飼い主の番号を入れようとしたとき、DBが断ってくれます。

\`NOT NULL\` は、空を許さないという決まりです。

## データ型の選び方
- 数えたり計算したりする → 整数(\`INTEGER\`)
- お金 → 整数(円)か \`DECIMAL\`。小数の \`FLOAT\` は、わずかな誤差が出る
- 文字 → \`TEXT\` や \`VARCHAR(長さ)\`
- はい・いいえ → \`BOOLEAN\`
- 日付、日時 → \`DATE\`、\`TIMESTAMP\`

**数字に見えても、計算しないものは文字列**です。電話番号、郵便番号、会員番号など。数値にすると、先頭の 0 が消えてしまいます。

\`\`\`
console.log(Number("0123"));
=> 123
\`\`\`

## 図で見る
\`\`\`
owners                      pets
┌────┬──────┐      ┌────┬──────────┬──────┐
│ id │ name │      │ id │ owner_id │ name │
├────┼──────┤      ├────┼──────────┼──────┤
│ 1  │ はる │◀─────│ 1  │    1     │ ポチ │
│ 3  │ あき │◀─────│ 3  │    3     │ ハナ │
└────┴──────┘      └────┴──────────┴──────┘
  主キー                      外部キー
\`\`\`

## CREATE TABLE を1つずつ読む
~ CREATE TABLE pets ( … ); :: pets という表を作る
~ id INTEGER PRIMARY KEY :: id という列。整数で、主キー
~ owner_id INTEGER NOT NULL :: 整数で、必ず入れる
~ REFERENCES owners(id) :: owners の id にある番号だけ
~ born_on DATE :: 日付。NOT NULL がないので、わからなければ空でよい

1行に1つの列を、「名前 → 型 → 決まり」の順に書きます。

## 決まり(制約)の種類
- \`NOT NULL\`:空はだめ
- \`UNIQUE\`:重なってはだめ(メールアドレスなど)
- \`DEFAULT 0\`:書かなければ、この値
- \`CHECK (price >= 0)\`:条件に合わないとだめ

\`\`\`
CREATE TABLE members (
  id         INTEGER PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  points     INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

アプリにまちがいがあっても、おかしなデータはデータベースが断ってくれます。**最後の砦**です。

## 番号を自動でつける
PostgreSQL では、こう書くと自動で増えていきます。
\`\`\`
id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY
\`\`\`
書き方は、データベースの種類で少し違います。

## 親を消したら、子はどうなる?
飼い主を消そうとしても、ペットがいれば断られます。一緒に消したいなら、\`REFERENCES owners(id) ON DELETE CASCADE\` と書きます。便利ですが、思わぬものまで消えることがあるので、慎重に使います。

SQLite では、最初は外部キーの確認が止まっています。\`PRAGMA foreign_keys = ON;\` で動かします。

## やってみよう
1. owners と pets を作る
2. いない飼い主の番号で INSERT して、エラーを読む
3. 本のレビューの表に、どんな列と型が必要か書き出す

## 実務ではここまで見る
列を決めるときの、実務の目安です。
- お金:整数か \`NUMERIC\`。\`FLOAT\` は使わない
- 時刻:\`TIMESTAMPTZ\`(時差つき)。日付だけなら \`DATE\`
- 決まった選択肢:文字の列と \`CHECK (status IN (…))\`
- \`NOT NULL\` を基本にし、空を許すほうに理由をつける
- 作った時刻、変えた時刻の列は、最初から入れておく

主キーは、連番か UUID か。連番は小さく速いが、\`/orders/1024\` から**注文の数を推測される**。外に見せる番号だけ別にする、という方法もあります。

メールアドレスや電話番号を主キーにしてはいけません。変わるからです。

PostgreSQL の外部キーには、**インデックスが自動ではつきません**。親を消すときや JOIN が遅いときは、ここを確かめます。

! 日付を文字列で入れると、\`2026/1/5\` と \`2026-01-05\` が混ざり、並べ替えも計算もできなくなります。

? 「〒060-0001」を入れる列は、何型?
= 文字列です。先頭の 0 やハイフンが大事で、計算もしません。

* 主キーは自分の番号、外部キーは相手の番号
* 計算しない番号は、文字列`);
lesson('b4-2b', `アプリを作り始めるとき、最初に悩むのが「どんな表を作ればいい?」です。登場するものどうしが「1対多」か「多対多」かを見分けられれば、表の形は自然に決まります。

テーブルどうしの関係には、形があります。

## 1対多
1人の飼い主が、何匹もペットを飼う。1匹の飼い主は1人。

外部キーは「**多**」の側に置きます。\`pets\` に \`owner_id\` を1つ。これで足ります。

逆に、owners に「ペット1、ペット2、ペット3…」と列を作ると、4匹目で困ってしまいます。

## 多対多
生徒は、いくつもの部活に入れる。部活にも、何人もの生徒がいる。

どちらに外部キーを置いても、1つしか入りません。そこで、**間に表**を作ります。

\`\`\`
students          clubs            members(中間テーブル)
 id | name        id | name        student_id | club_id
  1 | はる         1 | 茶道                1 | 1
  2 | なつ         2 | 陸上                1 | 2
                                           2 | 2
\`\`\`

1行が「だれが、どこに入っているか」の**1組**です。はるは2つに、なつは1つに入っています。増えるのは行だけで、列は増えません。

組に関する情報(入部した日、役職など)も、この表に置けます。

中間テーブルでは、2つの列の**組**を主キーにすると、同じ組の二重登録を防げます。

## 見分け方:両側から聞く
飼い主とペットなら、
1. 「1人の飼い主に、ペットは何匹?」→ 何匹も
2. 「1匹のペットに、飼い主は何人?」→ 1人

片方だけ「何人も」なら1対多です。

生徒と部活なら、
1. 「1人の生徒が、いくつ入れる?」→ いくつも
2. 「1つの部活に、何人いる?」→ 何人も

両方「いくつも」なら多対多で、間の表が必要です。

## 練習
- ブログの記事とコメント → 1つの記事にコメントは何個も、1つのコメントは1つの記事 → 1対多(comments に article_id)
- 記事とタグ → 両方いくつも → 多対多(間に article_tags)
- 人とパスポート → 1対1(片方に、もう片方の番号を置けばよい)

## 中間テーブルを作る
\`\`\`
CREATE TABLE members (
  student_id INTEGER NOT NULL REFERENCES students(id),
  club_id    INTEGER NOT NULL REFERENCES clubs(id),
  joined_on  DATE,
  PRIMARY KEY (student_id, club_id)
);
\`\`\`

~ student_id と club_id :: 2つの外部キー。左右の表を結ぶ橋
~ joined_on :: 組についての情報
~ PRIMARY KEY (student_id, club_id) :: 2つの組み合わせで、重ならない

## 使ってみる
「はるの入っている部活」は、2回 JOIN します。
\`\`\`
SELECT clubs.name
FROM members
JOIN clubs    ON clubs.id = members.club_id
JOIN students ON students.id = members.student_id
WHERE students.name = 'はる';

 茶道
 陸上
\`\`\`

入部、退部は、members の行を足したり消したりするだけです。
\`\`\`
INSERT INTO members (student_id, club_id) VALUES (2, 1);
DELETE FROM members WHERE student_id = 1 AND club_id = 2;
\`\`\`

## 図にしておく
設計するときは、四角と線で書いてみます。「多」の側に印をつけます。
\`\`\`
students ──< members >── clubs
\`\`\`
\`<\` の開いているほうが「多」です。このような図を**ER図**と言います。

## やってみよう
料理のレシピのアプリを考えます。
1. 「レシピ」「材料」「作った人」の関係を、両側から聞いて決める
2. 必要な表と、外部キーを書き出す
3. 「材料の量(200g など)」は、どの表に置く?(ヒント:レシピと材料の組についての情報です)

## 実務ではここまで見る
中間テーブルは、育ちます。
\`\`\`
CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  joined_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  role       TEXT NOT NULL DEFAULT 'member',
  PRIMARY KEY (student_id, course_id)
);
\`\`\`
~ PRIMARY KEY (2つ) :: 同じ組を、2回入れられない

「いつ」「どんな役で」のような、**組み合わせについての情報**は、ここに置きます。そう気づくと、「申込」「所属」のような名前のある、1つの大事なテーブルになります。

仕様を聞くときの質問です。「1人が、同じものに2回入ることはありますか?」「やめたあと、また入れますか?」「前の記録は残しますか?」。答えで、主キーが変わります。

! 1つの列に \`"茶道,陸上"\` とカンマで詰めこむと、検索も集計もとても面倒になります。

? 「映画」と「出演者」の関係は?
= 多対多です。1本に何人も出て、1人が何本にも出ます。間に \`castings\` のような表を作ります。

* 1対多は「多」の側に外部キー
* 多対多は、間に表を作る`);
lesson('b4-2c', `友だちの住所を、年賀状のリスト、誕生日のリスト、連絡網の3か所に書いていたら、引っ越しのたびに3か所を直すことになります。1か所だけ忘れると、どれが正しいのかわからなくなりますね。

**正規化**は、同じ情報を何か所にも書かないように、テーブルを分けることです。

## 分ける前
\`\`\`
rentals
 id | shop_name | shop_tel      | item
  1 | 東店      | 03-1111-0000  | 自転車
  2 | 東店      | 03-1111-0000  | テント
  3 | 西店      | 06-2222-0000  | 自転車
\`\`\`

東店の電話番号が変わったら、東店の行を**全部**直します。1つでも直し忘れると、どちらが正しいのかわからなくなります。また、貸出が1件もない店は、登録もできません。

## 分けた後
\`\`\`
shops                         rentals
 id | name | tel              id | shop_id | item
  1 | 東店 | 03-1111-0000      1 |       1 | 自転車
  2 | 西店 | 06-2222-0000      2 |       1 | テント
                               3 |       2 | 自転車
\`\`\`

電話番号は1か所だけです。必要なときに JOIN でつなげます。

目安は「**この情報は、だれ(何)のもの?**」と考えることです。電話番号は、貸出ではなく店のものなので、店の表に置きます。

## 同じに見えて、別の情報
「商品の今の値段」と「**そのとき売った値段**」は、最初は同じ数字でも、意味が違います。注文の表に売ったときの値段がないと、商品を値上げした瞬間に、去年の売り上げまで変わってしまいます。

これは重複ではなく、残すべき記録です。

## 困ることが3つある
分ける前の \`rentals\` では、
1. **変えるとき**:東店の電話を、2行とも直さないといけない
2. **足すとき**:貸出のない新しい店を、登録できない
3. **消すとき**:西店の貸出を消すと、西店の電話番号まで消える

表を分けると、3つとも解決します。

## 分ける手順
1. 同じ値がくり返し出ている列を探す → shop_name、shop_tel
2. 「それは何についての情報?」と聞く → 店について
3. 店の表を作り、番号をつける
4. 元の表には、番号だけを残す(shop_id)

## 元の形に戻して見る
\`\`\`
SELECT rentals.id, shops.name, shops.tel, rentals.item
FROM rentals
JOIN shops ON shops.id = rentals.shop_id;
\`\`\`
分けても、見るときは1つにつなげられます。

## 1つのマスに、1つの値
\`\`\`
× id | name | tags
   1 | カレー | '辛い,夏,簡単'

○ recipe_tags
   recipe_id | tag
   1         | 辛い
   1         | 夏
   1         | 簡単
\`\`\`
左だと、「夏のレシピ」を探すのも、「夏」だけを消すのも大変です。

## 注文の値段の例
\`\`\`
items                     order_items
 id | name   | price      order_id | item_id | price | count
  5 | カップ | 1200              9 |       5 |  1000 |     2
\`\`\`

今は1200円ですが、9番の注文のときは1000円でした。だから、注文のほうにも price を持ちます。「**あとから変わっても、変えてはいけないもの**」は写しておく、と覚えましょう。

## 練習
次の表を、分けてみましょう。
\`\`\`
lessons
 id | teacher | teacher_mail | subject
  1 | 森先生  | mori@…       | 算数
  2 | 森先生  | mori@…       | 理科
\`\`\`

teachers(id、name、mail)と、lessons(id、teacher_id、subject)に分けられます。

## やってみよう
1. 自分の持っている表(家計簿など)で、くり返し出てくる言葉を探す
2. 分けるなら、どんな表になるか書いてみる

## 実務ではここまで見る
正規化のあと、わざと持つものもあります。
- **その時の値**:注文の時の単価、送り先の住所。あとで商品の値段が変わっても、過去の注文は変わってはいけない
- **集計の結果**:いいねの数など。読む回数がとても多いとき

集計を持つなら、同じトランザクションで直すか、定期に数え直します。「ずれるかもしれない」と考えて、直す方法を用意しておきます。

\`tags = "a,b,c"\` のように1つのマスに並べると、\`a\` を持つものを探す、数える、名前を変える、が全部難しくなります。

一方で、形が決まっていない設定などは、\`JSONB\` の列に入れるのも現実的です。よく探す項目だけは、普通の列にします。

! 何でも分ければよいわけではありません。分けすぎると、毎回たくさんの JOIN が必要になります。

? 注文に「届け先の住所」をコピーして残すのは、よいこと?
= よいことです。お客さんが引っ越しても、「あのとき、どこへ送ったか」は変わってはいけない記録だからです。

* 同じ情報は1か所だけに書く
* 「そのときの値」は、別の情報として残す`);
lesson('b4-3a', `辞書で「さくら」を引くとき、1ページ目から順にめくる人はいません。あいうえお順に並んでいるので、見当をつけて開けます。データベースにも、この「並んだ目次」を作ってあげます。

100万行のテーブルから、ある1人を探すとします。印がなければ、DBは**先頭から全部**見ていきます。

**インデックス**は、探すための目印です。電話帳が名前の順に並んでいるから、すぐに引けるのと同じです。

\`\`\`
CREATE INDEX idx_users_email ON users (email);
\`\`\`

これで \`WHERE email = …\` が速くなります。アプリのSQLを書きかえる必要はありません。DBが、使えるときに使ってくれます。

## つけるとよい列
- \`WHERE\` でよく探す列
- \`JOIN\` の \`ON\` に使う列(外部キー)
- \`ORDER BY\` でよく並べる列

主キーには、最初からついています。

## 全部につけない理由
目印も、別のデータです。行を足したり変えたりするたびに、**目印のほうも直さないと**いけません。10個つければ、1回の書き込みで10個の目印を直すことになります。場所もとります。

- 読む:速くなる
- 書く:少し遅くなる

だから、必要な列だけにします。行が数百件なら、なくても十分に速いです。

## どれくらい違う?
100万行から1人を探すとき、
\`\`\`
目次なし:多ければ 1,000,000 行を見る
目次あり:約 20 回の比較で見つかる
\`\`\`

半分ずつしぼっていくからです。100万を半分、また半分…と20回くり返すと、1になります。

## 1つずつ読む
~ CREATE INDEX :: 目次を作る
~ idx_users_email :: 目次の名前。「表_列」がわかるようにつける
~ ON users (email) :: users の、email の列について

いらなくなったら \`DROP INDEX idx_users_email;\` で消せます。データそのものは消えません。

## 使われているか確かめる
SQLの前に \`EXPLAIN\` をつけると、「どうやって探すか」を教えてくれます。
\`\`\`
EXPLAIN SELECT * FROM users WHERE email = 'hana@example.com';

目次なし: Seq Scan on users          ← 先頭から全部
目次あり: Index Scan using idx_users_email   ← 目次を使う
\`\`\`
(PostgreSQL の例です。行が少ないと、目次があっても全部見るほうを選ぶことがあります)

## 2つの列の目次
\`\`\`
CREATE INDEX idx_orders_customer_date ON orders (customer_id, ordered_at);
\`\`\`
「この客の注文を、新しい順に」のような検索に効きます。電話帳が「名字 → 名前」の順に並んでいるのと同じで、**左の列から**使います。ordered_at だけで探すときには、あまり役に立ちません。

## 重ならないことも守れる
\`\`\`
CREATE UNIQUE INDEX idx_users_email ON users (email);
\`\`\`
同じメールアドレスの2人目を、断ってくれます。

## つける順番の考え方
1. まず、つけずに作る
2. 遅い画面が出てきたら、そのSQLを調べる
3. WHERE や ON の列に、目次をつける
4. もう一度測って、速くなったか確かめる

外部キーの列は、JOIN でよく使うので、最初からつけておいてもよいでしょう。

## やってみよう
次のSQLを速くするには、どの列に目次をつけますか?
1. \`SELECT * FROM posts WHERE user_id = 8;\`
2. \`SELECT * FROM posts ORDER BY created_at DESC LIMIT 20;\`

(1は user_id、2は created_at)

## 実務ではここまで見る
仕事では、「足す」だけでなく「**使われているか**」まで見ます。くわしい調べ方は「遅いSQLを直す」で学びます。
- \`(a, b)\` の目次は、\`a\` だけの検索にも効く。\`a\` だけの目次は要らなくなる
- 種類が少ない列(true / false)だけでは、あまり効かない。**一部だけの目次**が効くことがある

\`\`\`
CREATE INDEX idx_orders_waiting ON orders (created_at) WHERE status = 'waiting';
\`\`\`
~ WHERE status = 'waiting' :: 待っている注文だけの、小さな目次

- 「重なってはいけない」は、\`UNIQUE\` のインデックスで守る。アプリの確認だけでは、同時に来たとき防げない
- 消した印を使うなら、\`UNIQUE (email) WHERE deleted_at IS NULL\` とすると、退会した人のメールでもう一度登録できる

! \`LIKE '%花%'\` のような「途中に含む」検索では、普通のインデックスはあまり役に立ちません。電話帳で「名前の途中に"田"がつく人」を探すようなものです。

? 注文の表で「ある客の注文一覧」をよく表示します。どの列につける?
= \`customer_id\` です。WHERE でよく使う外部キーだからです。

* 全部を見なくても探せる目印
* 読むのは速く、書くのは遅くなる`);
lesson('b4-3b', `銀行の振り込みを考えてみましょう。Aさんの口座から引いて、Bさんの口座に足す。もし、引いたところで停電したら? お金が消えてしまいます。そうならないための仕組みです。

**トランザクション**は、いくつかの操作を「**全部やるか、全部やらないか**」の1組にする仕組みです。

ポイントで商品を交換する処理を考えます。
1. ポイントを 500 減らす
2. 交換の記録を作る

1のあとにサーバーが止まったら、ポイントだけが減って、商品は届きません。1組にしておけば、途中で止まったとき、1もなかったことになります。

\`\`\`
BEGIN;
UPDATE members SET points = points - 500 WHERE id = 3;
INSERT INTO exchanges (member_id, item) VALUES (3, 'タオル');
COMMIT;
\`\`\`

- \`BEGIN\`:ここから1組
- \`COMMIT\`:全部うまくいった。**確定**
- \`ROLLBACK\`:だめだった。BEGIN の前まで**戻す**

下書きにたとえると、BEGIN で下書きを始め、COMMIT で清書、ROLLBACK で下書きを捨てる、という感じです。清書するまで、ほかの人には見えません。

## プログラムからの形
\`\`\`
try {
  await db.query("BEGIN");
  // いくつかの操作
  await db.query("COMMIT");
} catch (e) {
  await db.query("ROLLBACK");
  throw e;
}
\`\`\`

## うまくいったときと、途中で止まったとき
\`\`\`
うまくいった            途中で失敗した
BEGIN                   BEGIN
ポイントを減らす ○      ポイントを減らす ○
記録を作る ○           記録を作る ×(エラー)
COMMIT → 両方が確定     ROLLBACK → 減らしたのも、なかったことに
\`\`\`

## 1つずつ読む
~ BEGIN; :: ここから1組。まだ確定しない
~ points = points - 500 :: 今のポイントから500を引いた値にする
~ INSERT INTO exchanges … :: 交換の記録を足す
~ COMMIT; :: まとめて確定する

## プログラムの例を、もう少しくわしく
\`\`\`
const client = await pool.connect();
try {
  await client.query("BEGIN");
  const r = await client.query(
    "UPDATE members SET points = points - 500 WHERE id = $1 AND points >= 500",
    [memberId]
  );
  if (r.rowCount === 0) throw new Error("ポイントが足りません");
  await client.query("INSERT INTO exchanges (member_id, item) VALUES ($1, $2)", [memberId, item]);
  await client.query("COMMIT");
} catch (e) {
  await client.query("ROLLBACK");
  throw e;
} finally {
  client.release();
}
\`\`\`

~ pool.connect() :: 接続を1本借りる。1組の操作は、**同じ接続**でしないといけない
~ AND points >= 500 :: 足りるときだけ減らす
~ r.rowCount === 0 :: 変わった行がない=足りなかった
~ client.release() :: 借りた接続を、必ず返す

\`db.query\` が毎回別の接続を使うもの(プール)だと、BEGIN と UPDATE が別々の接続になり、1組になりません。

## 必要な場面、いらない場面
- 必要:注文と在庫を減らす、送る側と受け取る側、親と子を一緒に作る
- いらない:1つの表に1行足すだけ、読むだけ

「**途中で止まったら、つじつまが合わなくなるか?**」と考えます。

## ORM なら
多くのORMに、専用の書き方があります。Prisma の例です。
\`\`\`
await prisma.$transaction(async (tx) => {
  await tx.member.update({ … });
  await tx.exchange.create({ … });
});
\`\`\`
中でエラーが起きると、自動で ROLLBACK されます。

## やってみよう
1. members の表を作り、\`BEGIN;\` のあとにポイントを減らす
2. \`SELECT\` で減っているのを見てから、\`ROLLBACK;\` する
3. もう一度 \`SELECT\` して、戻っているのを確かめる

## 実務ではここまで見る
囲む範囲は、**短く**します。中で外のAPIを呼ばない、使う人の操作を待たない、が基本です。

トランザクションで守られるのは「全部か、何もなしか」です。**同時に来た人どうしのずれ**は、それだけでは防げません。条件つきの UPDATE や \`FOR UPDATE\` を使います(「同時更新とロック」で学びます)。

\`\`\`
const client = await pool.connect();
try {
  await client.query("BEGIN");
  …
  await client.query("COMMIT");
} catch (e) {
  await client.query("ROLLBACK");
  throw e;
} finally {
  client.release();
}
\`\`\`
\`throw e\` を忘れると、失敗したのに「成功」と返します。\`release\` を忘れると、いつか接続がなくなって全部止まります。毎回書かず、\`withTransaction(async (client) => { … })\` という関数に包みます。

COMMIT のあとに送るメールは、送れなくても注文は残ります。確実に送りたいなら、「送るメール」も同じトランザクションでDBに書き、別の処理が送る方法があります。

! COMMIT したあとは、ROLLBACK では戻せません。

? ブログの記事を1つ保存するだけの処理に、必要?
= SQLが1つだけなら、書かなくても大丈夫です。1つのSQLは、それだけで「全部か、なしか」になります。

* 全部成功か、全部なかったことに
* 確定は COMMIT、取り消しは ROLLBACK`);
lesson('b4-3c', `自分のPCで10件のデータなら、一瞬で表示されます。公開して1000件になったら、開くのに10秒。コードは変えていないのに。その原因で、とても多いのがこの問題です。

**N+1問題**は、気づかないうちにSQLを大量に実行してしまう、よくある失敗です。

買い物で考えます。10品を買うのに、1品ごとに家と店を往復したら大変です。メモにまとめて、1回で買うほうが早いですね。

## 起きる形
\`\`\`
const teams = await getTeams();              // 1回
for (const t of teams) {
  t.members = await getMembersOf(t.id);      // チームの数だけ
}
\`\`\`

チームが30なら、1 + 30 = 31回です。最初の1回と、N件分で **N+1**(1+N)と呼びます。

開発中はデータが少ないので、気づきません。本番で件数が増えて、急に遅くなります。

## 直し方:まとめて取る
1つは JOIN です。
\`\`\`
SELECT teams.name, members.name
FROM teams LEFT JOIN members ON members.team_id = teams.id;
\`\`\`

もう1つは、id をまとめて渡す方法です。
\`\`\`
SELECT * FROM members WHERE team_id IN (1, 2, 3, 4);
\`\`\`
こちらは合計2回です。取ってきたあと、プログラムの中でチームごとに分けます。

ORMなら、「関連するものも一緒に」という指定(Prismaの \`include\` など)で、まとめて取ってくれます。

## 何が起きているかを見る
チームが3つのとき、データベースにはこう届いています。
\`\`\`
SELECT * FROM teams;                          -- 1回目
SELECT * FROM members WHERE team_id = 1;      -- 2回目
SELECT * FROM members WHERE team_id = 2;      -- 3回目
SELECT * FROM members WHERE team_id = 3;      -- 4回目
\`\`\`

1回に5ミリ秒かかるとすると、
\`\`\`
チーム 3 → 4回     →  0.02秒
チーム 1000 → 1001回 →  約5秒
\`\`\`
1つ1つは速くても、回数で遅くなります。

## 直したコード(まとめて取る)
\`\`\`
const teams = await getTeams();
const ids = teams.map(t => t.id);
const members = await db.query(
  "SELECT * FROM members WHERE team_id = ANY($1)", [ids]
);

for (const t of teams) {
  t.members = members.rows.filter(m => m.team_id === t.id);
}
\`\`\`

~ teams.map(t => t.id) :: 番号だけを集める。[1, 2, 3]
~ team_id = ANY($1) :: この中のどれか、という意味(PostgreSQL の書き方)
~ 繰り返しの中 :: もう await がない。手元のデータから選ぶだけ

## グループ分けを1回で
チームが多いときは、先に分けておくと、もっと速くなります。
\`\`\`
const members = [
  { name: "はる", team_id: 1 },
  { name: "なつ", team_id: 2 },
  { name: "あき", team_id: 1 },
];
const byTeam = {};
for (const m of members) {
  (byTeam[m.team_id] ??= []).push(m.name);
}
console.log(byTeam);
=> { '1': [ 'はる', 'あき' ], '2': [ 'なつ' ] }
\`\`\`

\`??=\` は「まだなければ、右の値を入れる」です。

## 見つけ方
1. ORM やデータベースの設定で、実行されたSQLを表示する
2. 画面を1回開く
3. 同じ形のSQLが、番号だけ変えてずらっと並んでいないか見る

## ORM での例
\`\`\`
// N+1 になる
const teams = await prisma.team.findMany();
for (const t of teams) {
  t.members = await prisma.member.findMany({ where: { teamId: t.id } });
}

// まとめて取る
const teams = await prisma.team.findMany({ include: { members: true } });
\`\`\`

## 似た問題:APIでも起きる
画面から、1件ごとに \`fetch\` をくり返すのも同じです。一覧のAPIに、必要な情報を最初から入れておきましょう。

## やってみよう
1. 自分のコードで、\`for\` の中の \`await\` を探す
2. それは、まとめて頼めるものか考える
3. 100件のデータを入れて、直す前と後の時間を比べる

## 実務ではここまで見る
開発中に気づける仕組みを入れておきます。
- 1つのお願いで動いたSQLの**数**をログに出す。一覧なのに100を超えたら、あやしい
- テストで「10件でも100件でも、SQLの数が同じ」を確かめる

直しすぎにも注意します。何でも1回の大きな JOIN にすると、行がかけ算で増えます。\`WHERE id = ANY($1)\` で2回に分けるほうが、速くて読みやすいことが多いです。

\`\`\`
const ids = [...new Set(posts.map(p => p.user_id))];
const { rows } = await db.query("SELECT id, name FROM users WHERE id = ANY($1)", [ids]);
const byId = new Map(rows.map(u => [u.id, u]));
\`\`\`
0件のとき \`ids\` は空です。\`IN ()\` はエラーになるので、\`= ANY\` か、先に帰す形にします。

! 目印は「**繰り返しの中に、DBへの await がある**」ことです。見つけたら、外に出せないか考えます。

? 商品が200件の一覧で、1件ごとに店の名前を取りに行っていました。SQLは何回?
= 201回です。最初の一覧の1回と、200回です。

* 1 + N 回になっていないかを見る
* JOIN か IN (…) で、まとめて取る`);
lesson('b4-4a', `ここまでは、練習用のサイトやアプリでSQLを試してきました。自分のサーバーのプログラムから使うために、本格的なデータベースを自分のPCで動かしてみましょう。

PostgreSQLなどのDBは、手元のPCでも動かせます。よく使われるのが**Docker**です(詳しくは「インフラ」で学びます)。

\`\`\`
docker run --name mydb -e POSTGRES_PASSWORD=secret \\
  -p 5432:5432 -v mydata:/var/lib/postgresql/data -d postgres:17
\`\`\`

- \`postgres:17\`:使うDBと、その版
- \`-p 5432:5432\`:PCの5432番の窓口を、コンテナにつなぐ
- \`-v mydata:…\`:データを、コンテナの外(**ボリューム**)に残す
- \`-d\`:裏で動かす

## Dockerのいいところ
- PCに直接入れないので、いらなくなったら消すだけ
- 本番と**同じ版**を用意できる
- プロジェクトごとに、別の版を使える

コンテナは使い捨ての入れ物です。ボリュームがないと、コンテナを消したときに**データも消えます**。

## 接続に必要なもの
\`\`\`
postgres://hana:secret@db.example.com:5432/library
\`\`\`

左から順に、
- \`hana\`:ユーザー名、\`secret\`:パスワード
- \`db.example.com\`:ホスト(どこにある?)
- \`5432\`:ポート(どの窓口?)
- \`library\`:DBの名前

この1行に秘密が入っているので、コードではなく \`.env\` に置きます。

## 2つの始め方
- **SQLite**:ファイル1つで動く。準備がいらない。まず試すならこれ
- **PostgreSQL**:仕事でよく使われる。Docker で動かすのが簡単

## docker run を1つずつ読む
先に「Docker Desktop」を入れて、起動しておきます。
~ docker run :: 箱(コンテナ)を1つ動かす
~ --name mydb :: 箱の名前
~ -e POSTGRES_PASSWORD=secret :: 環境変数を渡す。ここではパスワード
~ -p 5432:5432 :: 左が自分のPC、右が箱の中の窓口
~ -v mydata:/var/lib/postgresql/data :: データを、箱の外の mydata に残す
~ -d :: 裏で動かし続ける
~ postgres:17 :: 使うイメージと版

## 中に入って、確かめる
\`\`\`
docker exec -it mydb psql -U postgres
\`\`\`
\`\`\`
postgres=# SELECT 1 + 1;
postgres=# \\dt        ← 表の一覧
postgres=# \\q         ← 終わる
\`\`\`

## 止める、また動かす
\`\`\`
docker stop mydb
docker start mydb
docker ps -a
\`\`\`
\`docker run\` は、最初の1回だけです。2回目からは \`start\` です。

## Node.js からつなぐ
\`\`\`
npm install pg
\`\`\`
\`\`\`
# .env
DATABASE_URL=postgres://postgres:secret@localhost:5432/postgres
\`\`\`
\`\`\`
import pg from "pg";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const r = await pool.query("SELECT 1 + 1 AS answer");
console.log(r.rows);   // [ { answer: 2 } ]
await pool.end();
\`\`\`

~ new pg.Pool( … ) :: 接続をいくつか用意しておく入れ物
~ r.rows :: 結果の行の配列
~ pool.end() :: 使い終わったら閉じる。サーバーなら、ずっと開いたままでよい

## よくあるエラー
- \`ECONNREFUSED\` → 動いていないか、ポートがちがう。\`docker ps\` を見る
- \`password authentication failed\` → パスワードがちがう
- \`database "library" does not exist\` → その名前のDBを、まだ作っていない
- \`relation "books" does not exist\` → 表がない。作り忘れか、別のDBにつながっている
- \`port is already allocated\` → 5432番を、もう別のものが使っている

## やってみよう
1. PostgreSQL を動かし、中に入って books の表を作る
2. Node.js から \`SELECT\` して、表示する
3. \`docker stop\` と \`docker start\` のあとも、データが残っているか見る

## 実務ではここまで見る
手元のDBは、**いつでも作り直せる**ようにします。
\`\`\`
npm run db:reset   # 消す → マイグレーション → 見本データ
\`\`\`
新しい人が1つの命令で始められ、「自分のDBだけおかしい」もすぐ直せます。

- 見本データには、困る例も入れる:長い名前、0件の人、退会した人、とても古い日付
- **本番のデータを、手元に写さない**。個人情報が、守りの弱い所に広がる
- 本番と同じ種類、同じ版を使う。SQLite で開発して PostgreSQL で動かすと、日付や大文字小文字の扱いで困る
- つなぐ先を、画面やプロンプトの色で見分けられるようにする。本番と思わず消す事故を防ぐ

! 「接続を拒否された(ECONNREFUSED)」と出たら、DBが動いているか、ポートの番号が合っているかを見ます。パスワードのまちがいなら、別のメッセージになります。

? \`mysql://app:pw@localhost:3306/blog\` のDB名は?
= \`blog\` です。最後の \`/\` の後ろです。

* Dockerなら、同じ版をすぐ用意して、すぐ消せる
* 接続にはホスト・ポート・ユーザー・パスワード・DB名`);
lesson('b4-4b', `SQLを文字で書くと、列の名前を打ちまちがえても、動かすまで気づけません。いつものJavaScriptの書き方で頼めて、まちがいも教えてくれるのが ORM です。

**ORM**は、プログラムの書き方とSQLの間に立つ**通訳**です。JavaScriptなら Prisma や Drizzle が有名です。

\`\`\`
// SQL
SELECT * FROM books WHERE price <= 1000 ORDER BY title;

// Prisma
await prisma.book.findMany({
  where: { price: { lte: 1000 } },
  orderBy: { title: "asc" },
});
\`\`\`

- \`lte\`:以下(less than or equal)、\`lt\`:未満
- \`gte\`:以上(greater than or equal)、\`gt\`:より大きい

1件作るなら \`create\`、変えるなら \`update\`、消すなら \`delete\` です。

## いいところ
- 列の名前の打ちまちがいを、型が教えてくれる
- 結果が、最初からオブジェクトになっている
- 値を安全な形で渡してくれる

## それでもSQLを学ぶ理由
通訳が、いつも最善の訳をするとは限りません。
- 「なぜか遅い」 → 実際のSQLを見ると、N+1 だった
- 複雑な集計 → SQLで書いたほうが早い

Prismaなら \`new PrismaClient({ log: ["query"] })\` で、作られたSQLを表示できます。ときどき見て、「これを頼んだのか」と確かめるくせをつけると、とても力がつきます。

## 名前の意味
ORM は Object-Relational Mapping の略です。「オブジェクト」と「リレーショナルDBの表」を対応づける、という意味です。
\`\`\`
表 books の1行     ⇔  { id: 1, title: "海の本", price: 900 }
\`\`\`

## 1つずつ読む
~ prisma.book :: books の表について
~ .findMany({ … }) :: 条件に合うものを、全部取る
~ where: { price: { lte: 1000 } } :: WHERE price <= 1000
~ orderBy: { title: "asc" } :: ORDER BY title
~ await :: 結果は、オブジェクトの配列

## 表の形を書いておく
Prisma では、\`schema.prisma\` というファイルに、表の形を書きます。
\`\`\`
model Book {
  id     Int     @id @default(autoincrement())
  title  String
  price  Int
  memo   String?
}
\`\`\`

~ Int と String :: 整数と文字
~ @id :: 主キー
~ @default(autoincrement()) :: 番号を自動で増やす
~ String? :: なくてもよい。TypeScript と同じ \`?\`

このファイルから、型と、データベースの表の両方が作られます。

## CRUD を並べる
\`\`\`
await prisma.book.create({ data: { title: "空の本", price: 700 } });
await prisma.book.findUnique({ where: { id: 1 } });
await prisma.book.update({ where: { id: 1 }, data: { price: 1000 } });
await prisma.book.delete({ where: { id: 2 } });
\`\`\`

SQLの4つの命令と、1つずつ対応しています。

## どれを使えばいい?
- **Prisma**:説明が多く、始めやすい
- **Drizzle**:SQLに近い書き方。SQLの勉強にもなる
- **そのままSQL**(pg など):仕組みがよくわかる

最初に少しSQLをそのまま書き、面倒さを感じてからORMを使うと、ありがたみも、中で何をしているかもわかります。

## 複雑なものは、SQLで書ける
\`\`\`
const rows = await prisma.$queryRaw\`
  SELECT shop, SUM(people) AS total FROM visits GROUP BY shop
\`;
\`\`\`
この書き方なら、\`\${ }\` で入れた値は、安全な形で渡されます。

## やってみよう
次のSQLを、Prisma の形にしてみましょう。
1. \`SELECT * FROM books WHERE price < 500;\`
2. \`INSERT INTO books (title, price) VALUES ('森の本', 800);\`

(1は \`findMany({ where: { price: { lt: 500 } } })\`、2は \`create({ data: { title: "森の本", price: 800 } })\`)

## 実務ではここまで見る
ORMを使うときも、**どんなSQLが出ているか**を見る習慣をつけます。
\`\`\`
const prisma = new PrismaClient({ log: ["query"] });
\`\`\`
- 一覧で \`include\` を重ねると、使わない列まで大量に取る。\`select\` で必要なものだけにする
- 繰り返しの中の \`findUnique\` は、N+1の合図
- \`update\` の前に \`findUnique\` で確かめる形は、同時に来ると破れる。\`updateMany\` の条件に入れ、\`count\` を見る

\`\`\`
const r = await prisma.item.updateMany({
  where: { id, stock: { gte: n } },
  data: { stock: { decrement: n } },
});
if (r.count === 0) throw new AppError(409, "在庫が足りません");
\`\`\`

集計や複雑な検索は、SQLをそのまま書くほうが読みやすいこともあります。そのときも、値は必ず別に渡します。

! ORMを使っても、インデックスやテーブル設計のことは、自分で考えます。通訳は、設計まではしてくれません。

? \`where: { stock: { gt: 0 } }\` は、SQLだと?
= \`WHERE stock > 0\` です。gt は「より大きい」です。

* ORMは、プログラムの書き方でDBを使う通訳
* 作られたSQLを読めると、遅い原因に気づける`);
lesson('b4-4c', `コードの変更は、Gitで仲間に伝わります。では、「表に列を足した」という変更は? データベースの中身はGitに入りません。だから、変更を**ファイルにして**伝えます。

開発を続けると、「会員に電話番号の列を足したい」のように、テーブルの形が変わります。手元のDBに直接 \`ALTER TABLE\` を打つと、本番や、ほかの人のDBは古いままです。

**マイグレーション**は、形の変更を**ファイルに残して**、順番に実行する仕組みです。DBの形の、Gitのようなものです。

\`\`\`
migrations/
  001_create_members.sql
  002_add_tel_to_members.sql
  003_create_exchanges.sql
\`\`\`
\`\`\`
-- 002_add_tel_to_members.sql
ALTER TABLE members ADD COLUMN tel TEXT;
\`\`\`

DBには「どこまで実行したか」の記録が残ります。新しい人は001から全部、本番はまだの分だけを実行して、**みんな同じ形**になります。

## 実行済みのファイルは、書きかえない
本番で002を実行したあと、まちがいに気づいたとします。002を書きかえても、本番は「002は済んだ」と思っているので、もう実行しません。手元と本番の形がずれてしまいます。

そこで、直すための**新しいファイル**を足します。日記を消しゴムで直すのではなく、次のページに訂正を書くイメージです。

まだ自分の手元でしか実行していないなら、作り直しても大丈夫です。

## もし、なかったら
1. あなたが手元のDBに \`tel\` の列を足して、それを使うコードを書いた
2. push して、本番に公開した
3. 本番のDBには \`tel\` がない → \`column "tel" does not exist\` で、サイトが止まった

コードと、DBの形は、いつも**一緒に**変わる必要があります。

## 1つずつ読む
~ 001_、002_ :: 実行する順番
~ create_members :: 何をするか、わかる名前
~ ALTER TABLE members :: members の表の形を変える
~ ADD COLUMN tel TEXT :: tel という文字の列を足す

DBの中には、済んだものの記録があります。
\`\`\`
migrations(DBの中の表)
 001_create_members        済み
 002_add_tel_to_members    済み
\`\`\`
003 があれば、003 だけを実行します。

## Prisma での流れ
1. \`schema.prisma\` を書きかえる(\`tel String?\` を足す)
2. \`npx prisma migrate dev --name add_tel\`
   - SQLのファイルが作られ、手元のDBに実行される
3. できたファイルを、コードと**一緒に** commit する
4. 本番では \`npx prisma migrate deploy\` で、まだの分だけ実行する

## 列を足すときの注意
すでに100人の会員がいる表に、\`NOT NULL\` の列を足そうとすると、「今いる100人の値は?」と断られます。
\`\`\`
ALTER TABLE members ADD COLUMN rank TEXT NOT NULL DEFAULT 'normal';
\`\`\`
\`DEFAULT\` で最初の値を決めるか、空を許すようにします。

## 直したいとき
\`\`\`
002_add_tel_to_members.sql       ← 触らない
003_rename_tel_to_phone.sql      ← 新しく足す
\`\`\`
\`\`\`
ALTER TABLE members RENAME COLUMN tel TO phone;
\`\`\`

## 安全に列をなくす順番
公開中のアプリでは、使っている列を急に消すと止まります。
1. その列を使わないコードを、先に公開する
2. 問題がないのを確かめる
3. あとから、列を消すマイグレーションを実行する

## やってみよう
1. \`migrations\` フォルダを作り、001 と 002 を自分で書く
2. 空のDBに、順番に実行する
3. まちがいを直す 003 を足す

## 実務ではここまで見る
大きな表での変更は、「止めずにテーブルを変える」で学びます。まずは、毎回の確認です。
- できたSQLを**目で読む**。名前を変えたつもりが、\`DROP\` と \`ADD\` になっていて、データが消えることがある
- 1つのファイルに、1つの目的
- main に入ったものは書きかえず、直す分を新しく足す
- 2人が同時に作ると、順番がぶつかる。取り込む前に、まっさらなDBで全部を通す

CIで「空のDBに、最初から最後まで当てる」を動かしておくと、新しい人が始められない、という事態を防げます。

データの直し(全員の区分を計算し直すなど)は、形の変更と分けます。時間がかかり、やり直しも必要になるからです。

! 列を消すマイグレーションは、中のデータも消えます。本番で実行する前に、バックアップを取ります。

? 新しくチームに入った人のDBは空です。どうする?
= マイグレーションを最初から順に実行します。全員と同じ形になります。

* 形の変更を、順番にファイルに残す
* 実行済みを直すときは、新しいファイルを足す`);
lesson('b4-5a', `ここまで学んできた表の形のデータベースのほかにも、いろいろな形のものがあります。名前をよく聞くので、「何が違って、いつ使うのか」だけ知っておきましょう。今すぐ使えなくても大丈夫です。

表の形ではないDBを、まとめて**NoSQL**と言います。いくつか種類があります。

- **ドキュメント型**(MongoDB など):JSONのような形で、1件ずつしまう
- **キーと値**(Redis など):名前と値の組。とても速い

\`\`\`
// ドキュメント型の例:形が違っていても、一緒に入る
{ "name": "Tシャツ", "size": "M", "color": "白" }
{ "name": "コーヒー豆", "grams": 200, "origin": "ケニア" }
\`\`\`

## リレーショナルとの違い
- リレーショナル:先に列を決める。決まりを**DBが**守らせる。JOIN が得意
- ドキュメント型:項目がばらばらでも入る。決まりを守らせるのは、おもに**アプリ側**

書類にたとえると、前者は決まった用紙、後者は自由なノートです。ノートは気楽ですが、書き忘れにだれも気づいてくれません。

## 選び方
データどうしの**関係**が多い、お金や在庫のように**まちがえられない** → リレーショナル(PostgreSQL、MySQL)。

ほとんどのアプリはこちらで作れます。迷ったら、リレーショナルから始めましょう。PostgreSQLには、JSONをそのまま入れられる型もあります。

## 同じデータを、2つの形で
注文1件を、しまってみます。

リレーショナル:3つの表に分ける
\`\`\`
orders       1 | はる | 2026-05-01
order_items  1 | カップ | 2
order_items  1 | 皿    | 1
\`\`\`

ドキュメント型:1つにまとめる
\`\`\`
{
  "_id": 1,
  "customer": "はる",
  "date": "2026-05-01",
  "items": [
    { "name": "カップ", "count": 2 },
    { "name": "皿", "count": 1 }
  ]
}
\`\`\`

下は、JOIN なしで1回で取り出せます。一方、「カップが全部で何個売れたか」のように、注文をまたいで調べるのは、上のほうが得意です。

## 名前の対応
- テーブル ⇔ コレクション
- 行 ⇔ ドキュメント
- 列 ⇔ フィールド

## 頼み方の例(MongoDB)
\`\`\`
await db.collection("orders").find({ customer: "はる" }).toArray();
await db.collection("orders").insertOne({ customer: "なつ", items: [] });
\`\`\`
SQLではなく、オブジェクトで条件を伝えます。

## キーと値の例(Redis)
\`\`\`
SET ranking:today "[…]" EX 60
GET ranking:today
\`\`\`
「この名前で、これを60秒だけ覚えておいて」。とても速いので、一時的に置いておくものに向いています。あとの「キャッシュ」のレッスンで、くわしく出てきます。

## ほかの種類
- 検索専用(Elasticsearch など):文章から言葉を探す
- 時系列:センサーの値のように、時間順にたまり続けるもの

大きなサービスでは、リレーショナルを中心に、得意な所だけほかのものを組み合わせます。

## 迷ったときの質問
1. 「だれの」「どの」という、つながりが多い? → リレーショナル
2. まちがいが許されない(お金、在庫)? → リレーショナル
3. 1件ごとに形がまるで違う? → ドキュメント型も候補
4. すぐ消えてもよく、とにかく速く? → Redis など

## やってみよう
次のものに、どれが向いているか考えましょう。
1. 病院の予約
2. サイトの「今見ている人の数」
3. アプリごとに項目の違う、設定の保存

## 実務ではここまで見る
選ぶときは、「**どう読むか**」から考えます。
- 後から、いろいろな条件で探したい、まとめたい → PostgreSQL
- 決まった読み方だけ、とても大量 → DynamoDB など
- すぐ消えてよい、速さが命 → Redis
- 文章の検索 → 検索用の仕組み(まず PostgreSQL の機能で足りるかを見る)

「大きくなるかもしれないから」で、最初から複数を組み合わせると、**2つのデータがずれる**問題をかかえます。1つのDBでかなりの規模まで動きます。困ってから足すほうが、安全です。

書いた直後に読むと、まだ古いことがある仕組み(結果整合性)もあります。お金や在庫のように、ずれて困るものに向くかを確かめます。

! 「NoSQLのほうが新しいから、よい」ではありません。向き不向きの違いです。

? 図書館の「本・会員・貸出」を管理するなら?
= リレーショナルDBです。「だれが、どの本を借りているか」という関係が中心だからです。

* ドキュメント型は、項目が違うデータも入れやすい
* 関係が多いデータやお金は、リレーショナル`);
lesson('b4-5b', `スマホをなくして、写真が全部消えた。考えただけでつらいですね。サービスのデータなら、使っている人全員の分です。「もしも」の日のために、写しを取っておきます。

DBは壊れることがあります。機械の故障だけでなく、\`WHERE\` を忘れた DELETE のような、人のまちがいもあります。

- **バックアップ**:写しを取っておくこと
- **リストア**:写しから元に戻すこと

\`\`\`
pg_dump library > backup.sql        # 写しを取る
psql library_test < backup.sql      # 別のDBに戻してみる
\`\`\`

## 一番大事なのは、戻す練習
「毎日取っていたのに、いざというとき、ファイルが空だった」という話は珍しくありません。避難訓練と同じで、**一度戻してみて**、初めて使えるとわかります。手順も書いておきます。

置き場所は、DBとは**別の場所**にします。同じ機械の中だと、一緒に壊れます。

## どこまで戻れる?
写しは、取った瞬間のものです。それよりあとの変更は入っていません。

たとえば、毎週日曜に取っていて、水曜に壊れたら、戻せるのは日曜の状態まで。3日分が失われます。

だから、間隔は「**どこまでなら、失ってもよいか**」から決めます。お店の注文なら1日分でも困るので、もっと短く取るか、変更を記録し続ける仕組みを使います。

## 1つずつ読む
~ pg_dump library :: library というDBの中身を、全部SQLとして書き出す
~ > backup.sql :: 画面に出すかわりに、ファイルに入れる
~ psql library_test :: library_test という**別の**DBに
~ < backup.sql :: ファイルの中身を流し込む

できた \`backup.sql\` を開くと、\`CREATE TABLE\` や、データが並んでいます。表を一から作り直す、手順書のようなものです。

## 名前に日付をつける
\`\`\`
pg_dump library > backup-2026-05-01.sql
\`\`\`
同じ名前にすると、前のものが消えてしまいます。

## 戻す練習の手順
1. 練習用の、空のDBを作る
2. そこへ戻す
3. 件数を、元のDBと比べる(\`SELECT COUNT(*) FROM members;\`)
4. かかった時間を書いておく(本番で「あと何分で直ります」と言えるように)
5. 手順をファイルに残す

**本番のDBに向けて練習しない**よう、つなぐ先を必ず確かめます。

## どこまで失うか、いつ直るか
2つの数字で考えます。
- どこまで失ってよい?:1日に1回なら、最大で1日分
- いつまでに直す?:戻すのに2時間かかるなら、2時間は止まる

個人のブログなら1日1回で十分かもしれません。お店の注文なら、数分前まで戻せる仕組みが必要です。

## 自分でしなくてもよい方法
Supabase や AWS の RDS など、データベースを貸してくれるサービスには、自動でバックアップを取る機能があります。無料の範囲では、ついていないこともあるので、確かめておきましょう。

## バックアップにも秘密が入っている
中身は、会員の情報そのものです。だれでも見られる場所に置いたり、GitHubに載せたりしてはいけません。\`.gitignore\` に \`*.sql\` を足すときは、マイグレーションのファイルまで無視しないように、場所を分けます。

## 3つ目の写し
よく言われるのが「3-2-1」です。写しを**3つ**、**2種類**の場所に、そのうち**1つ**は離れた所に置きます。

## やってみよう
1. 練習用のDBを \`pg_dump\` で書き出し、中を見る(SQLite なら、ファイルをコピーするだけ)
2. 表を1つ消す
3. 別のDBに戻して、データがあるのを確かめる

## 実務ではここまで見る
「取っている」と「**戻せる**」は別です。仕事では、日を決めて実際に戻します。
\`\`\`
1. 別の場所に、昨日のバックアップを戻す
2. 件数、最新の日付、アプリが動くかを見る
3. かかった時間を書き残す
\`\`\`
決めておく数字は2つです。
- **どこまで失ってよいか**(1日分? 5分分?)→ 取る間隔が決まる
- **何時間で戻すか** → 戻す方法が決まる

- 本番と同じ場所、同じアカウントだけに置かない。乗っ取られると、一緒に消される
- 失敗したら通知が来るようにする。「3か月前から止まっていた」が、一番こわい
- まちがって消した1件を戻す手順も、考えておく。全部を昔に戻すわけにはいかない

! 消してはいけないデータを、まちがえて消しても、すぐに次のバックアップで上書きされると戻せません。何日分か残しておきます。

? 6時間ごと(0・6・12・18時)に取っています。17時に壊れたら、いつの状態に戻る?
= 12時です。最後に取った写しまでしか戻れません。

* 戻せるかどうかを、実際に試す
* 戻れるのは、最後に取った時点まで`);

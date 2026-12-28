{
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const pad = n => String(n).padStart(2, '0');
const day = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// ---- 地図のデータを引きやすい形にする ----
const PH = {}, UN = {}, UNITS = [], TOPIC = {}, Q = {};
for (const area of ROADMAP) for (const [id, name, span, goal, units] of area.phases) {
  PH[id] = {id, name, span, goal, area, units: units.map(([uid, uname, ts]) => {
    const u = {id: uid, name: uname, phase: id, topics: ts.map((n, i) => ({id: uid + 'abcdefgh'[i], name: n, unit: uid}))};
    u.topics.forEach(t => TOPIC[t.id] = t); UN[uid] = u; UNITS.push(u); return u;
  })};
}
for (const list of [...Object.values(QUIZ), ...Object.values(PRO)]) for (const x of list) Q[x.id] = x;
const qsOf = u => u.topics.flatMap(t => QUIZ[t.id] || []), proOf = u => u.topics.flatMap(t => PRO[t.id] || []);

// ---- 記録(単元ごとに1つ、学習記録は1件ごとに1つ) ----
let docs = {}, col = null, ready = false, local = false;
const LS = 'study-map';
const unitDoc = uid => docs['u-' + uid] || {learn: {}, res: {}};
const learn = t => unitDoc(t.unit).learn?.[t.id] || 0;
const res = q => unitDoc(TOPIC[q.t].unit).res?.[q.id]?.r;
const queue = {};
function note(t) { $('#note').innerHTML = t ? `<div class="note"><div class="w">${esc(t)}</div></div>` : ''; }
function save(id, body) { // body = null で削除
  if (body) docs[id] = body; else delete docs[id];
  if (local) { try { localStorage.setItem(LS, JSON.stringify(docs)); } catch { note('この画面では記録を保存できません。'); } return; }
  const go = async () => { const d = col.doc(id); body ? await d.set(body) : await d.delete(); };
  queue[id] = (queue[id] || Promise.resolve()).then(go)
    .catch(() => new Promise(r => setTimeout(r, 1500)).then(go))
    .then(() => note(''), () => note('保存できませんでした。通信を確かめて、もう一度操作してください。'));
}
function patch(uid, part) {
  const o = unitDoc(uid);
  save('u-' + uid, {learn: {...o.learn, ...part.learn}, res: {...o.res, ...part.res}});
}

// ---- 理解度の判定 ----
// ok = 全問ヒントなしで正解 / hint = ヒントありで正解 / miss = 答えを見た / part = 途中 / none = まだ
function state(t) {
  const list = QUIZ[t.id]; if (!list) return 'noquiz';
  const r = list.map(res);
  if (r.every(x => !x)) return 'none';
  if (r.includes('miss')) return 'miss';
  if (r.some(x => !x)) return 'part';
  return r.includes('hint') ? 'hint' : 'ok';
}
// 作品づくりや応募など、問題で確かめるものではない単元
const noTest = u => /^(f0|f7|b9|b1-4)/.test(u.id);
const LABEL = {ok: '理解できている', hint: 'あと少し', miss: '要復習', part: 'テスト途中', none: 'テストはまだ', noquiz: 'テストは準備中'};
const CLS = {part: 'none', noquiz: 'none'};
const stat = ts => ({n: ts.length, learned: ts.filter(t => learn(t) === 2).length, ok: ts.filter(t => state(t) === 'ok').length, quiz: ts.filter(t => QUIZ[t.id]).length});
// 実務テスト: 自力で全問正解した項目だけを数える
const proOk = t => !!PRO[t.id] && PRO[t.id].every(q => res(q) === 'ok');
const topicsOf = p => p.units.flatMap(u => u.topics);
const cleared = p => { const s = stat(topicsOf(p)); return s.quiz ? s.ok === s.quiz : s.learned === s.n; };
const started = p => topicsOf(p).some(t => learn(t) || !['none', 'noquiz'].includes(state(t)));
const reviewQs = () => Object.values(Q).filter(q => ['hint', 'miss'].includes(res(q)));

// ---- 地図 ----
const LAND = 'M40 128C30 74 84 34 146 38 196 40 214 18 262 30 318 42 338 88 326 136 316 190 268 214 212 210 164 208 140 226 98 214 58 202 46 170 40 128Z';
const PTS = [[82,170],[72,116],[112,76],[162,98],[140,150],[190,178],[240,156],[224,104],[262,66],[292,112]];
function isle(area) {
  const ps = area.phases.map(p => PH[p[0]]), pts = ps.length < 8 ? [0,1,2,3,5,6,8].map(i => PTS[i]) : PTS.slice(0, 9);
  const cur = ps.find(p => !cleared(p)), ci = cur ? ps.indexOf(cur) : ps.length - 1;
  const line = a => a.map((p, i) => (i ? 'L' : 'M') + p).join('');
  return `<svg viewBox="0 0 360 244" role="group" aria-label="${area.name}の地図">
  <path d="${LAND}" transform="translate(5 8)" fill="var(--brown)" opacity=".35"/><path d="${LAND}" fill="var(--land)" stroke="var(--brown)" stroke-width="2"/>
  ${[.86,.7,.52,.34].map(s => `<path d="${LAND}" transform="translate(${182 * (1 - s)} ${122 * (1 - s)}) scale(${s})" fill="none" stroke="var(--brown)" stroke-width="${1.2 / s}" opacity=".4"/>`).join('')}
  <path d="${line(pts)}" fill="none" stroke="var(--route)" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>
  ${ci ? `<path d="${line(pts.slice(0, ci + 1))}" fill="none" stroke="var(--route)" stroke-width="5" stroke-linejoin="round"/>` : ''}
  ${ps.map((p, i) => { const [x, y] = pts[i], c = cleared(p), s = started(p);
    return `<a href="#${p.id}" aria-label="フェーズ${i + 1} ${esc(p.name)}"><circle cx="${x}" cy="${y}" r="17" fill="var(--${c ? 'route' : 'land'})" stroke="var(--${c || s ? 'route' : 'brown'})" stroke-width="3.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" ${c ? 'style="fill:var(--on)"' : ''}>${i + 1}</text></a>`; }).join('')}
  <text x="180" y="240" text-anchor="middle">${area.name}</text></svg>`;
}
// 次にやること: まだ学んでいない項目ならレッスン、学んだ項目ならテスト
function nextStep() {
  // 「はじめの一歩」は、まだほかの単元に手をつけていない人にだけ案内する
  const fresh = !UNITS.some(u => !u.id.startsWith('f0') && u.topics.some(t => learn(t) || (QUIZ[t.id] || []).some(res)));
  // フェーズごとに、基礎(レッスンと確認テスト)→ 実務テスト の順で案内する
  let t;
  for (const p of Object.values(PH)) {
    if (t = topicsOf(p).find(t => fresh && t.id.startsWith('f0') ? !learn(t) : ['none', 'part'].includes(state(t)))) break;
    const u = p.units.find(u => proOf(u).some(q => !res(q)));
    if (u) return {phase: p.id, href: '#' + u.id, title: u.name + 'の実務テスト', go: 'この単元を開く'};
  }
  if (!t) return null;
  const read = LESSON[t.id] && ['none', 'noquiz'].includes(state(t)) && learn(t) < 2;
  return {t, phase: UN[t.unit].phase, read, href: '#' + (read ? t.id : t.unit), title: read ? t.name : UN[t.unit].name + 'の確認テスト', go: read ? 'レッスンを読む' : 'この単元を開く'};
}
let openPhase = null;
function viewMap() {
  const all = stat(Object.values(TOPIC)), nx = nextStep(), rv = reviewQs().length;
  const cur = openPhase || nx?.phase || 'f7';
  app.innerHTML = `<div class="hero" style="background:var(--sea)"><div class="w"><div class="top"><div>
   <h1 tabindex="-1">フルスタック学習地図</h1>
   <div class="fig"><div><b>${all.ok}<small> / ${all.quiz}</small></b><span>テストで理解を確認できた項目</span></div><div><b>${Object.values(TOPIC).filter(proOk).length}<small> / ${Object.keys(PRO).length}</small></b><span>実務テストまで確認できた項目</span></div><div><b>${all.learned}<small> / ${all.n}</small></b><span>学んだ項目</span></div></div></div>
   <div class="next"><p class="sub">次にやること</p>${nx
     ? `<h2>${esc(nx.title)}</h2><a class="btn go" href="${nx.href}">${nx.go}</a>`
     : rv ? `<h2>まちがえた${rv}問の復習</h2><a class="btn go" href="#review">復習を開く</a>` : `<h2>今あるテストは全部クリアです</h2><a class="btn go" href="#f7">作品づくりへ進む</a>`}</div></div>
   <div class="isles">${ROADMAP.map(isle).join('')}</div>
   <div class="key"><span><i class="d"></i>クリア</span><span><i></i>学習中</span><span><i class="n"></i>これから</span></div></div></div>
  <main class="w">${ROADMAP.map(a => `<section class="area"><h2>${a.name}</h2>${a.phases.map(([id], i) => {
    const p = PH[id], s = stat(topicsOf(p)), pro = topicsOf(p).filter(t => PRO[t.id]);
    return `<details id="p-${id}" ${id === cur ? 'open' : ''}><summary><span class="num ${cleared(p) ? 'd' : started(p) ? 'p' : ''}">${i + 1}</span><span><h3>${esc(p.name)}</h3><span class="sub">目安 ${p.span}${s.quiz ? '・テストあり' : ''}</span></span>
     <span class="m"><span class="bar" style="display:block"><i style="width:${s.learned / s.n * 100}%"></i><i style="width:${s.ok / s.n * 100}%"></i></span><span class="sub">学んだ ${s.learned}/${s.n}${s.quiz ? `・理解 ${s.ok}` : ''}${pro.length ? `・実務 ${pro.filter(proOk).length}` : ''}</span></span></summary>
     <div class="units"><p class="sub">目標:${esc(p.goal)}</p>${p.units.map(u => { const v = stat(u.topics);
       return `<a class="unit" href="#${u.id}"><span>${esc(u.name)}</span><span>${v.quiz ? `理解 ${v.ok}/${v.quiz}` : `学んだ ${v.learned}/${v.n}`}</span></a>`; }).join('')}</div></details>`; }).join('')}</section>`).join('')}
   <p class="sub">レッスンは全${Object.keys(LESSON).length}項目、確認テストは全${Object.values(QUIZ).flat().length}問、実務テストは全${Object.values(PRO).flat().length}問(うち自分でコードを書く問題${Object.values(PRO).flat().filter(q => q.tests).length}問)です。「はじめの一歩」・言語選び・就職準備は、できたら印をつける形です。</p></main>`;
}

// ---- 単元 ----
function viewUnit(u) {
  const qs = qsOf(u), first = u.topics.find(t => LESSON[t.id] && learn(t) < 2 && ['none', 'noquiz'].includes(state(t))), left = qs.filter(q => !res(q)), weak = qs.filter(q => ['hint', 'miss'].includes(res(q))), ps = proOf(u), pl = ps.filter(q => !res(q)), pw = ps.filter(q => ['hint', 'miss'].includes(res(q)));
  openPhase = u.phase;
  app.innerHTML = `<main class="w"><a class="back" href="#${u.phase}">← ${esc(PH[u.phase].name)}</a><h1 tabindex="-1">${esc(u.name)}</h1>
  <p class="sub" style="margin:10px 0 20px">${noTest(u) ? 'レッスンを読み、実際にやってみて、できたら印をつける単元です。' : 'レッスンを読んでから、テストで本当にわかっているか確かめます。'}</p>
  ${u.topics.map(t => { const s = state(t);
    return `<div class="topic"><div><h3>${esc(t.name)}</h3><span class="st ${CLS[s] || s}">${s === 'noquiz' && noTest(u) ? 'できたら「学んだ」に' : LABEL[s]}</span>${PRO[t.id] ? `<span class="sub">・実務 ${PRO[t.id].filter(q => res(q) === 'ok').length}/${PRO[t.id].length}</span>` : ''}${LESSON[t.id] ? `<br><a class="read" href="#${t.id}" aria-label="${esc(t.name)}のレッスンを読む">レッスンを読む</a>` : ''}</div>
    <div class="seg" role="group" aria-label="${esc(t.name)}の学習状況">${['まだ', '学習中', '学んだ'].map((l, i) => `<button data-learn="${t.id}" data-v="${i}" aria-pressed="${learn(t) === i}" ${ready ? '' : 'disabled'}>${l}</button>`).join('')}</div></div>`; }).join('')}
  <div class="acts">${!qs.length ? (first ? `<a class="btn go" href="#${first.id}">レッスンを${first === u.topics[0] ? '始める' : '続ける'}</a>` : '') :
    `${first ? `<a class="btn go" href="#${first.id}">レッスンを${first === u.topics[0] ? '始める' : '続ける'}</a>` : ''}
     ${left.length ? `<button ${first ? '' : 'class="go"'} data-start="left" ${ready ? '' : 'disabled'}>${left.length === qs.length ? 'テストを始める' : '続きから'}(${left.length}問)</button>` : ''}
     ${weak.length ? `<button ${left.length || first ? '' : 'class="go"'} data-start="weak">まちがえた問題だけ(${weak.length}問)</button>` : ''}
     ${left.length < qs.length ? `<button data-start="all">最初からやり直す(${qs.length}問)</button>` : ''}`}</div>
  ${ps.length ? `<section class="pro"><h2>実務テスト</h2><p>仕事で出会う場面の問題です。${ps.some(q => q.tests) ? '自分でコードを書いて動かす問題もあります。' : ''}確認テストのあとに解きましょう。</p><div class="acts">
   ${pl.length ? `<button ${left.length || weak.length ? '' : 'class="go"'} data-start="pl" ${ready ? '' : 'disabled'}>${pl.length === ps.length ? '実務テストを始める' : '続きから'}(${pl.length}問)</button>` : ''}
   ${pw.length ? `<button data-start="pw">まちがえた実務問題だけ(${pw.length}問)</button>` : ''}
   ${pl.length < ps.length ? `<button data-start="pa">実務テストをやり直す(${ps.length}問)</button>` : ''}</div></section>` : ''}</main>`;
  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => start({left, weak, all: qs, pl, pw, pa: ps}[b.dataset.start], '#' + u.id));
}

// ---- コードの色分け ----
// 色の種類: v 変数 / f 関数 / k 決まった言葉 / s 文字列 / n 数 / t タグ・型・部品 / c 説明(コメント)
const words = s => new Set(s.split(' '));
const KEY = words('const let var function return if else for of in while do break continue new class extends constructor this try catch finally throw async await import export from default typeof instanceof switch case type interface true false null undefined as super delete void');
const TYPES = words('string number boolean any unknown never void');
const TOOLS = words('console document window process localStorage JSON Math Object Array Promise Date Number String Boolean Error crypto location navigator event module');
const VOID = words('img input br meta link hr source');
const SQLKEY = /^(select|insert|into|values|update|set|delete|from|where|order|by|group|limit|offset|inner|left|join|on|as|and|or|not|null|is|in|like|create|table|index|primary|key|references|alter|add|column|begin|commit|rollback|asc|desc|integer|text|date|boolean|varchar|decimal|having|between|unique|default|check|timestamp|truncate|rename|to|exists|constraint)$/i;
const KIND = {v: '変数', f: '関数', k: '決まった言葉', s: '文字列', n: '数', t: 'タグ・型・部品', c: '説明(コメント)'};
function langOf(x) {
  if (/^(on:|server \{|upstream |location |services:|model |    services:|(GET|DELETE|POST) +\/)/m.test(x)) return '';
  if (/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|BEGIN|WHERE|TRUNCATE)\b/m.test(x) && !/\b(const|await|app\.)/.test(x)) return 'sql';
  if (/\b(const|let|function|import|export|await|return|console|interface|class) |=>|\bclass \w+ {|\btype \w+(<\w+>)? =|\w\.\w+\(|^\s*\w+\(.*\);?$|^if \(/m.test(x) && !/^(FROM |\$ |services:|on:)/m.test(x) && !/^\s*<(!DOCTYPE|script|form method|header|ul|ol|label|h1|a |button class="btn)/.test(x)) return 'js';
  if (/^\s*<\/?[a-zA-Z!]/.test(x)) return /=\{|\{\w/.test(x) ? 'jsx' : 'html';
  if (/^\s*[.#:@*a-z][^\n;=]*\{/m.test(x) && /[\w-]+\s*:\s*[^;{]+;|@/.test(x) || /^[a-z-]+:[^;]+;/.test(x.trim()) || /^[a-z-]+:\s*(\n\s*)?(repeat|clamp)\(/.test(x.trim())) return 'css';
  return /^\s*(\{|\/\/ [^\n]*\n\{|"\w+" *=|\?\?\? \w+ =|[\w.?]+;|price )/.test(x) ? 'js' : '';
}
// 文字を [種類, 文字] の並びに分ける。つなげると必ず元の文字に戻る
function tokens(src, lang) {
  const out = [], put = (k, x) => out.push([k, x]); let i = 0, m;
  const eat = re => { re.lastIndex = i; m = re.exec(src); if (m) i += m[0].length; return m && m[0]; };
  const STR = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y, NUM = /\d[\d.]*/y; let x;
  if (lang === 'sql' || lang === 'css') {
    while (i < src.length) {
      if (x = eat(lang === 'sql' ? /--[^\n]*/y : /\/\*[\s\S]*?\*\//y)) put('c', x);
      else if (x = eat(STR)) put('s', x);
      else if (lang === 'css' && (x = eat(/--[\w-]+/y))) put('v', x);
      else if (lang === 'css' && (x = eat(/#[0-9a-f]{3,8}\b(?=[^{]*[;}])/iy))) put('n', x);
      else if (lang === 'css' && (x = eat(/[.#:@]*[a-z*&][\w\-.:#> ]*(?=[^{};]*\{)/iy))) put(x[0] === '@' ? 'k' : 't', x);
      else if (x = eat(/\d[\d.]*(?:%|[a-z]+)?/y)) put('n', x);
      else if (x = eat(/[A-Za-z_][\w-]*/y)) {
        const call = src[i] === '(';
        put(lang === 'sql' ? SQLKEY.test(x) ? 'k' : call ? 'f' : '' : call ? 'f' : /^\s*:/.test(src.slice(i)) ? 'k' : '', x);
      }
      else put('', src[i++]);
    }
    return out;
  }
  const fns = new Set([...src.matchAll(/function\s+([\w$]+)|(?:const|let)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\([^()]*\)|[\w$]+)\s*=>/g)].map(a => a[1] || a[2]));
  const st = [{m: lang === 'js' ? 'js' : 'text', b: []}], html = lang === 'html';
  let prev = '', pk = ''; // 直前の意味のある文字と種類
  const go = (k, x) => { put(k, x); if (x.trim() && k !== 'c') { prev = x.trim(); pk = k; } };
  while (i < src.length) {
    const top = st[st.length - 1];
    if (x = eat(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/y)) { put('c', x); continue; }
    if ((top.m !== 'tag') && (top.m === 'text' || !/[\w$)\]]$/.test(prev) || pk === 'k') && (x = eat(/<\/?[A-Za-z][\w.]*|<\/?(?=>)/y))) {
      go('t', x); st.push({m: 'tag', end: x[1] === '/', leaf: VOID.has(x.slice(1)), b: []}); continue;
    }
    if (top.m === 'text') { if (!html && src[i] === '{') { go('', src[i++]); st.push({m: 'js', b: [], sub: true}); } else go('', eat(/[^<{]+/y) || src[i++]); continue; }
    if (top.m === 'tag') {
      if (x = eat(/\/?>/y)) { go('t', x); st.pop(); if (top.end) { if (st.length > 1 && st[st.length - 1].m === 'text') st.pop(); } else if (x === '>' && !top.leaf) st.push({m: 'text', b: []}); prev = '>'; pk = ''; }
      else if (x = eat(STR)) go('s', x);
      else if (src[i] === '{') { go('', src[i++]); st.push({m: 'js', b: [], sub: true}); }
      else go('', eat(/[\w-]+/y) || src[i++]);
      continue;
    }
    if (x = eat(/\/\/[^\n]*|\/\*[\s\S]*?\*\//y)) { put('c', x); continue; }
    if (x = eat(STR)) { go('s', x); continue; }
    if (src[i] === '`') { // `文字${式}文字`
      const t = eat(/`(?:\\.|\$\{(?:[^{}]|\{[^{}]*\})*\}|[^`\\])*`/y);
      if (t) { t.split(/(\$\{(?:[^{}]|\{[^{}]*\})*\})/).forEach((y, j) => { if (j % 2) { put('k', '${'); tokens(y.slice(2, -1), 'js').forEach(a => out.push(a)); put('k', '}'); } else if (y) put('s', y); }); prev = '`'; pk = 's'; continue; }
    }
    if (x = eat(NUM)) { go('n', x); continue; }
    if (x = eat(/[A-Za-z_$][\w$]*/y)) {
      const next = src.slice(i).match(/^\s*(\(|\?:|:|<\w+>\()?/)[1], member = /^\??\.$/.test(prev), inObj = top.b[top.b.length - 1] === '{';
      go(member ? next === '(' ? 'f' : ''
        : KEY.has(x) && !(next === ':' && inObj) ? 'k'
        : (next === ':' || next === '?:') && inObj && /[{,;\w"'\])\}]$/.test(prev) && prev !== '?' ? ''
        : next && next.endsWith('(') || fns.has(x) ? 'f'
        : TYPES.has(x) ? 't' : TOOLS.has(x) ? '' : /^[A-Z][a-z\d]*[a-zA-Z\d]*$|^T$/.test(x) && !/^[A-Z\d_]{2,}$/.test(x) ? 't' : 'v', x);
      continue;
    }
    const c = src[i];
    if ('({['.includes(c)) top.b.push(c);
    if (')}]'.includes(c)) { if (c === '}' && top.sub && !top.b.length) { st.pop(); go('', c); i++; continue; } top.b.pop(); }
    if (x = eat(/\.\.\.|\?\.|=>|\s+/y)) go('', x); else { go('', c); i++; }
  }
  return out;
}
function paint(src) { const l = langOf(src); return (l ? tokens(src, l) : [['', src]]).map(([k, x]) => k ? `<i class="c-${k}">${esc(x)}</i>` : esc(x)).join(''); }
// そのコードに出てくる色だけの説明
function legend(html) { const ks = Object.keys(KIND).filter(k => html.includes(`class="c-${k}"`)); return ks.length ? `<p class="lg"><span>色の見かた</span>${ks.map(k => `<i class="c-${k}">${KIND[k]}</i>`).join('')}</p>` : ''; }

// ---- レッスン ----
const READ = Object.values(TOPIC).filter(t => LESSON[t.id]);
const rich = s => fmt(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
// レッスンの本文を画面の形にする。行の先頭の記号で種類が決まる(data/lesson-*.js の先頭を参照)
function lessonHtml(text) {
  const out = [], L = text.split('\n'), take = re => { const a = []; while (L.length && re.test(L[0])) a.push(L.shift()); return a; };
  const list = (a, tag, cls) => `<${tag} class="${cls}">${a.map(x => `<li>${rich(x.replace(/^(- |\* |\d+\. )/, ''))}</li>`).join('')}</${tag}>`;
  while (L.length) {
    const l = L[0];
    if (!l.trim()) L.shift();
    else if (l.startsWith('```')) {
      L.shift(); const c = take(/^(?!```)/); L.shift();
      const code = c.filter(x => !x.startsWith('=> ')), got = c.filter(x => x.startsWith('=> ')).map(x => x.slice(3));
      const src = code.join('\n'), prose = !langOf(src) && /[。、]/.test(src); // 文章の例は折り返す
      out.push(`<pre tabindex="0"${prose ? ' class="wrap"' : ''}>${paint(src)}</pre>${got.length ? `<div class="res"><b>結果</b><pre tabindex="0">${esc(got.join('\n'))}</pre></div>` : ''}`);
    }
    else if (l.startsWith('## ')) out.push(`<h2>${rich(L.shift().slice(3))}</h2>`);
    else if (l.startsWith('- ')) out.push(list(take(/^- /), 'ul', ''));
    else if (/^\d+\. /.test(l)) out.push(list(take(/^\d+\. /), 'ol', ''));
    else if (l.startsWith('~ ')) out.push(`<dl class="rd">${take(/^~ /).map(x => { const j = x.indexOf(' :: '); return `<div><dt><code>${esc(x.slice(2, j))}</code></dt><dd>${rich(x.slice(j + 4))}</dd></div>`; }).join('')}</dl>`);
    else if (l.startsWith('! ')) out.push(`<div class="fb"><b>つまずきやすい所</b>${rich(L.shift().slice(2))}</div>`);
    else if (l.startsWith('? ')) { const q = L.shift().slice(2), a = take(/^= /).map(x => x.slice(2)).join('\n');
      out.push(`<div class="try"><h2>考えてみよう</h2><p>${rich(q)}</p><details><summary>答えを見る</summary><p>${rich(a)}</p></details></div>`); }
    else if (l.startsWith('* ')) out.push(`<h2>覚えておくこと</h2>${list(take(/^\* /), 'ul', 'keep')}`);
    else out.push(`<p>${rich(take(/^(?!```|## |- |\d+\. |! |\? |~ |\* )./).join('\n'))}</p>`);
  }
  const first = out.findIndex(x => x.startsWith('<pre')); // 色の説明は、最初のコードの前に1回だけ
  if (first >= 0) out.splice(first, 0, legend(out.join('')));
  return out.join('');
}
// そのレッスンに出てくる言葉の説明。英字の言葉は、別の単語の一部に当たらないようにする
const WORD_RE = WORDS.map(([n, a]) => [n, new RegExp(a.map(x => /^[\w.]+$/.test(x) ? `(?<![\\w.])${x.replace('.', '\\.')}(?![\\w])` : x).join('|'))]);
const wordList = a => `<dl class="rd">${a.map(([n,, d]) => `<div><dt><b>${esc(n)}</b></dt><dd>${rich(d)}</dd></div>`).join('')}</dl>`;
function wordsOf(t) {
  const text = t.name + '\n' + LESSON[t.id].replace(/^```[\s\S]*?^```$/gm, ''), a = WORDS.filter((_, i) => WORD_RE[i][1].test(text));
  return a.length ? `<details class="wd"><summary>出てくる言葉(${a.length})</summary>${wordList(a)}</details>` : '';
}
function viewWords() {
  app.innerHTML = `<main class="w"><div class="lesson"><h1 tabindex="-1">言葉の辞書</h1><p>レッスンに出てくる言葉を、短く説明しています。くわしい説明は、レッスンにあります。</p><label for="ws" style="margin-top:20px">言葉を探す</label><input id="ws" type="search" autocomplete="off"><div id="wl"></div></div></main>`;
  const show = () => { const v = norm($('#ws').value).toLowerCase(), a = WORDS.filter(w => w.join(' ').toLowerCase().includes(v)); $('#wl').innerHTML = a.length ? wordList(a) : '<p style="margin-top:16px">見つかりませんでした。短い言葉で探してみてください。</p>'; };
  $('#ws').oninput = show; show();
}
const mustDo = t => !QUIZ[t.id]; // テストがなく、実際にやったら印をつける項目
const nextRead = t => READ[READ.indexOf(t) + 1];
function viewLesson(t) {
  const u = UN[t.unit], n = QUIZ[t.id]?.length, nx = nextRead(t), mine = u.topics.filter(x => LESSON[x.id]);
  openPhase = u.phase;
  app.innerHTML = `<main class="w"><article class="lesson" data-lesson="${t.id}"><a class="back" href="#${u.id}">← ${esc(u.name)}</a>
  <p class="sub">レッスン ${mine.indexOf(t) + 1} / ${mine.length}</p><h1 tabindex="-1">${esc(t.name)}</h1>${wordsOf(t)}${lessonHtml(LESSON[t.id])}
  <div class="acts">${mustDo(t) ? `<button ${learn(t) === 2 && nx ? '' : 'class="go"'} data-did ${ready ? '' : 'disabled'}>${learn(t) === 2 ? '「できた」を取り消す' : 'できた'}</button>` : ''}${n ? `<button class="go" data-test ${ready ? '' : 'disabled'}>テストで確かめる(${n}問)</button>` : ''}${PRO[t.id] ? `<button data-pro ${ready ? '' : 'disabled'}>実務テスト(${PRO[t.id].length}問)</button>` : ''}${nx ? `<button ${mustDo(t) && learn(t) === 2 ? 'class="go"' : ''} data-nextread ${ready ? '' : 'disabled'}>次のレッスンへ</button>` : ''}</div>
  <p class="sub" style="margin-top:10px" role="status">${mustDo(t) ? learn(t) === 2 ? '「学んだ」の印がついています。' : '「やってみよう」ができたら「できた」を押すと、「学んだ」の印がつきます。読んだだけなら、次へ進んでも大丈夫です。' : 'どちらを押しても、この項目に「学んだ」の印がつきます。'}${nx ? `<br>次は「${esc(nx.name)}」です。` : ''}</p></article></main>`;
  const done = () => { if (learn(t) !== 2) patch(t.unit, {learn: {[t.id]: 2}}); };
  // 読んだだけの項目は「学習中」にする
  const did = $('[data-did]');
  if (did) did.onclick = () => { patch(t.unit, {learn: {[t.id]: learn(t) === 2 ? 1 : 2}}); const y = scrollY; viewLesson(t); scrollTo(0, y); $('[data-did]').focus({preventScroll: true}); };
  const a = $('[data-test]'), b = $('[data-nextread]');
  const c = $('[data-pro]'); if (c) c.onclick = () => start(PRO[t.id], '#' + t.id);
  if (a) a.onclick = () => { done(); start(QUIZ[t.id], '#' + t.id); };
  if (b) b.onclick = () => { if (!mustDo(t)) done(); else if (!learn(t)) patch(t.unit, {learn: {[t.id]: 1}}); location.hash = nx.id; };
}

// ---- テスト ----
let S = null;
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function start(qs, back) { S = {ids: qs.map(q => q.id), i: 0, back, out: {}}; load(); viewQuiz(true); }
function load() { const q = Q[S.ids[S.i]]; Object.assign(S, {order: q.opts ? shuffle(q.opts.map((_, i) => i)) : null, wrong: [], hint: false, end: '', text: q.tests ? drafts()[q.id] ?? q.starter : '', last: '', run: null}); }
function finish(r) {
  const q = Q[S.ids[S.i]]; S.end = r; S.out[q.id] = r;
  patch(TOPIC[q.t].unit, {res: {[q.id]: {r, d: day()}}});
}
const norm = s => s.normalize('NFKC').trim().replace(/^["'`「]+|["'`」;]+$/g, '').replace(/\s+/g, ' ');
function pick(i) {
  if (i === 0) finish(S.wrong.length || S.hint ? 'hint' : 'ok');
  else { S.wrong.push(i); S.hint = true; S.last = Q[S.ids[S.i]].opts[i][1]; }
  viewQuiz();
}
function answer() {
  const q = Q[S.ids[S.i]], v = norm(S.text); if (!v) return;
  if (q.ok.some(o => norm(o) === v)) finish(S.wrong.length || S.hint ? 'hint' : 'ok');
  else { S.wrong.push(v); S.hint = true; S.last = `「${v}」ではありません。ヒントを読んで、もう一度考えてみましょう。`; }
  viewQuiz();
}
// ---- コードを書く問題: 別の場所(Worker)で動かすので、止まらないコードを書いても画面は固まらない ----
const DR = 'study-map-code';
const drafts = () => { try { return JSON.parse(localStorage.getItem(DR)) || {}; } catch { return {}; } };
const keep = (id, x) => { try { const d = drafts(); if (x === null) delete d[id]; else d[id] = x; localStorage.setItem(DR, JSON.stringify(d)); } catch {} };
const PRE = `const __L=[],__s=(v,k)=>typeof v==='string'?JSON.stringify(v):typeof v==='function'?'(関数)':typeof v==='bigint'?v+'n':v instanceof Error?v.name+': '+v.message:v instanceof Date?'Date('+(isNaN(v)?'Invalid':v.toISOString())+')':v instanceof Map?'Map{'+[...v].map(([a,b])=>__s(a,k)+' => '+__s(b,k)).join(', ')+'}':v instanceof Set?'Set{'+[...v].map(a=>__s(a,k)).join(', ')+'}':Array.isArray(v)?'['+Array.from(v,a=>__s(a,k)).join(', ')+']':v&&typeof v==='object'?'{ '+(k?Object.keys(v).sort():Object.keys(v)).map(a=>a+': '+__s(v[a],k)).join(', ')+' }':Object.is(v,-0)?'0':String(v);const __p=(...a)=>{if(__L.length<100)__L.push(a.map(v=>typeof v==='string'?v:__s(v)).join(' '))};console.log=console.info=console.warn=console.error=__p;const __R=[],sleep=ms=>new Promise(r=>setTimeout(r,ms)),err=async f=>{try{await f()}catch(e){return e.message}return 'エラーになりませんでした'},__t=async(f,w)=>{try{const a=await f(),b=w();__R.push({ok:__s(a,1)===__s(b,1),got:__s(a),want:__s(b)})}catch(e){__R.push({ok:false,got:'エラー: '+e.message,want:__s(w())})}},__x=e=>postMessage({err:String(e?.name||'Error')+': '+(e?.message??e),line:+(String(e?.stack).match(/:(\\d+):\\d+/)?.[1]||0)-1,logs:__L});onunhandledrejection=e=>{e.preventDefault();__x(e.reason)};(async()=>{'use strict';try{`.replace(/\n/g, '');
function runCode(q, code) {
  code = code.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); // スマホが自動で変える引用符を戻す
  const n = code.split('\n').length;
  const src = `${PRE}\n${code}\n;${q.tests.map(([, a, b]) => `await __t(async()=>(${a}),()=>(${b}));`).join('')}postMessage({res:__R,logs:__L})}catch(e){__x(e)}})()`;
  return new Promise(done => {
    const url = URL.createObjectURL(new Blob([src], {type: 'text/javascript'})); let w, tm;
    const end = o => { clearTimeout(tm); w?.terminate(); URL.revokeObjectURL(url); if (o.line < 1 || o.line > n) o.line = 0; done(o); };
    try { w = new Worker(url); } catch { return end({err: 'この画面ではコードを動かせません。ページを開き直してください。', logs: []}); }
    tm = setTimeout(() => end({err: '3秒たっても終わりませんでした。繰り返しが止まらない、または await している処理が終わらない書き方になっていないか確かめましょう。', logs: []}), 3000);
    w.onmessage = e => end(e.data);
    w.onerror = e => { e.preventDefault(); end({err: String(e.message || 'コードを読み取れませんでした').replace(/^Uncaught /, ''), line: e.lineno - 1, logs: []}); };
  });
}
// よくあるエラーの意味
const MEAN = [[/is not defined/, 'その名前の変数や関数がありません。つづりと、作った場所を確かめましょう。'], [/is not a function/, '関数ではないものを ( ) で呼んでいます。'], [/undefined \(reading|null \(reading/, 'undefined か null の「中」を見ようとしています。その手前の値を console.log で確かめましょう。'], [/undefined is not an object|null is not an object/, 'undefined か null の「中」を見ようとしています。'], [/Assignment to constant/, 'const の変数に、入れ直そうとしています。'], [/already been declared/, '同じ名前の変数を、2回作っています。'], [/SyntaxError/, '書き方のまちがいです。その行か、1つ前の行のカッコ・引用符・カンマを確かめましょう。'], [/read.only|not extensible/, '変更できないようにしたものを、変えようとしています。']];
async function runQ() {
  const q = Q[S.ids[S.i]], mine = S; if (S.busy) return;
  S.busy = true; const b = $('[data-run]'); b.disabled = true; b.textContent = '動かしています…';
  const r = await runCode(q, S.text); mine.busy = false;
  if (S !== mine || Q[S.ids[S.i]] !== q) return;
  S.run = r;
  if (!r.err && r.res.every(x => x.ok) && !S.end) { finish(S.hint ? 'hint' : 'ok'); }
  viewQuiz(); if (!S.end) $('#rr')?.scrollIntoView({block: 'nearest'});
}
function runHtml(q, r) {
  if (!r) return '';
  const m = r.err && MEAN.find(a => a[0].test(r.err)), n = r.err ? 0 : r.res.filter(x => x.ok).length;
  return `<div id="rr" class="run">${r.err ? `<div class="fb"><b>${r.line ? `${r.line}行目あたりで止まりました` : '止まりました'}</b>${esc(r.err)}${m ? `<br>${esc(m[1])}` : ''}</div>`
    : `<h3>${n === r.res.length ? '全部の確認に通りました' : `${r.res.length}個の確認のうち、${n}個に通りました`}</h3><ul>${r.res.map((x, i) => `<li class="${x.ok ? 'o' : 'x'}"><b>${x.ok ? 'OK' : 'ちがう'}</b> ${fmt(q.tests[i][0])}${x.ok ? '' : `<br>期待:<code>${esc(x.want)}</code><br>実際:<code>${esc(x.got)}</code>`}</li>`).join('')}</ul>`}
  ${r.logs.length ? `<div class="res"><b>console.log の結果</b><pre tabindex="0">${esc(r.logs.join('\n'))}</pre></div>` : ''}</div>`;
}
const editor = q => `<label for="ed">あなたのコード</label><textarea id="ed" class="ed" rows="${Math.min(22, Math.max(8, S.text.split('\n').length + 2))}" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${S.end ? 'readonly' : ''}>${esc(S.text)}</textarea>
  ${S.end ? '' : `<div class="keys" role="group" aria-label="記号を入れる">${['字下げ', '( )', '{ }', '[ ]', '=>', '=', '"', '`', ';', '.', '${ }'].map(k => `<button type="button" data-key="${esc(k)}">${esc(k)}</button>`).join('')}</div>
  <div class="acts" style="margin-top:10px"><button class="go" data-run>動かして確かめる</button><button data-reset>最初のコードに戻す</button></div>`}
  <details class="chk"><summary>確認する内容(${q.tests.length}個)</summary><ul>${q.tests.map(t => `<li>${fmt(t[0])}</li>`).join('')}</ul></details>${runHtml(q, S.run)}`;
function wireEditor(q) {
  const e = $('#ed'); if (!e || S.end) return;
  const got = () => { S.text = e.value; keep(q.id, e.value); };
  const put = (a, back = 0) => { e.focus(); e.setRangeText(a, e.selectionStart, e.selectionEnd, 'end'); e.selectionStart = e.selectionEnd -= back; got(); };
  e.oninput = got;
  e.onkeydown = k => { if (k.key === 'Enter' && !k.isComposing && !k.ctrlKey && !k.metaKey) { k.preventDefault(); const l = e.value.slice(0, e.selectionStart).split('\n').pop(); put('\n' + l.match(/^ */)[0] + (/[{([]$/.test(l) ? '  ' : '')); }
    else if (k.key === 'Enter' && (k.ctrlKey || k.metaKey)) { k.preventDefault(); runQ(); } };
  app.querySelectorAll('[data-key]').forEach(b => { b.onpointerdown = x => x.preventDefault(); b.onclick = () => { const k = b.dataset.key; k === '字下げ' ? put('  ') : k.includes(' ') ? put(k.replace(' ', ''), 1) : put(k); }; });
  $('[data-run]').onclick = runQ;
  let sure = false; const rs = $('[data-reset]');
  rs.onclick = () => { if (!sure) { sure = true; rs.textContent = '書いたコードを消して戻す'; return; } S.text = q.starter; S.run = null; keep(q.id, null); viewQuiz(); };
}
const wide = s => /[^\x00-\x7f]/.test(s);
function viewQuiz(fresh) {
  if (S.i >= S.ids.length) return viewResult();
  const q = Q[S.ids[S.i]];
  app.innerHTML = `<main class="w"><div class="quiz"><a class="back" href="${S.back}" data-quit>← テストをやめる(ここまでの結果は残ります)</a>
  <div class="dots" role="img" aria-label="${S.ids.length}問中${S.i + 1}問目">${S.ids.map((id, i) => `<i class="${S.out[id] || (i === S.i ? 'now' : '')}"></i>`).join('')}</div>
  <p class="sub">${S.i + 1} / ${S.ids.length}問目・${esc(TOPIC[q.t].name)}</p><h2 tabindex="-1"${q.tests ? ' class="long"' : ''}>${fmt(q.text)}</h2>
  ${q.code ? `${legend(paint(q.code))}<pre tabindex="0">${paint(q.code)}</pre>` : ''}
  ${q.opts ? S.order.map(i => { const o = q.opts[i][0], x = S.wrong.includes(i), ok = S.end && i === 0;
      return `<button class="opt ${wide(o) ? '' : 'm'} ${x ? 'x' : ''} ${ok ? 'o' : ''}" data-pick="${i}" ${x || S.end ? 'disabled' : ''}>${esc(o)}${ok ? '(正解)' : ''}</button>`; }).join('')
    : q.tests ? editor(q) : `<label for="ans">答えを入力</label><form class="ans" id="af"><input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(S.end ? q.ok[0] : S.text)}" ${S.end ? 'disabled' : ''}><button ${S.end ? 'disabled' : ''}>答え合わせ</button></form>`}
  <div role="status">${S.last && !S.end ? `<div class="fb"><b>おしい、ここが違います</b>${fmt(S.last)}</div>` : ''}
  ${S.hint && !S.end ? `<div class="fb"><b>ヒント</b>${fmt(q.hint)}</div>` : ''}
  ${S.end ? `<div class="fb o"><b>${{ok: '正解です', hint: 'ヒントを使って正解です', miss: q.tests ? '解答例を読んで、あとでもう一度書いてみましょう' : `答え:${esc(q.opts ? q.opts[0][0] : q.ok[0])}`}[S.end]}</b>${fmt(q.exp)}</div>${q.tests ? `<h3 style="margin:20px 0 8px">解答例</h3><pre tabindex="0">${paint(q.sol)}</pre>` : ''}` : ''}</div>
  <div class="acts">${S.end ? `<button class="go" data-next>${S.i + 1 < S.ids.length ? '次の問題' : '結果を見る'}</button>`
    : S.hint ? `<button data-show>${q.tests ? '解答例を見る' : '答えと解説を見る'}</button>` : '<button data-hint>わからない(ヒントを見る)</button>'}</div></div></main>`;
  app.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => pick(+b.dataset.pick));
  const on = (s, f) => { const e = $(s); if (e) e.onclick = f; };
  on('[data-hint]', () => { S.hint = true; viewQuiz(); });
  on('[data-show]', () => { finish('miss'); viewQuiz(); });
  on('[data-next]', () => { S.i++; if (S.i < S.ids.length) load(); viewQuiz(true); });
  on('[data-quit]', e => { e.preventDefault(); quit(S.back); });
  if (q.tests) wireEditor(q);
  const f = $('#af'); if (f) { f.onsubmit = e => { e.preventDefault(); answer(); }; $('#ans').oninput = e => S.text = e.target.value; }
  if (fresh) { scrollTo(0, 0); $('h2').focus({preventScroll: true}); }
  else if (S.end) $('[data-next]').focus();
  else if ($('#ans')) $('#ans').focus();
  else if (S.hint && q.tests && !S.run) $('[data-show]').focus();
}
function quit(to) { tick(); flush(); S = null; if (location.hash === to) render(); else location.hash = to; }
function viewResult() {
  const ts = [...new Set(S.ids.map(i => Q[i].t))].map(t => TOPIC[t]);
  const c = r => Object.values(S.out).filter(x => x === r).length, weak = S.ids.filter(i => S.out[i] !== 'ok').map(i => Q[i]);
  const from = TOPIC[S.back.slice(1)], nx = from && !weak.length && nextRead(from);
  app.innerHTML = `<main class="w"><h1 tabindex="-1">${S.ids.length}問中${c('ok')}問、自力で正解</h1>
  <p style="margin:10px 0 20px">ヒントを使って正解 ${c('hint')}問・答えを見た ${c('miss')}問</p>
  <h2 style="margin-bottom:12px">項目ごとの理解度</h2>${ts.map(t => { const s = state(t); return `<div class="topic"><div><h3>${esc(t.name)}</h3>${s !== 'ok' && LESSON[t.id] ? `<a class="read" href="#${t.id}" data-read>レッスンを読み直す</a>` : ''}</div><span class="st ${CLS[s] || s}">${LABEL[s]}</span></div>`; }).join('')}
  <p class="sub">${weak.length ? '「要復習」と「あと少し」は、レッスンを読み直してから、日をあけてもう一度解くと定着しやすくなります。' : '自力で全問正解です。次へ進みましょう。'}</p>
  <div class="acts">${nx ? `<button class="go" data-on>次のレッスンへ</button>` : ''}<button ${nx ? '' : 'class="go"'} data-back>${S.back === '#review' ? '復習へ戻る' : from ? 'レッスンへ戻る' : '単元へ戻る'}</button>${weak.length ? `<button data-again>まちがえた問題をもう一度(${weak.length}問)</button>` : ''}<button data-map>地図を見る</button></div></main>`;
  const b = S.back;
  if (nx) $('[data-on]').onclick = () => quit('#' + nx.id);
  app.querySelectorAll('[data-read]').forEach(a => a.onclick = e => { e.preventDefault(); quit(a.hash); });
  $('[data-back]').onclick = () => quit(b); $('[data-map]').onclick = () => quit('#map');
  if (weak.length) $('[data-again]').onclick = () => start(weak, b);
  scrollTo(0, 0); $('h1').focus({preventScroll: true});
}

// ---- 復習 ----
function viewReview() {
  const qs = reviewQs(), by = {};
  qs.forEach(q => (by[q.t] ??= []).push(q));
  const ts = Object.keys(by).map(t => TOPIC[t]).sort((a, b) => (state(b) === 'miss') - (state(a) === 'miss'));
  app.innerHTML = `<main class="w"><h1 tabindex="-1">復習</h1>${qs.length ? `<p style="margin:10px 0">ヒントなしで解けなかった問題が${qs.length}問あります。自力で正解すると、ここから消えます。</p>
  <div class="acts" style="margin:0 0 24px"><button class="go" id="rv">${qs.length > 10 ? 'まず10問を復習する' : `${qs.length}問を復習する`}</button></div>
  ${ts.map(t => { const s = by[t.id].some(q => res(q) === 'miss') ? 'miss' : 'hint'; return `<div class="topic"><div><h3>${esc(t.name)}</h3>${LESSON[t.id] ? `<a class="read" href="#${t.id}">レッスンを読み直す</a>` : `<span class="sub">${esc(UN[t.unit].name)}</span>`}</div><span class="st ${s}">${LABEL[s]}(${by[t.id].length}問)</span></div>`; }).join('')}`
  : `<p style="margin:10px 0 20px">復習する問題はありません。テストでまちがえたり、ヒントを使ったりした問題がここに集まります。</p><a class="btn go" href="${nextStep()?.href || '#map'}">${nextStep()?.go || '地図を見る'}</a>`}</main>`;
  if (qs.length) $('#rv').onclick = () => start([...qs].sort((a, b) => (res(b) === 'miss') - (res(a) === 'miss')).slice(0, 10), '#review');
}

// ---- 学習記録 ----
let draft = {min: '', memo: ''}, undo = null;
const logs = () => Object.entries(docs).filter(([k]) => k.startsWith('log-')).map(([id, d]) => ({id, ...d})).sort((a, b) => b.id < a.id ? -1 : 1);
function logSide() {
  const L = logs(), days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return {k: day(d), l: '日月火水木金土'[d.getDay()]}; });
  days.forEach(d => d.m = L.filter(x => x.date === d.k).reduce((s, x) => s + x.min, 0));
  const max = Math.max(60, ...days.map(d => d.m));
  $('#side').innerHTML = `<h2>この7日間 ${days.reduce((s, d) => s + d.m, 0)}分</h2><div class="week">${days.map(d => `<div>${d.m || ''}<i style="height:${d.m / max * 110}px"></i>${d.l}</div>`).join('')}</div>
  <h2>これまでの記録</h2>${undo ? '<div class="row"><span>1件消しました</span><button id="undo">元に戻す</button></div>' : ''}${L.slice(0, 60).map(x => `<div class="row"><span><b>${esc(x.date)}・${esc(x.min)}分</b><br>${esc(x.memo || '')}</span><button data-del="${esc(x.id)}" aria-label="${esc(x.date)}の記録を消す">消す</button></div>`).join('') || '<p class="sub">まだ記録はありません。5分だけの日も、書いておくと続きます。</p>'}`;
  $('#side').querySelectorAll('[data-del]').forEach(b => b.onclick = () => { undo = [b.dataset.del, docs[b.dataset.del]]; save(b.dataset.del, null); logSide(); });
  if (undo) $('#undo').onclick = () => { save(...undo); undo = null; logSide(); };
}
function viewLog() {
  app.innerHTML = `<main class="w"><h1 tabindex="-1" style="margin-bottom:20px">学習記録</h1><div class="logs"><form id="lf"><div class="f"><label for="min">今日の学習時間(分)</label><input id="min" type="number" inputmode="numeric" min="1" max="1440" required value="${esc(draft.min)}"><div class="pre">${[15, 30, 60, 120].map(m => `<button type="button" data-m="${m}">${m}分</button>`).join('')}</div></div>
  <div class="f"><label for="memo">やったこと・わからなかったこと</label><textarea id="memo" rows="4" maxlength="1000">${esc(draft.memo)}</textarea></div><button class="go" ${ready ? '' : 'disabled'}>記録する</button></form><div id="side"></div></div></main>`;
  const a = $('#min'), b = $('#memo');
  a.oninput = () => draft.min = a.value; b.oninput = () => draft.memo = b.value;
  app.querySelectorAll('[data-m]').forEach(x => x.onclick = () => draft.min = a.value = x.dataset.m);
  $('#lf').onsubmit = e => { e.preventDefault(); if (!ready) return; save('log-' + Date.now(), {date: day(), min: +a.value, memo: b.value.trim()}); draft = {min: '', memo: ''}; a.value = b.value = ''; undo = null; logSide(); };
  logSide();
}

// ---- 学習時間(自動) ----
// レッスンかテストを開いていて、画面が見えていて、3分以内に何か操作している間だけ数える。1日ごとに1つの記録
const IDLE = 180000, pend = {}; let act = Date.now(), last = Date.now();
for (const e of ['pointerdown', 'keydown', 'scroll', 'touchmove', 'wheel', 'input']) addEventListener(e, () => act = Date.now(), {passive: true, capture: true});
const doing = () => S ? 'test' : $('[data-lesson]') ? 'les' : '';
function tick() {
  const now = Date.now(), d = Math.min(now - last, 10000); last = now;
  const k = doing(); if (!k || document.hidden || now - act > IDLE) return flush();
  const p = pend[day()] ??= {les: 0, test: 0}; p[k] += d / 1000;
  if (p.les + p.test >= 30) flush();
}
const tick0 = () => { const now = Date.now(), k = doing(), d = Math.min(now - last, 5000); last = now; if (k && now - act <= IDLE) (pend[day()] ??= {les: 0, test: 0})[k] += d / 1000; };
function flush() {
  if (!ready) return;
  for (const [d, p] of Object.entries(pend)) { delete pend[d]; if (p.les + p.test < 1) continue;
    const o = docs['time-' + d]; save('time-' + d, {date: d, les: Math.round((o?.les || 0) + p.les), test: Math.round((o?.test || 0) + p.test)}); }
}
setInterval(tick, 5000);
document.addEventListener('visibilitychange', () => { if (document.hidden) { tick0(); flush(); } else { last = act = Date.now(); } });
addEventListener('pagehide', flush);
const times = () => Object.entries(docs).filter(([k]) => k.startsWith('time-')).map(([, d]) => d).sort((a, b) => b.date < a.date ? -1 : 1);
const hm = s => { const m = Math.round(s / 60); return s < 60 ? '1分未満' : m < 60 ? `${m}分` : `${Math.floor(m / 60)}時間${m % 60 ? `${m % 60}分` : ''}`; };
const wd = d => { const [y, m, n] = d.split('-').map(Number); return `${y}年${m}月${n}日(${'日月火水木金土'[new Date(y, m - 1, n).getDay()]})`; };
function timeHtml() {
  const T = times(), sum = T.reduce((a, d) => a + d.les + d.test, 0);
  const row = d => `<tr><th scope="row">${wd(d.date)}</th><td><b>${hm(d.les + d.test)}</b></td><td>${d.les ? hm(d.les) : '−'}</td><td>${d.test ? hm(d.test) : '−'}</td></tr>`;
  const tb = a => `<table class="tm"><thead><tr><th scope="col">日にち</th><th scope="col">合計</th><th scope="col">レッスン</th><th scope="col">テスト</th></tr></thead><tbody>${a.map(row).join('')}</tbody></table>`;
  return `<h2>日ごとの学習時間</h2>${T.length ? `<p>合計 <b>${hm(sum)}</b>・${T.length}日</p>${tb(T.slice(0, 14))}${T.length > 14 ? `<details class="chk"><summary>それより前の${T.length - 14}日</summary>${tb(T.slice(14))}</details>` : ''}` : '<p>まだ記録はありません。レッスンかテストを開くと、自動で数え始めます。</p>'}
  <p class="sub">レッスンかテストの画面を開いている間を、自動で数えています。3分間操作がないときと、ほかのアプリを見ているときは数えません。</p>`;
}

// ---- 記録の書き出し・読み込み(ほかの版への引っ越しとバックアップ) ----
const APP = 'study-map-1';
const dump = () => JSON.stringify({app: APP, date: day(), docs});
const isDay = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d);
// 貼られた文字を調べて、使える記録だけを取り出す。形が違えば null
function parseDump(text) {
  let o; try { o = JSON.parse(text.trim()); } catch { return null; }
  if (o?.app !== APP || !o.docs || typeof o.docs !== 'object') return null;
  const out = {};
  for (const [id, d] of Object.entries(o.docs)) {
    if (!d || typeof d !== 'object') continue;
    if (UN[id.slice(2)] && id.startsWith('u-')) {
      const uid = id.slice(2), learn = {}, res = {};
      for (const [t, v] of Object.entries(d.learn || {})) if (TOPIC[t]?.unit === uid && [0, 1, 2].includes(v)) learn[t] = v;
      for (const [q, v] of Object.entries(d.res || {})) if (Q[q] && TOPIC[Q[q].t].unit === uid && ['ok', 'hint', 'miss'].includes(v?.r)) res[q] = {r: v.r, d: isDay(v.d) ? v.d : day()};
      out[id] = {learn, res};
    } else if (/^time-/.test(id) && isDay(d.date) && id === 'time-' + d.date) { const n = v => Math.min(86400, Math.max(0, Math.round(+v) || 0)); out[id] = {date: d.date, les: n(d.les), test: n(d.test)}; }
    else if (/^log-\d+$/.test(id) && isDay(d.date) && d.min > 0 && d.min <= 1440) out[id] = {date: d.date, min: +d.min, memo: String(d.memo ?? '').slice(0, 1000)};
  }
  return out;
}
// 今の記録と合わせる。同じ問題は新しい日付のほう、学習状況は進んでいるほうを残す
function mergeDump(inc) {
  let n = 0;
  for (const [id, d] of Object.entries(inc)) {
    let next = d;
    if (id.startsWith('u-')) {
      const o = unitDoc(id.slice(2)); next = {learn: {...o.learn}, res: {...o.res}};
      for (const t in d.learn) next.learn[t] = Math.max(next.learn[t] || 0, d.learn[t]);
      for (const q in d.res) if (!next.res[q] || d.res[q].d >= next.res[q].d) next.res[q] = d.res[q];
    }
    if (id.startsWith('time-') && docs[id]) next = {date: d.date, les: Math.max(d.les, docs[id].les), test: Math.max(d.test, docs[id].test)}; // 同じ日は長いほう
    if (JSON.stringify(next) !== JSON.stringify(docs[id])) { save(id, next); n++; }
  }
  return n;
}
function viewData() {
  const a = Object.values(Q).filter(res).length, l = logs().length;
  app.innerHTML = `<main class="w"><div class="quiz"><h1 tabindex="-1" style="margin-bottom:20px">データ</h1>${timeHtml()}
  <h2 style="margin-top:36px">書き出す</h2><p>今の記録:解いた問題 ${a}問・学習記録 ${l}件</p><p style="margin-bottom:12px">記録を文字にしてコピーします。メモアプリなどに貼っておくと、バックアップになります。</p>
  <div class="acts" style="margin:0 0 8px"><button class="go" id="cp" ${ready ? '' : 'disabled'}>記録をコピー</button>${window.PWA ? `<button id="dl">ファイルに保存</button>` : ''}</div>
  <p class="sub" id="cpm" role="status"></p><textarea id="out" rows="4" readonly hidden aria-label="書き出した記録"></textarea>
  <h2 style="margin-top:32px">読み込む</h2><p style="margin-bottom:12px">コピーした記録を貼り付けます。今の記録は消えず、合わせて1つになります。</p>
  <label for="imp">コピーした記録</label><textarea id="imp" rows="4" spellcheck="false">${esc(draft.imp || '')}</textarea>
  <div class="acts" style="margin-top:12px"><button id="im" ${ready ? '' : 'disabled'}>読み込む</button>${window.PWA ? '<label class="btn" for="file" style="margin:0">ファイルから選ぶ</label><input id="file" type="file" accept=".json,application/json" class="vh">' : ''}</div><p class="sub" id="imm" role="status"></p></div></main>`;
  const load = text => { if (!ready) return; const inc = parseDump(text);
    if (!inc) return $('#imm').textContent = '記録として読み取れませんでした。「記録をコピー」で写した文字を、最初から最後まで貼ってください。';
    const n = mergeDump(inc); draft.imp = ''; viewData(); $('#imm').textContent = n ? '読み込みました。地図に反映されています。' : '新しい記録はありませんでした。'; };
  $('#cp').onclick = async () => { const t = dump();
    try { await navigator.clipboard.writeText(t); $('#cpm').textContent = 'コピーしました。'; }
    catch { const o = $('#out'); o.hidden = false; o.value = t; o.select(); $('#cpm').textContent = '自動でコピーできませんでした。下の文字を全部選んで、コピーしてください。'; } };
  $('#imp').oninput = e => draft.imp = e.target.value;
  $('#im').onclick = () => load($('#imp').value);
  if (window.PWA) {
    $('#dl').onclick = () => { const u = URL.createObjectURL(new Blob([dump()], {type: 'application/json'})); const x = Object.assign(document.createElement('a'), {href: u, download: `gakushu-${day()}.json`}); x.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
    $('#file').onchange = async e => { const f = e.target.files[0]; if (f) load(await f.text()); };
  }
}

// ---- 画面の切り替え ----
app.addEventListener('click', e => { const b = e.target.closest('[data-learn]'); if (!b) return;
  const t = b.dataset.learn, v = b.dataset.v; patch(TOPIC[t].unit, {learn: {[t]: +v}}); render();
  $(`[data-learn="${t}"][data-v="${v}"]`)?.focus(); });
function render() {
  const h = location.hash.slice(1), nav = ['review', 'words', 'log', 'data'].includes(h) ? h : 'map';
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (S) return viewQuiz();
  if (LESSON[h] && TOPIC[h]) return viewLesson(TOPIC[h]);
  if (UN[h]) return viewUnit(UN[h]);
  if (h === 'review') return viewReview();
  if (h === 'words') return viewWords();
  if (h === 'log') return viewLog();
  if (h === 'data') return viewData();
  if (PH[h]) openPhase = h;
  viewMap();
}
addEventListener('hashchange', () => { tick(); flush(); S = null; render(); const p = $('#p-' + location.hash.slice(1));
  if (p) p.scrollIntoView(); else { scrollTo(0, 0); $('h1')?.focus({preventScroll: true}); } });
function changed() { // 保存データが届いたとき。解いている途中や入力中の画面は作り直さない
  if (S) return;
  const les = $('[data-lesson]'); // 読んでいる途中は、開いた答えや位置を保つ
  if (les && les.dataset.lesson === location.hash.slice(1)) return les.querySelectorAll('.acts button').forEach(b => b.disabled = !ready);
  if (location.hash === '#log' && $('#side')) { $('#lf .go').disabled = false; logSide(); }
  else if (location.hash === '#data' && $('#imp')) { $('#cp').disabled = $('#im').disabled = !ready; if (document.activeElement !== $('#imp')) viewData(); }
  else render();
}

async function connect() {
  const lo = () => { local = true; ready = true; try { docs = JSON.parse(localStorage.getItem(LS)) || {}; } catch { docs = {}; }
    note(window.PWA ? '' : '記録は、このブラウザの中だけに保存されます。'); changed(); };
  if (!window.claude?.use) return lo();
  const slow = setTimeout(() => note('記録の読み込みに時間がかかっています。読み込めるまで、記録とテストは始められません。'), 10000);
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]).catch(() => []);
  const id = await user?.id?.();
  if (!db || !id) { clearTimeout(slow); return lo(); }
  col = db.collection('data/users/' + id);
  col.onSnapshot(s => {
    const d = {}; s.docs.forEach(x => d[x.id] = x.data()); docs = d;
    if (!s.metadata.fromCache && !ready) { ready = true; clearTimeout(slow); note(''); }
    changed();
  }, () => { clearTimeout(slow); ready = false; note('記録に接続できません。ページを開き直してください。'); changed(); });
}
function boot(d) {
  if (d?.S && d.S.ids.every(i => Q[i])) S = {...d.S, busy: false};
  if (d?.draft) draft = d.draft;
  if (S && S.i >= S.ids.length) S = null;
  render(); const p = PH[location.hash.slice(1)] && $('#p-' + location.hash.slice(1)); if (p) p.scrollIntoView();
  connect();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({S, draft}));
hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}

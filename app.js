{
const T = window.TOPICS, K = window.KEY, I = window.ISSUES, Q = window.QUESTIONS, M = window.MISTAKES, P = window.PAPERS, G = window.GIST, SH = window.SHORT, KX = window.KEYX;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SUBS = T.flatMap(t => t.subs.map(s => Object.assign(s, { topic: t })));
const byId = id => SUBS.find(s => s.id === id);
const hs = id => 's-' + id.replace('.', '-');
const tc = n => 't' + n;

// ---------- saved progress (this device only) ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let srs = load('hp-srs-v1', {}), rev = load('hp-rev-v1', {}), exh = load('hp-exam-v1', {});
const day = n => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const GAP = [0, 0, 1, 3, 7, 16, 35];

// ---------- flashcards from the notes ----------
const CARDS = [];
SUBS.forEach(s => {
  const tag = s.id + ' · ' + s.name;
  s.terms.forEach((t, i) => CARDS.push({ id: s.id + 't' + i, sub: s.id, tag, f: t[0], b: G[t[0]], x: t[1] }));
  s.studies.forEach((st, i) => {
    CARDS.push({ id: s.id + 's' + i + 'a', sub: s.id, tag, f: st.n + '\nWhat did they do?', b: SH[st.n][0], x: 'Sample: ' + st.s });
    CARDS.push({ id: s.id + 's' + i + 'r', sub: s.id, tag, f: st.n + '\nWhat did they find?', b: SH[st.n][1], x: st.hook });
  });
  CARDS.push({ id: s.id + 'ev', sub: s.id, tag, f: s.name + '\nOne strength, one weakness?', b: '+ ' + s.ev.s[0][0] + '\n− ' + s.ev.w[0][0], x: 'Why: ' + s.ev.s[0][1] + '\n' + s.ev.w[0][1] });
  s.ids.forEach((d, i) => CARDS.push({ id: s.id + 'i' + i, sub: s.id, tag, f: s.name + '\nLink: ' + I[d.i], b: d.t }));
  if (s.key) {
    const k = K[s.key], kt = '★ ' + k.name;
    k.sections.forEach((x, i) => CARDS.push({ id: s.key + i, sub: s.id, tag: kt, f: k.name + '\n' + x[0] + '?', b: x[1] }));
    CARDS.push({ id: s.key + 'ev', sub: s.id, tag: kt, f: k.name + '\nEvaluate the method', b: k.evals.map(e => e[0] + ' ' + e[1] + ': ' + e[2]).join('\n\n') });
    CARDS.push({ id: s.key + 'h', sub: s.id, tag: kt, f: k.name + '\nKey numbers?', b: k.hook });
  }
});
M.forEach((m, i) => CARDS.push({ id: 'm' + i, sub: m.sub, tag: 'Your exam slip · ' + m.sub, mist: true, f: m.was + '\nWhat earns the mark?', b: m.fix }));
const isNew = c => !srs[c.id];
const dueN = () => CARDS.filter(c => srs[c.id] && srs[c.id].d <= day()).length;
const PQN = P.reduce((n, p) => n + p.qs.length, 0);

// ---------- shared bits ----------
const NAV = [['topics', 'Topics'], ['cards', 'Flashcards'], ['practice', 'Practice'], ['papers', 'Past papers']];
const MORE = [['debates', 'Debates grid'], ['mistakes', 'My exam mistakes'], ['planning', 'Planning question'], ['review', 'Full review (print)']];
const ICON = {
  cards: 'M5 7h11v12H5zM9 3h10v12',
  practice: 'M8 4h8M7 4H5v17h14V4h-2M8.5 12l2.5 2.5 4.5-5',
  papers: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
  debates: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  mistakes: 'M12 8v5M12 16.5v.5M10.3 4l-7.6 13.2A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.8L13.7 4a2 2 0 0 0-3.4 0z',
  planning: 'M4 6h16M4 12h10M4 18h7'
};
const ic = k => `<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg></span>`;
const head = (crumb, tag, title, lede) => `<p class="crumb">${crumb}</p><div class="phead">${tag || ''}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div>`;
const foot = () => `<footer><div class="wrap"><span>Health Psychology Review Project · Cambridge 9990 · M. Erquizi</span><span><a href="#review">Full review for teacher</a> · <a href="#papers">Past papers</a></span></div></footer>`;
const subOpts = (v, extra) => `<option value="all">All topics</option>${extra || ''}${T.map(t => `<option value="${t.n}" ${v == t.n ? 'selected' : ''}>Topic ${t.n} · ${esc(t.short)}</option>${t.subs.map(s => `<option value="${s.id}" ${v === s.id ? 'selected' : ''}>   ${s.id} ${esc(s.name)}</option>`).join('')}`).join('')}`;
const match = (f, sub) => f === 'all' || (f.length === 1 ? sub[0] === f : sub === f);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const asked = () => { const c = {}; P.forEach(p => p.qs.forEach(q => { c[q[2]] = (c[q[2]] || 0) + 1; })); return c; };
const pastFor = id => { const o = []; P.forEach(p => p.qs.forEach(q => { if (q[2] === id) o.push([p, q]); })); return o; };

function topicCards() {
  return `<div class="cards five">${T.map(t => {
    const keys = t.subs.filter(s => s.key).length, done = t.subs.filter(s => rev[s.id]).length;
    return `<a class="card tcard ${tc(t.n)}" href="#t-${t.n}"><span class="tag">Topic ${t.n}</span><h3>${esc(t.name)}</h3><ul>${t.subs.map(s => `<li>${s.id} ${esc(s.name)}</li>`).join('')}</ul>
    <div class="foot"><span>${keys ? '★ ' + keys + ' key study' : 'Open'} →</span><span class="ring" aria-label="${done} of 3 reviewed">${t.subs.map(s => `<i class="${rev[s.id] ? 'on' : ''}"></i>`).join('')}</span></div></a>`;
  }).join('')}</div>`;
}

// ---------- home ----------
function home() {
  const c = asked(), never = SUBS.filter(s => !c[s.id]), once = SUBS.filter(s => c[s.id] === 1);
  return `<section class="hero"><div class="wrap">
  <span class="badge">Free <i></i> Cambridge 9990 <i></i> Papers 3 &amp; 4</span>
  <h1>Health Psychology, made simple.</h1>
  <p class="lede">Every subtopic, key study and past-paper question in one place. Read it short, then test yourself.</p>
  <div class="btns"><a class="pill" href="#topics">Start revising →</a><a class="pill o" href="#cards">Flashcards</a></div>
  <div class="frame"><div class="bar"><i></i><i></i><i></i><span>healthpsych · flashcards</span></div>
   <div class="in"><div class="demo" id="demo" role="button" tabindex="0" aria-label="Flip the example card"><span class="tag t3">★ Brudvik et al. (2016)</span><p class="q">Who rated children's pain the lowest?</p><p class="mute small" id="demohint">Tap to reveal →</p></div>
   <div class="bars" id="bars" aria-label="Mean pain ratings">${[['Doctor', 3.2], ['Parent', 4.8], ['Child', 5.5]].map(r => `<div class="${r[0] === 'Child' ? 'kid' : ''}"><span>${r[0]}</span><b><i data-w="${r[1] * 10}"></i></b><em data-v="${r[1]}">?</em></div>`).join('')}</div></div></div>
  <div class="stats"><div><b>15</b><span>subtopics</span></div><div><b>5</b><span>key studies</span></div><div><b>${CARDS.length}</b><span>flashcards</span></div><div><b>${PQN}</b><span>past questions mapped</span></div></div>
  </div></section>

  <section class="sect"><div class="wrap"><p class="eyebrow">Topics</p><h2>Pick a topic.</h2><p class="lede">Five topics, three subtopics each. Short notes first, detail one tap away.</p>${topicCards()}</div></section>

  <section class="sect"><div class="wrap"><div class="next"><div><h3>Likely on your next paper.</h3><p class="op">Never asked in Papers 3 or 4 since the 2024 syllabus began.</p></div><div>
   ${never.map(s => `<a href="#${hs(s.id)}">${s.id} ${esc(s.name)}<span>Never asked</span></a>`).join('')}${once.map(s => `<a href="#${hs(s.id)}">${s.id} ${esc(s.name)}<span>Asked once</span></a>`).join('')}</div></div></div></section>

  <section class="sect"><div class="wrap"><p class="eyebrow">Tools</p><h2>Everything to prepare.</h2><p class="lede">Built from your notes, your exams and the real papers.</p>
  <div class="cards four">${[['cards', 'Flashcards', 'Spaced repetition. Cards you miss come back sooner.', dueN() + ' due'], ['practice', 'Practice questions', 'Exam-style questions you mark yourself, tick by tick.', Q.length + ' questions'], ['papers', 'Past papers', 'Every 2024–25 Health question, tagged and timed, plus papers back to 2020.', P.length + ' papers'], ['mistakes', 'My exam mistakes', 'Every mark you lost, and how to get it back.', M.length + ' fixes']].map(x => `<a class="card tcard" href="#${x[0]}">${ic(x[0])}<h3>${x[1]}</h3><p class="mute">${x[2]}</p><div class="foot"><span>Open →</span><span class="mute">${x[3]}</span></div></a>`).join('')}</div></div></section>

  <section class="sect"><div class="wrap"><p class="eyebrow">How it works</p><h2>Learn. Recall. Practise.</h2>
  <div class="steps">${[['Learn', 'Read one subtopic. The short version first, tap for detail.'], ['Recall', 'Do the flashcards. Say the answer before you flip.'], ['Practise', 'Answer exam questions, then a timed past paper.']].map((x, i) => `<div class="card"><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>`;
}
function topics() {
  return `<section class="page"><div class="wrap">${head('<a href="#home">Home</a> / Topics', '', 'Topics', 'Five topics, fifteen subtopics. ★ marks a key study for Paper 4.')}${topicCards()}</div></section>`;
}
function topic(n) {
  const t = T.find(x => x.n == n); if (!t) return nf();
  return `<section class="page"><div class="wrap ${tc(t.n)}">${head('<a href="#topics">Topics</a> / Topic ' + t.n, `<span class="tag">Topic ${t.n}</span>`, esc(t.name), '')}
  <div class="cards">${t.subs.map(s => `<a class="card tcard" href="#${hs(s.id)}"><span class="tag">${s.id}</span><h3>${esc(s.name)}</h3><ul>${s.studies.map(st => `<li>${esc(st.n)}</li>`).join('')}${s.key ? `<li><b style="color:var(--ink)">★ ${esc(K[s.key].name)}</b></li>` : ''}</ul><div class="foot"><span>Open →</span><span class="mute">${rev[s.id] ? '✓ Reviewed' : s.terms.length + ' terms'}</span></div></a>`).join('')}</div></div></section>`;
}

// ---------- subtopic ----------
let tab = 'learn';
const TABS = [['learn', 'Learn'], ['studies', 'Studies'], ['evaluate', 'Evaluate'], ['debates', 'Debates']];
function sub(id) {
  const s = byId(id); if (!s) return nf();
  const i = SUBS.indexOf(s), pv = SUBS[i - 1], nx = SUBS[i + 1];
  return `<section class="page"><div class="narrow ${tc(s.topic.n)}">
  ${head(`<a href="#topics">Topics</a> / <a href="#t-${s.topic.n}">${esc(s.topic.short)}</a>`, `<span class="tag">${s.id}</span>`, esc(s.name), '')}
  <div class="seg" role="tablist">${TABS.map(t => `<button role="tab" data-tab="${t[0]}" class="${tab === t[0] ? 'on' : ''}" aria-selected="${tab === t[0]}">${t[1]}</button>`).join('')}</div>
  <div class="panel" id="panel">${panel(s)}</div>
  <div class="foot2 noprint"><button class="pill" data-go="cards" data-sub="${s.id}">Flashcards for ${s.id}</button><button class="pill o" data-go="practice" data-sub="${s.id}">Practice ${s.id}</button><label class="switch"><input type="checkbox" id="rv${s.id.replace('.', '')}" data-rev="${s.id}" ${rev[s.id] ? 'checked' : ''}><i></i>Reviewed</label></div>
  <div class="pnav noprint">${pv ? `<a class="pill o sm" href="#${hs(pv.id)}">← ${pv.id}</a>` : '<span></span>'}${nx ? `<a class="pill o sm" href="#${hs(nx.id)}">${nx.id} →</a>` : ''}</div>
  </div></section>`;
}
function panel(s) {
  if (tab === 'learn') {
    const pq = pastFor(s.id);
    return s.terms.map(t => `<button class="row" data-row><span class="t">${esc(t[0])}</span><span class="g">${esc(G[t[0]])}</span><span class="full">${esc(t[1])}</span></button>`).join('')
      + `<div class="asked">${pq.length ? `<p><b>Asked ${pq.length}× since 2024</b></p>${pq.map(([p, q]) => `<p class="mute">${esc(p.s)} · Paper ${p.p} · ${esc(q[3])}</p>`).join('')}` : `<p><b>Never asked since 2024.</b> <span class="mute">A strong bet for the next paper.</span></p>`}</div>`;
  }
  if (tab === 'studies') {
    const k = s.key && K[s.key];
    return (k ? `<a class="keycard" href="#k-${s.key}"><div><small>★ Key study · Paper 4 detail</small><b>${esc(k.name)}</b><p>${esc(KX[s.key].line)}</p></div><span class="arr">→</span></a>` : '')
      + s.studies.map((st, i) => `<div class="card study"><h3>${esc(st.n)}</h3><div class="chips">${st.hook.split(' · ').map(h => `<span>${esc(h)}</span>`).join('')}</div>
      <dl class="dl"><dt>Did</dt><dd>${esc(SH[st.n][0])}</dd><dt>Found</dt><dd>${esc(SH[st.n][1])}</dd></dl>
      <button class="more-btn" data-more="d${i}">Full details +</button><div class="detail" id="d${i}">${[['Aim', st.a], ['Sample', st.s], ['Method', st.m], ['Results', st.r], ['Conclusion', st.c]].map(r => `<p><b>${r[0]}.</b> ${esc(r[1])}</p>`).join('')}</div></div>`).join('')
      + (!s.studies.length && !k ? '<p class="mute" style="text-align:center">No named study here – use the treatments in Learn as your examples.</p>' : '');
  }
  if (tab === 'evaluate') {
    return `<div class="ev"><div class="card s"><h3>Strengths</h3>${s.ev.s.map(e => `<p>${esc(e[0])}<span>${esc(e[1])}</span></p>`).join('')}</div><div class="card w"><h3>Weaknesses</h3>${s.ev.w.map(e => `<p>${esc(e[0])}<span>${esc(e[1])}</span></p>`).join('')}</div></div>`
      + (s.methods ? `<div class="asked">${s.methods.map(m => `<p><b>${esc(m[0])}.</b> <span class="mute">${esc(m[1])}</span></p>`).join('')}</div>` : '');
  }
  return s.ids.map(d => `<div class="card dbt"><span class="tag">${esc(I[d.i])}</span><p>${esc(d.t)}</p></div>`).join('')
    + `<p class="mute small" style="text-align:center;margin-top:18px">A strong link: name it → give the evidence → say what it means.</p>`;
}

// ---------- key study ----------
let ktab = 'overview';
const KT = [['overview', 'Overview', [0, 1, 2, 3]], ['method', 'Method', [4, 5, 6, 7]], ['results', 'Results', [8, 9]], ['evaluate', 'Evaluate']];
function key(id) {
  const k = K[id]; if (!k) return nf();
  const s = byId(k.sub);
  return `<section class="page"><div class="narrow ${tc(s.topic.n)}">
  ${head(`<a href="#t-${s.topic.n}">${esc(s.topic.short)}</a> / <a href="#${hs(s.id)}">${s.id} ${esc(s.name)}</a>`, `<span class="tag">★ Key study</span>`, esc(k.name), esc(KX[id].line))}
  <div class="kstats">${KX[id].stats.map(x => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>
  <div class="seg" role="tablist">${KT.map(t => `<button role="tab" data-ktab="${t[0]}" class="${ktab === t[0] ? 'on' : ''}" aria-selected="${ktab === t[0]}">${t[1]}</button>`).join('')}</div>
  <div class="panel" id="kpanel">${kpanel(k)}</div>
  <div class="foot2 noprint"><button class="pill" data-go="cards" data-sub="${s.id}">Flashcards for ${s.id}</button><a class="pill o" href="#${hs(s.id)}">Back to ${s.id}</a></div></div></section>`;
}
function kpanel(k) {
  const t = KT.find(x => x[0] === ktab);
  if (t[2]) return t[2].map(i => `<div class="card ksec"><h3>${esc(k.sections[i][0])}</h3><p>${esc(k.sections[i][1])}</p></div>`).join('');
  return `<div class="card ksec">${k.evals.map(e => `<div class="ke"><span class="${e[0] === '+' ? '' : e[0] === '−' ? 'm' : 'pm'}">${e[0] === '+' ? '+' : e[0] === '−' ? '−' : '±'}</span><div><b>${esc(e[1])}.</b> ${esc(e[2])}</div></div>`).join('')}</div>`
    + k.ids.map(d => `<div class="card dbt"><span class="tag">${esc(I[d.i])}</span><p>${esc(d.t)}</p></div>`).join('');
}

// ---------- flashcards ----------
let deck = [], cur = 0, shown = false, cf = { sub: 'all', mode: 'due' };
function buildDeck() {
  let pool = CARDS.filter(c => cf.sub === 'mist' ? c.mist : match(cf.sub, c.sub));
  if (cf.mode === 'due') pool = [...pool.filter(c => srs[c.id] && srs[c.id].d <= day()), ...pool.filter(isNew).slice(0, 20)];
  deck = shuffle(pool).sort((a, b) => (b.mist ? 1 : 0) - (a.mist ? 1 : 0)); cur = 0; shown = false;
}
function cards() {
  return `<section class="page"><div class="wrap">${head('<a href="#home">Home</a> / Flashcards', '', 'Flashcards', 'Say the answer out loud, then tap to check.')}
  <div class="ctrl"><select id="cfs" aria-label="Which cards">${subOpts(cf.sub, `<option value="mist" ${cf.sub === 'mist' ? 'selected' : ''}>My exam slips</option>`)}</select>
  <select id="cfm" aria-label="Which order"><option value="due" ${cf.mode === 'due' ? 'selected' : ''}>Due + 20 new</option><option value="all" ${cf.mode === 'all' ? 'selected' : ''}>All, shuffled</option></select></div>
  <div class="study-app" id="cz"></div></div></section>`;
}
function drawCard() {
  const z = document.getElementById('cz'); if (!z) return;
  if (cur >= deck.length) { z.innerHTML = `<div class="card done" style="margin-top:28px"><b>${deck.length ? 'Done ✓' : 'All caught up ✓'}</b><p class="mute" style="margin:10px 0 22px">${dueN()} cards due overall · ${CARDS.filter(isNew).length} not seen yet.</p><button class="pill" id="allcards">Study this set anyway</button></div>`; return; }
  const c = deck[cur], s = byId(c.sub);
  z.innerHTML = `<div class="prog"><span>${cur + 1} / ${deck.length}</span><span class="b"><i style="width:${Math.round(cur / deck.length * 100)}%"></i></span></div>
  <div class="card fc ${c.mist ? 't3' : tc(s.topic.n)}" id="fc" role="button" tabindex="0" aria-label="Flip card"><span><span class="tag">${esc(c.tag)}</span></span><p class="front">${esc(c.f)}</p>${shown ? `<p class="back">${esc(c.b)}</p>${c.x ? `<p class="more">${esc(c.x)}</p>` : ''}` : '<p class="hint">Tap to reveal</p>'}</div>
  ${shown ? `<div class="grade"><button class="pill o again" data-g="0">Again</button><button class="pill o" data-g="1">Good</button><button class="pill" data-g="2">Easy</button></div>` : ''}`;
}
function grade(g) {
  const c = deck[cur], r = srs[c.id] || { b: 1 };
  if (g === 0) { r.b = 1; r.d = day(); deck.push(c); } else { r.b = Math.min(6, r.b + g); r.d = day(GAP[r.b]); }
  srs[c.id] = r; save('hp-srs-v1', srs); cur++; shown = false; drawCard();
}

// ---------- practice ----------
let qf = { sub: 'all', m: 'all' }, ql = [], qi = 0, qshow = false, typing = load('hp-type', false);
function buildQ() { ql = shuffle(Q.map((q, i) => Object.assign(q, { i })).filter(q => match(qf.sub, q.sub) && (qf.m === 'all' || String(q.m) === qf.m))); qi = 0; qshow = false; }
function practice() {
  return `<section class="page"><div class="wrap">${head('<a href="#home">Home</a> / Practice', '', 'Practice questions', 'Answer first. Then reveal the mark scheme and tick what you got.')}
  <div class="ctrl"><select id="qfs" aria-label="Topic">${subOpts(qf.sub)}</select><select id="qfm" aria-label="Marks"><option value="all">Any marks</option>${[2, 4, 6, 10].map(m => `<option value="${m}" ${qf.m == m ? 'selected' : ''}>${m} marks</option>`).join('')}</select>
  <label class="switch"><input type="checkbox" id="typing" ${typing ? 'checked' : ''}><i></i>Type answer</label></div>
  <div class="study-app" id="qz" style="margin-top:28px"></div></div></section>`;
}
function drawQ() {
  const z = document.getElementById('qz'); if (!z) return;
  if (!ql.length) { z.innerHTML = '<p class="mute" style="text-align:center">No questions for that filter.</p>'; return; }
  const q = ql[qi % ql.length], s = byId(q.sub), last = exh[q.i];
  const how = { 10: '4 marks for the named issue + 2 marks each for three more.', 6: 'Three points, each identified and explained.', 4: 'Two different points, each explained.', 2: 'One point plus detail or an example.' }[q.m];
  z.innerHTML = `<div class="card qc ${tc(s.topic.n)}"><span class="m">${q.m} marks</span> <span class="tag">${q.sub} ${esc(s.name)}</span>
  <p class="q">${esc(q.q)}</p><p class="how">${how}${last ? ` Last time: ${last.s}/${last.t}.` : ''}</p>
  ${typing ? `<textarea id="ans${q.i}" aria-label="Your answer" placeholder="Your answer…"></textarea>` : ''}
  ${qshow ? `${q.tip ? `<p class="tip">${esc(q.tip)}</p>` : ''}<div class="ticks">${q.pts.map((p, j) => `<label><input type="checkbox" id="tk${q.i}_${j}" data-tk>${esc(p)}</label>`).join('')}</div>
   <div class="sc"><b id="qsc">0 / ${q.m}</b><button class="pill" id="qsave">Save &amp; next →</button></div>`
   : `<div class="acts"><button class="pill" id="qrev">Reveal mark scheme</button><button class="pill o" id="qskip">Skip</button></div>`}
  </div><p class="mute small" style="text-align:center;margin-top:14px">${qi % ql.length + 1} of ${ql.length} · <a href="#${hs(q.sub)}" style="text-decoration:underline">open notes</a></p>`;
}
function qScore() {
  const q = ql[qi % ql.length], n = document.querySelectorAll('[data-tk]:checked').length, sc = Math.min(q.m, q.m === 10 ? n : Math.round(n * q.m / q.pts.length));
  const el = document.getElementById('qsc'); if (el) el.textContent = sc + ' / ' + q.m; return sc;
}

// ---------- past papers ----------
let pp = 3;
function papers() {
  const c = asked(), mx = Math.max(...Object.values(c));
  return `<section class="page"><div class="narrow">${head('<a href="#home">Home</a> / Past papers', '', 'Past papers', 'Every Health question on the current syllabus (June 2024 – June 2025), plus older papers back to 2020.')}
  <div class="seg" role="tablist">${[3, 4].map(n => `<button role="tab" data-pp="${n}" class="${pp === n ? 'on' : ''}" aria-selected="${pp === n}">Paper ${n}</button>`).join('')}<button role="tab" data-pp="0" class="${pp === 0 ? 'on' : ''}" aria-selected="${pp === 0}">What's asked most</button></div>
  <div id="ppanel" class="panel">${pp ? paperList(pp) : `<div class="freq">${SUBS.map(s => `<a href="#${hs(s.id)}" class="${tc(s.topic.n)} ${c[s.id] ? '' : 'zero'}"><b>${s.id}</b><span>${esc(s.name)}</span><em>${c[s.id] || 0}</em><span class="bw"><i style="width:${(c[s.id] || 0) / mx * 100}%"></i></span></a>`).join('')}</div><p class="mute small" style="margin-top:16px">Red = never asked yet.</p>`}</div>
  <p class="mute small" style="text-align:center;margin-top:28px">Papers open on Physics &amp; Maths Tutor. Newer series: <a href="https://www.savemyexams.com/a-level/psychology/cie/past-papers/" target="_blank" rel="noopener" style="text-decoration:underline">Save My Exams</a>.</p></div></section>`;
}
function paperList(n) {
  const list = P.filter(p => p.p === n), yrsOf = arr => [...new Set(arr.map(p => p.s.split(' ')[1]))].sort().reverse();
  const cur = list.filter(p => !p.old), old = list.filter(p => p.old);
  const mins = n === 3 ? 45 : 27;
  const row = p => `<div class="prow"><div class="top"><span class="ses">${p.s.split(' ')[0]}</span><span class="nm">9990/${p.v.map(v => n + '' + v).join(' & ')}</span>
      <span class="lk"><a class="pill o sm" href="${esc(p.links[0].qp)}" target="_blank" rel="noopener">Questions (PDF)</a><a class="pill sm" href="${esc(p.links[0].ms)}" target="_blank" rel="noopener">Mark scheme</a></span></div>${p.old ? '' : `
      <details><summary>What was asked · start timer</summary>${p.qs.map(q => `<div class="qq"><span>Q${q[0]}</span><a href="#${hs(q[2])}">${q[2]}</a><span>[${q[1]}] ${esc(q[3])}</span></div>`).join('')}
      <div class="acts"><button class="pill sm" data-timer="${mins}" data-label="${esc(p.s)} P${n}">${mins}-min timer</button>${n === 4 ? `<button class="pill o sm" data-timer="36" data-label="Planning question">Planning · 36 min</button>` : ''}</div></details>`}</div>`;
  const years = arr => yrsOf(arr).map(y => `<p class="year">${y}</p>` + arr.filter(p => p.s.endsWith(y)).map(row).join('')).join('');
  return `<p class="mute small" style="text-align:center">${n === 3 ? 'Health section = 30 marks · about 45 minutes.' : 'Section A Health = 18 marks · 27 min. Planning question = 24 marks · 36 min.'} /${n}1 and /${n}3 share the same Health questions.</p>`
    + years(cur)
    + (old.length ? `<div class="card oldh"><h3>Older papers · 2020–2023</h3><p class="mute small">Set before the 2024 syllabus change, so some studies and question styles differ from what you'll sit. Use them for extra practice; the mark schemes still show what examiners reward. November 2022 isn't available.</p></div>` + years(old) : '');
}
let tl = 0, tr = false, ti = null;
const tick = () => { document.getElementById('tclock').textContent = tl ? Math.floor(tl / 60) + ':' + String(tl % 60).padStart(2, '0') : "Time's up"; };
function timer(min, label) { tl = min * 60; tr = true; document.getElementById('tlabel').textContent = label; document.getElementById('timer').style.display = 'flex'; document.getElementById('tpause').textContent = 'Pause'; tick(); clearInterval(ti); ti = setInterval(() => { if (tr && tl > 0) { tl--; tick(); } }, 1000); }

// ---------- debates, mistakes, planning ----------
function debates() {
  const ks = Object.keys(I);
  return `<section class="page"><div class="wrap">${head('<a href="#home">Home</a> / Debates', '', 'Issues &amp; debates', 'Each dot is a link you can use in a 10-mark answer. Tap one.')}
  <div class="gridw"><table class="grid"><thead><tr><th></th>${ks.map(k => `<th>${esc(I[k])}</th>`).join('')}</tr></thead><tbody>
  ${SUBS.map(s => { const all = s.ids.concat(s.key ? K[s.key].ids : []); return `<tr class="${tc(s.topic.n)}"><td>${s.id}</td>${ks.map(k => `<td>${all.some(d => d.i === k) ? `<button aria-label="${esc(s.id + ' ' + I[k])}" data-cell="${s.id}|${k}"></button>` : ''}</td>`).join('')}</tr>`; }).join('')}
  </tbody></table></div><div id="gout" class="narrow" style="margin-top:24px;padding:0"></div></div></section>`;
}
function cell(v) {
  const [id, k] = v.split('|'), s = byId(id);
  const all = s.ids.filter(d => d.i === k).map(d => [s.name, d.t]).concat(s.key ? K[s.key].ids.filter(d => d.i === k).map(d => ['★ ' + K[s.key].name, d.t]) : []);
  document.getElementById('gout').innerHTML = `<div class="${tc(s.topic.n)}">${all.map(a => `<div class="card dbt"><span class="tag">${id} · ${esc(I[k])}</span><p><b>${esc(a[0])}.</b> ${esc(a[1])}</p></div>`).join('')}<p style="text-align:center"><a class="pill o sm" href="#${hs(id)}">Open ${id}</a></p></div>`;
}
function mistakes() {
  return `<section class="page"><div class="narrow">${head('<a href="#home">Home</a> / Mistakes', '', 'My exam mistakes', 'Every mark lost on the five topic exams, and what earns it.')}
  <div class="foot2" style="margin:24px 0 28px"><button class="pill" data-go="cards" data-sub="mist">Drill these as flashcards</button></div>
  ${M.map(m => { const s = byId(m.sub); return `<div class="card mist ${tc(s.topic.n)}"><span class="tag">${m.sub} ${esc(s.name)}</span><p class="x">✕ ${esc(m.was)}</p><p class="y">✓ ${esc(m.fix)}</p></div>`; }).join('')}</div></section>`;
}
function planning() {
  const pq = []; P.forEach(p => p.qs.forEach(q => { if (q[1] === 24) pq.push([p, q]); }));
  return `<section class="page"><div class="narrow">${head('<a href="#home">Home</a> / Planning', '', 'The planning question', 'Paper 4, Section B. 24 marks. Same shape every time.')}
  <div style="margin-top:30px">${window.PLANNING.map((x, i) => `<div class="card plan"><h3>${esc(x[0])}</h3><p class="mute">${esc(x[1])}</p></div>`).join('')}</div>
  <p class="year">Past planning questions</p>${pq.map(([p, q]) => `<div class="prow"><div class="top"><span class="ses">${esc(p.s)}</span><span class="nm" style="font-size:15.5px">${esc(q[3].replace('PLAN: ', ''))}</span><a class="pill o sm" href="#${hs(q[2])}">${q[2]}</a></div></div>`).join('')}</div></section>`;
}
function review() {
  return `<section class="page review"><div class="narrow">${head('<a href="#home">Home</a> / Full review', '', 'Health Psychology Review Project', 'M. Erquizi · Cambridge 9990 · all 5 topics, 15 subtopics and 5 key studies. Each subtopic: key content, studies, evaluation, issues and debates.')}
  <p class="noprint mute small" style="text-align:center;margin-top:20px">Everything in full on one page – for the teacher, or to print.</p>
  ${T.map(t => `<h2>Topic ${t.n}: ${esc(t.name)}</h2>${t.subs.map(s => `<h3 class="st">${s.id} ${esc(s.name)}</h3>
   <div class="blk"><b>1 · Key content</b><dl>${s.terms.map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl></div>
   <div class="blk"><b>2 · Studies</b>${s.studies.map(st => `<div class="s"><strong>${esc(st.n)}</strong>${[['Aim', st.a], ['Method', st.m], ['Sample', st.s], ['Result', st.r], ['Conclusion', st.c]].map(r => `<p><b>${r[0]}:</b> ${esc(r[1])}</p>`).join('')}</div>`).join('')}
   ${s.key ? `<div class="s"><strong>★ ${esc(K[s.key].name)} – ${esc(K[s.key].title)}</strong>${K[s.key].sections.map(x => `<p><b>${esc(x[0])}:</b> ${esc(x[1])}</p>`).join('')}<p><b>Evaluation:</b></p>${K[s.key].evals.map(e => `<p>${esc(e[0])} <b>${esc(e[1])}:</b> ${esc(e[2])}</p>`).join('')}<p><b>Issues and debates:</b></p>${K[s.key].ids.map(d => `<p><b>${esc(I[d.i])}:</b> ${esc(d.t)}</p>`).join('')}</div>` : ''}</div>
   <div class="blk"><b>3 · Evaluation</b>${s.ev.s.map(e => `<p>+ ${esc(e[0])} ${esc(e[1])}</p>`).join('')}${s.ev.w.map(e => `<p>− ${esc(e[0])} ${esc(e[1])}</p>`).join('')}${(s.methods || []).map(m => `<p class="mute">${esc(m[0])}: ${esc(m[1])}</p>`).join('')}</div>
   <div class="blk"><b>4 · Issues and debates</b>${s.ids.map(d => `<p><b>${esc(I[d.i])}:</b> ${esc(d.t)}</p>`).join('')}</div>`).join('')}`).join('')}</div></section>`;
}
const nf = () => `<section class="page"><div class="narrow" style="text-align:center"><h1>Not found</h1><p style="margin-top:20px"><a class="pill" href="#home">Home</a></p></div></section>`;

// ---------- router ----------
function navHtml(v) {
  return NAV.map(n => `<a href="#${n[0]}" class="${v === n[0] ? 'on' : ''}">${n[1]}</a>`).join('')
    + `<div class="more"><button id="moreBtn" aria-expanded="false" class="${MORE.some(m => m[0] === v) ? 'on' : ''}">More ▾</button><div class="drop card">${MORE.map(m => `<a href="#${m[0]}">${m[1]}</a>`).join('')}</div></div>`;
}
function route() {
  const h = (location.hash || '#home').slice(1);
  let v = h, html;
  if (h === 'topics') html = topics();
  else if (h.startsWith('t-')) { v = 'topics'; html = topic(h.slice(2)); }
  else if (h.startsWith('s-')) { v = 'topics'; tab = 'learn'; html = sub(h.slice(2).replace('-', '.')); }
  else if (h.startsWith('k-')) { v = 'topics'; ktab = 'overview'; html = key(h.slice(2)); }
  else if (h === 'cards') html = cards();
  else if (h === 'practice') html = practice();
  else if (h === 'papers') html = papers();
  else if (h === 'debates') html = debates();
  else if (h === 'mistakes') html = mistakes();
  else if (h === 'planning') html = planning();
  else if (h === 'review') html = review();
  else { v = 'home'; html = home(); }
  app.innerHTML = html + foot();
  document.getElementById('nav').innerHTML = navHtml(v);
  document.getElementById('sheet').innerHTML = [['home', 'Home'], ...NAV, ...MORE].map(n => `<a href="#${n[0]}">${n[1]}</a>`).join('');
  document.getElementById('sheet').classList.remove('open');
  if (v === 'cards') { buildDeck(); drawCard(); }
  if (v === 'practice') { buildQ(); drawQ(); }
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
addEventListener('scroll', () => document.getElementById('hdr').classList.toggle('sc', scrollY > 8), { passive: true });

// ---------- events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-cell],#fc,#demo,a');
  if (!e.target.closest('.more')) document.querySelector('.more.open')?.classList.remove('open');
  if (!t) return;
  if (t.id === 'menuBtn') { const s = document.getElementById('sheet'); s.classList.toggle('open'); t.setAttribute('aria-expanded', s.classList.contains('open')); return; }
  if (t.id === 'moreBtn') { const m = t.parentElement; m.classList.toggle('open'); t.setAttribute('aria-expanded', m.classList.contains('open')); return; }
  if (t.dataset.go) { if (t.dataset.go === 'cards') cf = { sub: t.dataset.sub, mode: 'all' }; else qf = { sub: t.dataset.sub, m: 'all' }; if (location.hash.slice(1) === t.dataset.go) route(); else location.hash = t.dataset.go; return; }
  if (t.dataset.tab) { tab = t.dataset.tab; const s = byId(location.hash.slice(3).replace('-', '.')); document.getElementById('panel').innerHTML = panel(s); document.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-selected', b === t); }); return; }
  if (t.dataset.ktab) { ktab = t.dataset.ktab; document.getElementById('kpanel').innerHTML = kpanel(K[location.hash.slice(3)]); document.querySelectorAll('[data-ktab]').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-selected', b === t); }); return; }
  if (t.dataset.pp !== undefined) { pp = +t.dataset.pp; route(); return; }
  if (t.hasAttribute('data-row')) { t.classList.toggle('open'); return; }
  if (t.dataset.more) { const d = document.getElementById(t.dataset.more); d.classList.toggle('open'); t.textContent = d.classList.contains('open') ? 'Hide details −' : 'Full details +'; return; }
  if (t.id === 'demo') { document.getElementById('bars').classList.add('on'); document.querySelectorAll('#bars i').forEach(b => { b.style.width = b.dataset.w + '%'; }); document.querySelectorAll('#bars em').forEach(x => { x.textContent = x.dataset.v; }); const h = document.getElementById('demohint'); h.innerHTML = '<b style="color:var(--ink)">The doctor: 3.2 vs the child\'s 5.5.</b> Doctors underestimated pain by 2.3 points.'; return; }
  if (t.id === 'fc') { shown = !shown; drawCard(); return; }
  if (t.dataset.g) { grade(+t.dataset.g); return; }
  if (t.id === 'allcards') { cf.mode = 'all'; buildDeck(); const m = document.getElementById('cfm'); if (m) m.value = 'all'; drawCard(); return; }
  if (t.id === 'qrev') { qshow = true; drawQ(); return; }
  if (t.id === 'qskip') { qi++; qshow = false; drawQ(); return; }
  if (t.id === 'qsave') { const q = ql[qi % ql.length]; exh[q.i] = { s: qScore(), t: q.m }; save('hp-exam-v1', exh); qi++; qshow = false; drawQ(); scrollTo(0, 0); return; }
  if (t.dataset.cell) { document.querySelectorAll('.grid button.sel').forEach(b => b.classList.remove('sel')); t.classList.add('sel'); cell(t.dataset.cell); document.getElementById('gout').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
  if (t.dataset.timer) { timer(+t.dataset.timer, t.dataset.label); return; }
  if (t.id === 'tpause') { tr = !tr; t.textContent = tr ? 'Pause' : 'Resume'; return; }
  if (t.id === 'tstop') { tr = false; clearInterval(ti); document.getElementById('timer').style.display = 'none'; return; }
});
document.addEventListener('keydown', e => {
  if ((e.target.id === 'fc' || e.target.id === 'demo') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape') { document.getElementById('sheet').classList.remove('open'); document.querySelector('.more.open')?.classList.remove('open'); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.rev) { rev[t.dataset.rev] = t.checked; save('hp-rev-v1', rev); }
  if (t.id === 'cfs' || t.id === 'cfm') { cf = { sub: document.getElementById('cfs').value, mode: document.getElementById('cfm').value }; buildDeck(); drawCard(); }
  if (t.id === 'qfs' || t.id === 'qfm') { qf = { sub: document.getElementById('qfs').value, m: document.getElementById('qfm').value }; buildQ(); drawQ(); }
  if (t.id === 'typing') { typing = t.checked; save('hp-type', typing); drawQ(); }
  if (t.dataset.tk !== undefined) qScore();
});
addEventListener('claude:export', e => e.detail?.setRows?.('#app', CARDS.map(c => ({ Subtopic: c.sub, Front: c.f, Back: c.b }))));

route();
}

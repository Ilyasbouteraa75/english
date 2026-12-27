/* ===== أدوات ===== */
const $ = s => document.querySelector(s), A = $('#app');
const sh = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const dq = a => { let r = []; return () => (r.length ? r : (r = sh(a))).pop(); };
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const dayStr = o => { const d = new Date(); d.setDate(d.getDate() - o); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

/* الحرف الكبير للأسماء والضمير I وبداية الجملة، للعرض فقط */
const PROPER = new Set('monday tuesday wednesday thursday friday saturday sunday january february april june july august september october november december algeria morocco tunisia egypt france spain england arabic english french algiers oran constantine london paris sara ali karim'.split(' '));
const word = w => w === 'i' ? 'I' : PROPER.has(w) ? w[0].toUpperCase() + w.slice(1) : w;
const START = new Set('i it he she we they you this that these those my his her where what who when why how which is are do can today yesterday sometimes the'.split(' '));
const show = en => { let t = en.split(' ').map(word).join(' '); if (en === 'march') t = 'March'; if (en === 'may') t = 'May'; t = t.replace(/\bin (march|may)\b/, (m, x) => 'in ' + x[0].toUpperCase() + x.slice(1)); return (IDX[en] && IDX[en].s) || (en.split(' ').length > 2 && START.has(en.split(' ')[0])) ? t[0].toUpperCase() + t.slice(1) : t; };

/* ===== البيانات ===== */
const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const ST = ORDER.filter(k => DATA[k]).map(k => ({ k, t: DATA[k].t, L: DATA[k].t.length * 5 }));
const IDX = {};
ST.forEach(s => s.t.forEach(t => { t.w.forEach(x => IDX[x[0]] = IDX[x[0]] || { ar: x[1], s: 0, k: s.k }); t.s.forEach(x => IDX[x[0]] = IDX[x[0]] || { ar: x[1], s: 1, k: s.k }); }));
/* المسارات: مراحل صغيرة مستقلة عن A1-C2 */
const TRS = TRACKS.map(x => ({ k: 'A2', tr: x.id, t: x.packs, L: x.packs.length * 5 }));
TRS.forEach(s => s.t.forEach(t => { t.w.forEach(x => IDX[x[0]] = IDX[x[0]] || { ar: x[1], s: 0, k: 'A2' }); t.s.forEach(x => IDX[x[0]] = IDX[x[0]] || { ar: x[1], s: 1, k: 'A2' }); }));
const pool = s => s._p || (s._p = s.t.flatMap(x => x.w));
const singles = s => s._w || (s._w = [...new Set(pool(s).map(x => x[0]).filter(w => !w.includes(' ')))]);

/* ===== الحفظ ===== */
const GAP = [1, 1, 3, 7, 14, 30, 60], KEY = 'eng2';
const fresh = () => ({ v: 3, xp: 0, st: {}, streak: 0, best: 0, last: '', srs: {}, dx: {}, ach: {}, gr: {}, sto: {}, sit: {}, tr: {}, tx: {}, ck: {}, gm: {}, fz: 1, mi: 0, mb: 0, track: '', n: {}, goal: 100, ease: 1, acc: .85, set: { snd: 1, rate: .85, theme: '', dz: 0, rem: 0, remT: '19:00' }, on: 0, cur: 0 });
let P;
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const fix = a => { const b = Math.max(0, Math.min(6, a[0] | 0)), u = a[1] | 0; return a.length > 5 ? [b, u, ...a.slice(2, 6).map(x => Math.max(0, x | 0))] : [b, u, Math.min(today(), u - GAP[b]), b > 0 ? 1 : 0, b > 1 ? 1 : 0, b > 2 ? 1 : 0]; };
function adopt(o) {            // يقبل نسخة محفوظة قديمة أو جديدة، ويرمي خطأ إن كانت غير صالحة
  if (!isObj(o) || typeof o.xp !== 'number' || !isFinite(o.xp) || !isObj(o.st)) throw Error('bad');
  const p = fresh();
  for (const k in p) if (k !== 'v' && typeof o[k] === typeof p[k] && Array.isArray(o[k]) === Array.isArray(p[k]) && o[k] !== null) p[k] = o[k];
  p.set = Object.assign(fresh().set, p.set);
  p.set.rate = +p.set.rate || .85; if (!/^\d\d:\d\d$/.test(p.set.remT)) p.set.remT = '19:00';
  const st = {};
  ST.forEach(s => { const x = o.st[s.k]; if (isObj(x)) st[s.k] = { d: Math.max(0, Math.min(s.L, x.d | 0)), x: x.x ? 1 : 0, s: Array.isArray(x.s) ? x.s.map(n => Math.max(0, Math.min(3, n | 0))) : [], ls: isObj(x.ls) ? x.ls : {} }; });
  p.st = st; p.cur = Math.max(0, Math.min(ST.length - 1, p.cur | 0));
  const srs = {}; for (const w in p.srs) if (IDX[w] && Array.isArray(p.srs[w])) srs[w] = fix(p.srs[w]); p.srs = srs; p.ease = Math.max(.6, Math.min(1.6, +p.ease || 1)); p.acc = Math.max(0, Math.min(1, +p.acc || .85));
  if (!o.v) {                  // ترقية من النسخة الأولى: الأخطاء والكلمات المتعلمة تدخل المراجعة الذكية
    const d = today();
    ST.forEach(s => { const n = Math.floor(((st[s.k] || {}).d || 0) / 5); s.t.slice(0, n).forEach((t, i) => t.w.forEach((w, j) => p.srs[w[0]] = fix([2, d + 1 + (i * 3 + j) % 14]))); });
    (Array.isArray(o.wrong) ? o.wrong : []).forEach(w => { if (Array.isArray(w) && IDX[w[0]]) p.srs[w[0]] = fix([0, d]); });
    p.on = p.xp > 0 ? 1 : 0; p.best = p.streak; p.n.lv = ST.reduce((a, s) => a + ((st[s.k] || {}).d || 0), 0); p.n.ex = ST.filter(s => (st[s.k] || {}).x).length;
    ST.forEach((s, i) => { if (st[s.k] && st[s.k].d) p.cur = i; });
  }
  return p;
}
try { const raw = localStorage.getItem(KEY); P = raw ? adopt(JSON.parse(raw)) : fresh(); } catch (e) { P = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const sp = k => P.st[k] || (P.st[k] = { d: 0, x: 0, s: [], ls: {} });
const unlocked = i => i === 0 || !!sp(ST[i - 1].k).x || sp(ST[i].k).d > 0;
/* تجميد السلسلة: يوم غياب يغطيه تجميد واحد. تبدأ بواحد وتربح آخر كل 7 أيام (الحد 2) */
const missed = () => { for (let g = 0; g < 5; g++) if (P.last === dayStr(g)) return Math.max(0, g - 1); return 99; };
const streak = () => missed() <= P.fz ? P.streak : 0;
const todayXP = () => P.dx[today()] || 0;
const count = (k, n = 1) => P.n[k] = (P.n[k] || 0) + n;
function addXP(n) {
  const b = todayXP(); P.xp += n; P.dx[today()] = b + n;
  for (const d in P.dx) if (d < today() - 60) delete P.dx[d];
  if (P.last !== dayStr(0)) { const m = missed(); if (m && m <= P.fz && P.streak) { P.fz -= m; toast('❄️ التجميد أنقذ سلسلتك'); P.streak++; } else P.streak = m ? 1 : P.streak + 1; P.last = dayStr(0); P.best = Math.max(P.best, P.streak); if (P.streak % 7 === 0) P.fz = Math.min(2, P.fz + 1); }
  if (b < P.goal && b + n >= P.goal) { count('goal'); S && (S.goalHit = 1); }
}

/* ===== المراجعة المتباعدة: كل نجاح يبعد الموعد القادم ===== */
const due = () => Object.keys(P.srs).filter(w => IDX[w] && P.srs[w][1] <= today()).sort((a, b) => P.srs[a][1] - P.srs[b][1] || P.srs[a][0] - P.srs[b][0]);
/* الذاكرة: نجاح في الموعد يبعد الموعد القادم، وخطأ ينزل الثبات درجتين.
   والمسافات تتكيف مع ذاكرة كل متعلم (ease) حتى يتذكر حوالي 85% مما يراجعه. */
function touch(w, k, good, re, main) {
  const d = today(), i = 3 + k; let c = P.srs[w];
  if (!c) { if (!main) return; P.srs[w] = c = good ? [1, d + 1, d, 0, 0, 0] : [0, d, d, 0, 0, 0]; if (good) c[i] = 1; return; }
  if (good) {
    c[i] = Math.min(9, c[i] + 1); c[2] = d;
    if (c[1] <= d) { if (re) c[1] = d + 1; else { if (c[0] > 1) P.ease = Math.min(1.6, P.ease * 1.01); c[0] = Math.min(6, c[0] + 1); c[1] = d + Math.max(1, Math.round(GAP[c[0]] * (c[0] > 1 ? P.ease : 1))); } }
  } else if (main) { if (!re && c[0] > 1 && c[1] <= d) P.ease = Math.max(.6, P.ease * .94); if (!re) c[0] = Math.max(0, c[0] - 2); c[1] = d; c[i] = Math.max(0, c[i] - 1); }
}
function learn(st, good) {
  const w = st.w || st.en, k = SKILL[st.k] || 0; if (w && IDX[w]) touch(w, k, good, st.re, 1);
  (st.ws || []).forEach(x => x !== w && IDX[x] && touch(x, k, good, st.re, 0));
}
/* قوة الكلمة الآن (0-1): ثباتها × ما بقي منها في الذاكرة اليوم × المهارات التي أثبتها فيها */
function power(w) { const c = P.srs[w]; if (!c) return 0; return Math.min(1, c[0] / 4) * Math.pow(.85, Math.max(0, today() - c[2]) / (GAP[c[0]] * P.ease)) * ((c[3] > 0) * .4 + (c[4] > 0) * .25 + (c[5] > 0) * .35); }
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const real = k => Math.round(mean(pool(ST.find(s => s.k === k)).map(x => power(x[0]))) * 100);
const unitReal = (k, u) => mean(ST.find(s => s.k === k).t[u].w.map(x => power(x[0])));
const REACH = 70;
const realLevel = () => { let l = ''; for (const s of ST) { if (real(s.k) < REACH) break; l = s.k; } return l; };

/* ===== الصوت ===== */
let VO = [];
const loadV = () => { try { VO = speechSynthesis.getVoices(); } catch (e) {} };
try { loadV(); speechSynthesis.onvoiceschanged = loadV; } catch (e) {}
let talkT;
const talking = (t, rate) => { document.body.classList.add('talks'); clearTimeout(talkT); talkT = setTimeout(() => document.body.classList.remove('talks'), Math.min(9000, 250 + t.length * 62 / rate)); };
const speak = (t, slow) => {
  if (!('speechSynthesis' in window)) return toast('النطق غير مدعوم في هذا الجهاز');
  try {
    const s = speechSynthesis; s.cancel();
    const u = new SpeechSynthesisUtterance(show(t)); u.lang = 'en-US'; u.rate = slow ? .5 : P.set.rate;
    const v = VO.find(x => /^en[-_]US/i.test(x.lang)) || VO.find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
    setTimeout(() => s.speak(u), 60); talking(t, u.rate);
  } catch (e) {}
};
let AC;
function sfx(k) {
  if (!P.set.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const N = { ok: [[660, 0], [990, .09]], bad: [[220, 0], [165, .13]], win: [[523, 0], [659, .1], [784, .2], [1047, .32]], tap: [[520, 0]] }[k];
    N.forEach(([f, t]) => {
      const o = AC.createOscillator(), g = AC.createGain(), a = AC.currentTime + t;
      o.type = k === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(k === 'tap' ? .04 : .16, a + .015); g.gain.exponentialRampToValueAtTime(.0001, a + (k === 'tap' ? .06 : .24));
      o.connect(g).connect(AC.destination); o.start(a); o.stop(a + .3);
    });
  } catch (e) {}
  if (k === 'bad') try { navigator.vibrate && navigator.vibrate(60); } catch (e) {}
}

/* ===== فنّوك: ثعلب الفنك، شخصية التطبيق ===== */
function fox(mood = 'happy', size = 96) {
  const eye = { happy: '<circle cx="46" cy="70" r="5"/><circle cx="74" cy="70" r="5"/><circle cx="48" cy="68" r="1.6" fill="#fff"/><circle cx="76" cy="68" r="1.6" fill="#fff"/>',
    sad: '<circle cx="46" cy="72" r="4.5"/><circle cx="74" cy="72" r="4.5"/><path d="M38 64l10-4M82 64l-10-4" stroke="#12263F" stroke-width="3" stroke-linecap="round"/>',
    wow: '<path d="M40 71q6-8 12 0M68 71q6-8 12 0" fill="none" stroke="#12263F" stroke-width="4" stroke-linecap="round"/>' }[mood];
  const mouth = { happy: '<path d="M52 87q8 7 16 0" fill="none" stroke="#12263F" stroke-width="3" stroke-linecap="round"/>', sad: '<path d="M53 91q7-6 14 0" fill="none" stroke="#12263F" stroke-width="3" stroke-linecap="round"/>', wow: '<path d="M50 86h20q-2 12-10 12t-10-12z" fill="#D9525B"/>' }[mood];
  return `<svg class="fox ${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true"><path d="M34 62Q2 34 12 6Q44 14 54 48z" fill="#E9A15B"/><path d="M86 62Q118 34 108 6Q76 14 66 48z" fill="#E9A15B"/><path d="M36 54Q16 34 19 16Q40 24 48 48z" fill="#F7CDB8"/><path d="M84 54Q104 34 101 16Q80 24 72 48z" fill="#F7CDB8"/><path d="M60 40c24 0 36 16 34 34-2 20-20 34-34 38-14-4-32-18-34-38-2-18 10-34 34-34z" fill="#F2B673"/><path d="M60 72c10-10 28-8 33 4-3 18-19 32-33 36-14-4-30-18-33-36 5-12 23-14 33-4z" fill="#FFF4E3"/><g fill="#12263F">${eye}<path d="M54 79h12q-1 6-6 7-5-1-6-7z"/></g>${mouth}</svg>`;
}
const say = (mood, t, size) => `<div class="say">${fox(mood, size || 84)}<p>${t}</p></div>`;

/* ===== واجهة عامة ===== */
let toastT;
function toast(m) { let n = $('#toast'); n.textContent = m; n.className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => n.className = '', 2600); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const b = document.createElement('div'); b.className = 'conf';
  b.innerHTML = Array.from({ length: 36 }, () => `<i style="left:${Math.random() * 100}%;background:${rnd(['#FFB703', '#1F9D4A', '#D93B43', '#2F7DD1', '#F2B673'])};animation-delay:${(Math.random() * .5).toFixed(2)}s;transform:rotate(${Math.random() * 360 | 0}deg)"></i>`).join('');
  document.body.append(b); setTimeout(() => b.remove(), 2800);
}
const ICON = { home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', train: 'M4 9h3v6H4zM17 9h3v6h-3zM7 11h10v2H7zM1 10.500h2v3H1zM21 10.500h2v3h-2z', book: 'M3 4h7q2 0 2 2 0-2 2-2h7v15h-7q-2 0-2 2 0-2-2-2H3z', me: 'M12 3a4.500 4.500 0 110 9 4.500 4.500 0 010-9zM3 21q0-7 9-7t9 7z' };
let view = 'home';
function page(html, tab) {
  S = null; view = tab || 'sub'; A.innerHTML = html;
  const n = due().length;
  $('#nav').hidden = !tab;
  $('#nav').innerHTML = [['home', 'تعلّم'], ['train', 'تدرّب'], ['book', 'قصص'], ['me', 'أنا']].map(([k, t]) => `<button data-go="${k}" ${tab === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>${t}${k === 'train' && n ? `<em>${n > 99 ? '99+' : n}</em>` : ''}</button>`).join('');
  scrollTo(0, 0);
}
const go = (label, act, cls = '') => `<button class="go ${cls}" data-go="${act}">${label}</button>`;
const link = (label, act) => `<button class="lnk" data-go="${act}">${label}</button>`;
/* كل الأزرار تمر من هنا: data-go="اسم:وسيط:وسيط" */
const ACT = {
  home, realp, texts, txst: i => { P.cur = +i; save(); openU = -1; texts(); }, text: u => text(+u), textQ: (u, e) => textQ(+u, +e), check: c => check(+c), jump: u => jump(+u), sit: i => sit(+i), sitGo: (i, m) => sitGo(+i, m), train, book: stories, me, review, exam, quit, backup, settings, onboard,
  leave: () => { closeAsk(); home(); }, stay: closeAsk,
  stage: i => { P.cur = +i; save(); openU = -1; home(); },
  unit: u => { openU = openU === +u ? -2 : +u; const y = scrollY; home(1); scrollTo(0, y); },
  play: i => play(+i), start: i => play(+i, 1), lesson: u => lesson(+u), practice: u => practice(+u),
  story: i => story(+i), gram: i => gram(+i), gramq: i => gramq(+i), grams, talk, place, placeStart,
  dz: () => { P.set.dz ^= 1; save(); S ? step() : view === 'set' ? settings() : gram(gramAt); }, setdz: () => { P.set.dz ^= 1; save(); settings(); },
  why: t => { P.track = t; save(); onboard2(); }, trk: (j, u) => trackGo(+j, +u), tracks, minute, mission,
  say: () => {}, deaf: () => { if (!S || S.lock) return; earOff = Date.now() + 9e5; step(); }, goal: g => { P.goal = +g; save(); onboardWhy(); },
  begin: () => { P.on = 1; save(); play(0); },
  setgoal: g => { P.goal = +g; save(); settings(); }, snd: () => { P.set.snd ^= 1; save(); sfx('ok'); settings(); },
  rate: r => { P.set.rate = +r; save(); settings(); speak('nice to meet you'); }, theme: t => { P.set.theme = t || ''; save(); theme(); settings(); },
  rem: () => remind(!P.set.rem), imp, copy: () => { const t = $('#bk'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('تم النسخ'), () => { try { document.execCommand('copy'); toast('تم النسخ'); } catch (e) { toast('حدد النص وانسخه بيدك'); } }); }
};
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) return speak(s.dataset.say, s.dataset.slow);
  const b = e.target.closest('[data-go]'); if (!b || b.disabled) return;
  const [f, ...a] = b.dataset.go.split('|'); ACT[f](...a);
});
function theme() { P.set.theme ? document.documentElement.dataset.theme = P.set.theme : delete document.documentElement.dataset.theme; }

/* ===== الخريطة ===== */
let openU = -1;
const KIND = ['كلمات جديدة', 'كلمات جديدة', 'كلمات وجمل', 'جمل ومحادثة', 'تحدّي الوحدة'], KI = ['🌱', '✏️', '🎧', '💬', '🏆'];
/* قصة بعد كل عدد من الوحدات */
const EVERY = { A1: 4, A2: 5 }, storyAfter = (k, u) => { const e = EVERY[k]; if (!e || (u + 1) % e) return -1; const l = STORIES.map((s, i) => i).filter(i => STORIES[i].k === k); const i = l[(u + 1) / e - 1]; return i === undefined ? -1 : i; };
const flame = () => `<header class="hdr"><span title="السلسلة">🔥 ${streak()}</span>${P.fz ? `<span title="تجميد السلسلة" aria-label="تجميد السلسلة: ${P.fz}">❄️ ${P.fz}</span>` : ''}<span title="النقاط">⭐ ${P.xp}</span><span class="gl" title="هدف اليوم"><i style="width:${Math.min(100, todayXP() / P.goal * 100)}%"></i><b>${Math.min(todayXP(), P.goal)}/${P.goal}</b></span></header>`;
const realBar = (k, p) => { const v = real(k); return `<button class="rl" data-go="realp"><span><b>مستواك الحقيقي في ${k}</b><em>${v}%</em></span><i><u style="width:${v}%"></u></i><small>الدروس: ${p.d} من ${ST.find(s => s.k === k).L}. اضغط لترى ماذا تستطيع فعلا.</small></button>`; };
/* صفحة المستوى الحقيقي */
function realp() {
  const s = ST[P.cur], k = s.k, v = real(k), ws = Object.keys(P.srs).filter(w => !IDX[w].s), L = realLevel(), sk = j => ws.length ? Math.round(ws.filter(w => P.srs[w][j] > 0).length / ws.length * 100) : 0;
  const fade = ws.filter(w => P.srs[w][0] > 0).map(w => [w, Math.pow(.85, Math.max(0, today() - P.srs[w][2]) / (GAP[P.srs[w][0]] * P.ease))]).filter(x => x[1] < .87).sort((a, b) => a[1] - b[1]).slice(0, 6), n = due().length;
  const can = (CAN[k] || []).map((c, u) => [c, unitReal(k, u), u]).filter(x => P.srs[s.t[x[2]].w[0][0]] || x[1] > 0);
  const bar = (n, x) => `<div class="sb"><span>${n}</span><i><u style="width:${x}%"></u></i><b>${x}%</b></div>`;
  page(`<div class="top"><button class="x" data-go="home" aria-label="رجوع">✕</button><h1>مستواك الحقيقي</h1></div><div class="card big"><strong>${v}%</strong><p><b>${L ? `وصلت إلى ${L} حقيقي` : `في طريقك إلى ${ST[0].k} حقيقي`}</b></p><p class="sub">هذا الرقم لا يزيد بعدد الدروس، بل بالكلمات التي ما زلت تتذكرها اليوم وتفهمها وتسمعها وتستعملها. إن توقفت عن المراجعة ينزل. عند ${REACH}% تكون المرحلة ثابتة عندك.</p></div>
  <h2>مهاراتك في ما تعلمت</h2><div class="card">${bar('الفهم', sk(3))}${bar('السمع', sk(4))}${bar('التعبير', sk(5))}</div>
  ${fade.length ? `<h2>بدأت تنساها</h2><div class="les">${fade.map(x => `<button class="row" data-say="${x[0]}"><b dir="ltr">${show(x[0])}</b><span>${IDX[x[0]].ar}</span></button>`).join('')}</div>${n ? go('ثبّتها الآن', 'review') : ''}` : ''}
  <h2>في الحياة تستطيع أن</h2>${can.length ? `<div class="cn">${can.map(x => `<div class="${x[1] >= .5 ? 'ok' : ''}"><i aria-hidden="true">${x[1] >= .5 ? '✅' : '⏳'}</i><span>${x[0]}</span><em>${Math.min(100, Math.round(x[1] * 200))}%</em></div>`).join('')}</div>` : `<p class="tip">${CAN[k] ? 'أنهِ أول درس لترى أول قدرة هنا.' : 'هذه القائمة متوفرة في A1 وA2 الآن.'}</p>`}<p class="sub">تقدير مبني على إجاباتك داخل التطبيق، وليس شهادة رسمية.</p>`);
}
function home(keep) {
  if (!P.on) return onboard();
  const s = ST[P.cur], p = sp(s.k), cu = Math.min(Math.floor(p.d / 5), s.t.length - 1), n = due().length;
  if (openU === -1) openU = cu;
  let h = flame() + `<div class="stg">${ST.map((x, i) => `<button data-go="stage|${i}" class="${i === P.cur ? 'on' : ''}" ${unlocked(i) ? '' : 'disabled'}>${x.k}${unlocked(i) ? (sp(x.k).x ? ' ✓' : '') : ' 🔒'}</button>`).join('')}</div>`;
  const greet = todayXP() >= P.goal ? 'أكملت هدف اليوم. كل زيادة ربح لك!' : streak() ? `سلسلتك ${streak()} ${streak() > 10 || streak() < 3 ? 'يوم' : 'أيام'}. نواصل؟` : 'خمس دقائق اليوم تكفي للبداية.';
  h += say(todayXP() >= P.goal ? 'wow' : 'happy', greet);
  const heavy = n >= 20; if (heavy) h += go('ثبّت كلماتك أولا: 15 كلمة تنتظرك', 'review');
  if (p.d < s.L) h += go(`${p.d ? 'واصل' : 'ابدأ'}: ${s.t[cu].n}`, 'play|' + p.d, heavy ? 'alt' : '');
  if (n && !heavy) h += go(n === 1 ? 'راجع كلمة حان موعدها' : `راجع ${n > 15 ? '15 كلمة' : n > 10 ? n + ' كلمة' : n === 2 ? 'كلمتين' : n + ' كلمات'} حان موعدها`, 'review', 'alt');
  h += realBar(s.k, p) + missionCard();
  for (let u = 0; u < s.t.length; u++) {
    const a = u * 5, done = Math.max(0, Math.min(a + 5, p.d) - a), op = openU === u, si = storyAfter(s.k, u);
    h += `<section class="unit c${u % 4} ${done === 5 ? 'ok' : ''} ${op ? 'op' : ''}" ${u === cu ? 'id="cur"' : ''}><button class="uh" data-go="unit|${u}" aria-expanded="${op}"><span>الوحدة ${u + 1}</span><b>${(w => w ? EM[w[0]] + ' ' : '')(s.t[u].w.find(w => EM[w[0]]))}${s.t[u].n}</b><em>${done === 5 ? '✓' : done + '/5'}</em></button>`;
    if (op) {
      h += '<div class="path">' + pose(['read', 'listen', 'speak', 'write', 'build', 'match'][u % 6], done === 5 ? 'wow' : 'happy', 128);
      for (let i = a; i < a + 5; i++) h += `<div class="nd n${i % 5}"><button class="lv ${i < p.d ? 'ok' : i === p.d ? 'cur' : ''}" ${i > p.d ? 'disabled' : ''} data-go="play|${i}" aria-label="${KIND[i % 5]}">${i > p.d ? '🔒' : KI[i % 5]}</button><small>${i < p.d ? '★'.repeat(p.s[i] || 1) : KIND[i % 5]}</small></div>`;
      h += `</div><div class="gd">${go('📒 دليل الوحدة', 'lesson|' + u, 'alt mini')}${u === cu && done < 5 ? link('أعرفها: تجاوزها باختبار', 'jump|' + u) : ''}</div>`;
    }
    h += '</section>';
    if (u % 5 === 4) { const c = (u - 4) / 5, v = P.ck[s.k + c]; h += `<button class="stn ck ${v >= 80 ? 'ok' : ''}" data-go="check|${c}" ${p.d >= a + 5 ? '' : 'disabled'}>${pose('exam', 'happy', 84)}<span><b>اختبار الوحدات ${u - 3}-${u + 1}</b><small>${v === undefined ? (p.d >= a + 5 ? 'كلمات وجمل ونص بأسئلة' : 'يفتح بعد الوحدة ' + (u + 1)) : 'أفضل نتيجة ' + v + '%'}</small></span></button>`; }
    LIFE.forEach((l, j) => { if (l.k === s.k && l.u === u) h += `<button class="stn ${P.sit[j] ? 'ok' : ''}" data-go="sit|${j}" ${p.d >= a + 5 || P.sit[j] ? '' : 'disabled'}><i aria-hidden="true">${l.i}</i><span><b>موقف: ${l.n}</b><small>${P.sit[j] ? '★'.repeat(P.sit[j]) : p.d >= a + 5 ? 'استعمل ما تعلمته' : 'يفتح بعد هذه الوحدة'}</small></span></button>`; });
    if (si >= 0) h += `<button class="stn ${P.sto[si] ? 'ok' : ''}" data-go="story|${si}" ${p.d >= a + 5 || P.sto[si] ? '' : 'disabled'}><i aria-hidden="true">${STORIES[si].i}</i><span><b>قصة: ${STORIES[si].n}</b><small>${P.sto[si] ? 'قرأتها ✓' : p.d >= a + 5 ? 'افتحها الآن' : 'تفتح بعد هذه الوحدة'}</small></span></button>`;
  }
  const need = Math.ceil(s.L * .6);
  h += p.x ? `<div class="pass">🎓 اجتزت اختبار ${s.k}</div>` : p.d >= need ? go(`اختبار ${s.k} النهائي`, 'exam') : `<p class="sub">يفتح اختبار ${s.k} بعد ${need} درسا.</p>`;
  if (!p.x) h += link('مستواي أعلى من هذا: اختبار تحديد المستوى', 'place');
  page(h, 'home');
  if (!keep && cu > 0 && openU === cu) { const c = $('#cur'); c && c.scrollIntoView({ block: 'center' }); }
}
/* الدليل اختياري: التعلم نفسه يحدث داخل التمارين */
function lesson(u) {
  const s = ST[P.cur], t = s.t[u]; if (!t) return home(); const g = t.g && tipOf(s.k, u);
  const row = p => `<button class="row" data-say="${p[0]}"><b dir="ltr">${EM[p[0]] ? EM[p[0]] + ' ' : ''}${show(p[0])}</b><span>${p[1]}</span></button>`;
  page(`<div class="top"><button class="x" data-go="home" aria-label="رجوع">✕</button><h1>${t.n}</h1></div><p class="sub">هذا مرجع ترجع إليه متى شئت. لا تحفظه، فالكلمات تتعلمها داخل التمارين.</p>${g ? `<p class="tip"><bdi>${g}</bdi></p>` : ''}<h2>جمل الوحدة</h2><div class="les one">${t.s.map(row).join('')}</div><h2>كلماتها</h2><div class="les">${t.w.map(row).join('')}</div>${go('تدرب بدون قلوب', 'practice|' + u, 'alt')}`);
}

/* ===== الشخصيات وفقاعة الكلام ===== */
const CREW = ['fox', 'amine', 'lina', 'jeddi', 'khalti', 'tom', 'fox', 'emma', 'doctor', 'waiter', 'boss'];
const who = (n, mood, size) => { const c = CREW[n % CREW.length]; return c === 'fox' ? fox(mood, size) : person(c, mood, size); };
/* معنى كلمة داخل جملة، مع رد الكلمة إلى أصلها */
const stems = w => [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/(.)\1ing$/, '$1'), w.replace(/ing$/, 'e'), w.replace(/ing$/, ''), w.replace(/ied$/, 'y'), w.replace(/ed$/, ''), w.replace(/d$/, '')];
const gloss = w => { w = w.toLowerCase().replace(/[^a-z']/g, ''); for (const x of stems(w)) { if (GL[x]) return GL[x]; if (IDX[x]) return IDX[x].ar; } return ''; };
const hints = en => { const a = en.split(' '), cap = show(en).split(' '); return a.map((w, i) => { const m = gloss(w); return m ? `<button class="wd" data-tip="${m}" data-w="${w.replace(/[^a-zA-Z']/g, '')}">${cap[i]}</button>` : `<span>${cap[i]}</span>`; }).join(' '); };
const bubble = (en, n = S.k) => `<div class="say talk">${who(n, 'happy', 92)}<div class="bb" dir="ltr"><button class="sp" data-say="${en.replace(/"/g, '')}" aria-label="استمع">🔊</button><p>${hints(en)}</p></div></div>`;
document.addEventListener('click', e => {
  const o = $('.tipb'); if (o) o.remove(); const w = e.target.closest('[data-tip]'); if (!w) return;
  speak(w.dataset.w); const i = document.createElement('i'); i.className = 'tipb'; i.dir = 'rtl'; i.textContent = w.dataset.tip; document.body.append(i);
  const b = w.getBoundingClientRect(), z = i.getBoundingClientRect(); i.style.left = Math.max(8, Math.min(innerWidth - z.width - 8, b.left + b.width / 2 - z.width / 2)) + scrollX + 'px'; i.style.top = b.bottom + 6 + scrollY + 'px';
});

/* ===== بناء التمارين ===== */
const dist = (pl, it, i, n) => { const seen = new Set([it[i]]), r = []; for (const x of sh(pl)) if (x[0] !== it[0] && x[1] !== it[1] && !seen.has(x[i])) { seen.add(x[i]); r.push(x[i]); if (r.length === n) break; } return r; };
const words = (s, u) => s.t[u].w;
/* عبارة قصيرة تحتوي الكلمة: من مادة A1، أو من جمل الوحدة، أو من جمل المرحلة */
function phrase(w, s, u) {
  if (PH[w]) return PH[w]; const has = x => (' ' + x[0] + ' ').includes(' ' + w + ' ') || (!w.includes(' ') && x[0].split(' ').some(y => stems(y).includes(w)));
  const near = s.t[u].s.filter(has); if (near.length) return rnd(near);
  const far = s.t.slice(0, u + 1).flatMap(t => t.s).filter(has); return far.length ? far.sort((a, b) => a[0].length - b[0].length)[0] : null;
}
const arWords = (s, u, not) => sh([...new Set([...s.t[u].w.map(w => (PH[w[0]] || w)[1]), ...s.t[u].s.map(x => x[1])].flatMap(x => x.split(' ')))]).filter(x => !not.includes(x));
const G = {
  pic: (it, s) => { const me = EM[it[0]], seen = new Set([me]), o = []; for (const x of sh(pool(s))) { const e = EM[x[0]]; if (e && !seen.has(e) && x[1] !== it[1]) { seen.add(e); o.push(x[0]); if (o.length === 3) break; } } return { k: 'pic', en: it[0], ar: it[1], o: sh([it[0], ...o]) }; },
  /* نعلّم أولا ثم نسأل: بطاقة شرح، وبعدها سؤال سهل عن الكلمة نفسها */
  intro: (it, s, u) => [{ k: 'tc', nw: 1, en: it[0], ar: it[1], ph: phrase(it[0], s, u) }, EM[it[0]] ? G.pic(it, s) : G.r(it, s)],
  /* كلمتان أو ثلاث متشابهة في الصوت أو الكتابة */
  mp: (it, s) => { const w = it[0], c = sh(singles(s)).filter(x => x !== w && IDX[x].ar !== it[1] && Math.abs(x.length - w.length) < 2 && (lev(x, w) < 3 || (x[0] === w[0] && x.slice(-1) === w.slice(-1)))); return c.length && !w.includes(' ') ? { k: 'mp', en: w, ar: it[1], o: sh([w, ...c.slice(0, 2)]) } : G.h(it, s); },
  tf: (p, s, u, w) => { const ok = Math.random() < .5, o = sh(s.t[u].w.map(x => PH[x[0]]).concat(s.t[u].s).filter(x => x && x[1] !== p[1]))[0]; return { k: 'tf', en: p[0], ar: p[1], w, sh: ok || !o ? p[1] : o[1], a: ok || !o ? 'صحيحة' : 'خاطئة', o: ['صحيحة', 'خاطئة'] }; },
  /* جملة فيها خطأ واحد من قواعد المرحلة */
  er: k => { const g = sh(GRAMMAR.map((x, i) => [x, i]).filter(x => x[0].k === k)); for (const [x, gi] of g) for (const q of sh(x.q)) { const bad = q[2 + (Math.random() * 2 | 0)]; if (!bad.includes(' ') && !q[1].includes(' ') && q[0].includes('___')) return { k: 'er', gi, bad, good: q[1], full: q[0].replace('___', bad), right: q[0].replace('___', q[1]) }; } return null; },
  sen: x => ({ k: 'tc', sn: 1, en: x[0], ar: x[1] }),
  ea: (p, s, u, w) => ({ k: 'ea', en: p[0], ar: p[1], w, x: arWords(s, u, p[1].split(' ')).slice(0, 3) }),
  lb: (p, s, u, w) => ({ k: 'lb', en: p[0], ar: p[1], w, x: sh(singles(s)).filter(y => !p[0].split(' ').includes(y)).slice(0, 2) }),
  q: (it, s, b) => ({ k: 'q', ar: it[1], en: it[0], o: sh([it[0], ...dist(pool(s), it, 0, b > 1 ? 3 : 2)]) }),
  h: (it, s) => ({ k: 'h', ar: it[1], en: it[0], o: sh([it[1], ...dist(pool(s), it, 1, 3)]) }),
  r: (it, s) => ({ k: 'rd', ar: it[1], en: it[0], o: sh([it[1], ...dist(pool(s), it, 1, 3)]) }),
  t: it => ({ k: 't', ar: it[1], en: it[0] }),
  d: (it, s, b) => ({ k: 'd', ar: it[1], en: it[0], dif: b || 0 }),
  v: it => ({ k: 'v', ar: it[1], en: it[0] }),
  b: (it, s, b) => ({ k: 'b', ar: it[1], en: it[0], x: sh(singles(s)).filter(w => !it[0].split(' ').includes(w)).slice(0, Math.max(1, Math.min(1 + b, 3)) | 0) }),
  f: (it, s, b) => {
    const tk = it[0].split(' '), c = tk.map((w, i) => i).filter(i => tk[i].length > 2 && IDX[tk[i]]), c2 = c.length ? c : tk.map((w, i) => i).filter(i => tk[i].length > 2), i = c2.length ? rnd(c2) : 0, a = tk[i];
    return { k: 'f', dif: b || 0, ar: it[1], en: it[0], a, bl: tk.map((w, j) => j === i ? '____' : word(w)).join(' '), o: sh([a, ...sh(singles(s).filter(w => w !== a)).slice(0, 3)]) };
  }
};
/* الدرس على طريقة التعلم بالممارسة:
   3-4 كلمات جديدة فقط، كل كلمة تمر بـ: صورة أو معنى ← جملة تفهمها ← جملة تبنيها ← تسمعها ← تكتبها،
   مع كلمتين قديمتين حان وقت مراجعتهما. الدرس 4 جمل ومحادثة، والدرس 5 تحدّ بلا مساعدة. */
/* كلمات قديمة في كل درس، من كل الوحدات والمراحل السابقة:
   أولا ما حان موعده، ثم الأضعف، ثم عشوائي. وكلما ثبتت الكلمة صار سؤالها أصعب. */
function later(s, u, n) {
  const cur = new Set(words(s, u).map(w => w[0])), ok = w => IDX[w] && !IDX[w].s && !cur.has(w), d = due().filter(ok), all = Object.keys(P.srs).filter(ok);
  const weak = sh(all.filter(w => P.srs[w][0] < 2)), rest = sh(all), before = sh(s.t.slice(0, u).flatMap(t => t.w.map(w => w[0]))).filter(ok);
  const half = Math.ceil(n / 2), pick = [...new Set([...d.slice(0, n), ...weak.slice(0, half), ...rest, ...before])].slice(0, n);
  return pick.map((w, j) => Object.assign(ask(w, j), { rv: 1 }));
}
/* سؤال عن كلمة قديمة: يختبر أضعف مهارة فيها، وغالبا داخل جملة لم يرها من قبل */
const known = () => new Set(Object.keys(P.srs).filter(w => P.srs[w][0] > 0));
function ask(w, j = 0) {
  const it = itemOf(w), c = P.srs[w] || [0, 0, 0, 0, 0, 0], z = ST.find(x => x.k === IDX[w].k), v = Math.max(0, z.t.findIndex(t => t.w.some(y => y[0] === w)));
  let sk = c.slice(3).indexOf(Math.min(...c.slice(3))); if (c[0] === 0) sk = 0; if (earOff > Date.now() && sk === 1) sk = 2;
  const m = c[0] > 0 && Math.random() < .7 ? compose(w, known()) : null, p = m || (j % 2 ? phrase(w, z, v) : null);
  if (p) { const e = sk === 0 ? G.ea(p, z, v, w) : sk === 1 ? G.lb(p, z, v, w) : c[0] > 3 && P.acc > .8 ? Object.assign(G.t(p), { w }) : Object.assign(G.b(p, z, 1), { w }); if (m) { e.ws = m[2]; e.fresh = 1; } return e; }
  return sk === 0 ? G.r(it, z) : sk === 1 ? (c[0] > 3 ? G.d(it, z, 4) : G.h(it, z)) : c[0] > 1 ? G.t(it) : G.q(it, z, 2);
}
/* توزيعها وسط الدرس بدل جمعها في مكان واحد */
const weave = (xs, old) => { old.forEach((o, j) => { let at = Math.round((j + 1) * xs.length / (old.length + 1)); while (at < xs.length && at > 0 && ['tc', 'tip'].includes(xs[at - 1].k)) at++; if (xs[at] && xs[at].k === 'rq') at = xs.findIndex(x => x.k === 'rq'); xs.splice(at, 0, o); }); return xs; };
const chat = (u, s) => { const r = s === ST[0] ? DR.filter(d => +d[0] === u) : []; if (!r.length) return []; const d = rnd(r); return [{ k: 'dr', q: d[1], qa: d[2], a: d[3], o: sh(d.slice(3)) }]; };
const mic = (p, w) => canRec() ? [{ k: 'v', en: p[0], ar: p[1], w }] : [];
function build(s, i) { return weave(buildNew(s, i), later(s, Math.floor(i / 5), [3, 3, 3, 4, 6][i % 5] + (P.acc < .75 ? 2 : 0) + (due().length > 25 ? 2 : 0))); }
function buildNew(s, i) {
  const u = Math.floor(i / 5), n = i % 5, t = s.t[u], W = t.w, hard = ORDER.indexOf(s.k) >= 2, xs = [];
  const drill = (w, kind) => { const p = phrase(w[0], s, u); return p ? (kind === 'b' ? Object.assign(G.b(p, s, 1), { w: w[0] }) : G[kind](p, s, u, w[0])) : kind === 'ea' ? G.h(w, s) : kind === 'lb' ? G.d(w, s, 0) : G.q(w, s, 2); };
  if (n < 3) {
    const c = Math.ceil(W.length / 3), N = W.slice(n * c, n * c + c), old = sh(W.slice(0, n * c)), [a, b, d, e, f] = N;
    const L = N; if (!L.length) return buildNew(s, u * 5 + 3);
    const back = old.slice(0, 2), z = L[L.length - 1];
    if (n === 0 && t.g) xs.push({ k: 'tip', sk: s.k, u, n: t.n }); xs.push(...G.intro(a, s, u)); if (b) xs.push(...G.intro(b, s, u));
    xs.push(drill(a, 'ea')); if (b) xs.push(drill(b, 'ea'));
    if (d) xs.push(...G.intro(d, s, u)); if (e) xs.push(...G.intro(e, s, u));
    xs.push(drill(a, 'b')); if (d) xs.push(drill(d, 'ea'));
    xs.push({ k: n === 0 ? 'm' : 'ml', p: sh([...L, ...back, ...W]).filter((x, j, r) => r.findIndex(y => y[0] === x[0]) === j && (L.includes(x) || back.includes(x))).slice(0, 5) });
    if (e) xs.push(drill(e, 'ea')); if (f) xs.push(...G.intro(f, s, u), drill(f, 'ea')); if (b) xs.push(drill(b, 'lb')); xs.push(drill(z, 'b'));
    if (back[0]) xs.push(drill(back[0], n === 2 ? 'b' : 'lb')); if (back[1]) xs.push(G.t(back[1]));
    const p = phrase(a[0], s, u); if (p) xs.push(...mic(p, a[0])); if (p) xs.push(G.tf(p, s, u, a[0])); xs.push(hard ? G.t(d || a) : G.mp(d || a, s), G.t(a));
    if (xs.some(x => x.k === 'm' || x.k === 'ml')) return xs.filter(x => !x.p || x.p.length > 1);
    return xs;
  }
  const Q = dq(t.s), A1 = sh(W);
  if (n === 3) { t.s.forEach((x, j) => xs.push(G.sen(x), G.ea(x, s, u), j % 2 ? G.lb(x, s, u) : G.b(x, s, 1))); xs.splice(6, 0, ...chat(u, s)); xs.push({ k: 'ml', p: A1.slice(0, 5) }, G.f(Q(), s, 1), ...mic(Q()), G.t(A1[0]), G.mp(A1[1], s)); const e = !hard && G.er(s.k); if (e) xs.push(e); return xs; }
  xs.push({ k: 'm', p: A1.slice(0, 5) }, G.t(A1[0]), drill(A1[1], 'b'), G.d(A1[2], s, 4), G.t(A1[3]), G.b(Q(), s, 3), ...chat(u, s), G.d(Q(), s, hard ? 4 : 0), G.f(Q(), s, hard ? 6 : 1), G.t(Q()), G.b(Q(), s, 3), ...mic(Q()));
  const er = !hard && G.er(s.k); if (er) xs.push(er);
  const r = t.r && rnd(t.r); if (r) xs.push(...r[2].map(q => ({ k: 'rq', tx: r[0], tr: r[1], q: q[0], a: q[1], o: sh(q.slice(1)) }))); else xs.push(G.t(Q()));
  return xs;
}

/* ===== تصحيح الكتابة ===== */
const CONT = [[/\b(do|does|did|is|are|was|were|have|has|should|would|could|must)nt\b/g, '$1 not'], [/\bcant\b/g, 'can not'], [/\bim\b/g, 'i am'], [/\b(what|that|where|there)s\b/g, '$1 is'], [/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\b(he|she|it|that|what|where|who|there|how)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us']];
const UK = { grey: 'gray', colour: 'color', favourite: 'favorite', centre: 'center', neighbour: 'neighbor', neighbours: 'neighbors', travelled: 'traveled', theater: 'theatre', licence: 'license', tyre: 'tire', mum: 'mom', ok: 'okay', behavior: 'behaviour', cancelled: 'canceled', practice: 'practise', neighborhood: 'neighbourhood' };
const canon = s => { s = s.toLowerCase().replace(/[’`´]/g, "'"); CONT.forEach(([a, b]) => s = s.replace(a, b)); return s.replace(/-/g, ' ').replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(Boolean).map(w => UK[w] || w).join(' '); };
const ALT = { goodbye: ['bye', 'good bye'], hello: ['hi'], 'thank you': ['thanks'], mother: ['mom'], father: ['dad'], grandfather: ['grandpa'], grandmother: ['grandma'], big: ['large'], bigger: ['larger'], small: ['little'], shop: ['store'], pants: ['trousers'], television: ['tv'], phone: ['telephone', 'mobile'], bike: ['bicycle'], plane: ['airplane', 'aeroplane'], film: ['movie'], cinema: ['movie theatre'], football: ['soccer'], photo: ['picture'], photos: ['pictures'], autumn: ['fall'], beautiful: ['pretty'], fast: ['quick'], quickly: ['fast'], begin: ['start'], began: ['started'], start: ['begin'], finish: ['end'], speak: ['talk'], spoke: ['talked'], taxi: ['cab'], holiday: ['vacation'], suitcase: ['luggage'], trash: ['garbage', 'rubbish'], elevator: ['lift'], apartment: ['flat'], gift: ['present'], sick: ['ill'], doctor: ['physician'], job: ['work'], exam: ['test'], fridge: ['refrigerator'], clever: ['smart', 'intelligent'], difficult: ['hard'], quiet: ['calm'], calm: ['quiet'], sweater: ['pullover', 'jumper'], closet: ['wardrobe'], restaurant: ['diner'], must: ['have to'], street: ['road'], movie: ['film'], correct: ['right'], 'gas station': ['petrol station'], 'excuse me': ['pardon me'], 'living room': ['sitting room'], child: ['kid'], children: ['kids'], error: ['mistake'], mistake: ['error'], cafe: ['coffee shop'], answer: ['reply'], reply: ['answer'], repair: ['fix'], fix: ['repair'], center: ['centre'], also: ['too'], 'of course': ['sure', 'certainly'], rain: ['raining'] };
function lev(a, b) { let r = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return r[b.length]; }
const swap = (a, b) => a.length === b.length && [...a].some((c, i) => a.slice(0, i) + (a[i + 1] || '') + c + a.slice(i + 2) === b);
/* 2 = صحيح، 1 = مقبول مع تنبيه، 0 = خطأ */
function judge(input, en, dictation) {
  const t = canon(en); let a = canon(input); if (!a) return 0; if (a === t) return 2;
  if (!dictation) {
    const T = ' ' + t + ' '; let x = ' ' + a + ' ';
    for (const k in ALT) if (T.includes(' ' + k + ' ') && !x.includes(' ' + k + ' ')) for (const v of ALT[k]) if (!T.includes(' ' + v + ' ')) x = x.replace(' ' + v + ' ', ' ' + k + ' ');
    a = x.trim(); if (a === t) return 2;
    const na = s => s.split(' ').filter(w => !['a', 'an', 'the', 'to'].includes(w)).join(' ');
    if (t.includes(' ') && na(a) && na(a) === na(t)) return 1;
  }
  const ta = a.split(' '), tt = t.split(' ');
  if (ta.length === tt.length) {
    const diff = ta.map((w, i) => [w, tt[i]]).filter(([x, y]) => x !== y);
    if (diff.length === 1 && diff[0][1].length >= 5 && (lev(diff[0][0], diff[0][1]) === 1 || swap(diff[0][0], diff[0][1])) && !IDX[diff[0][0]] && diff[0][0] !== diff[0][1] + 's' && diff[0][0] + 's' !== diff[0][1]) return 1;
  } else if (a.replace(/ /g, '') === t.replace(/ /g, '')) return 1;
  return 0;
}

/* ===== الجلسة ===== */
let S = null;
function begin(o) { S = Object.assign({ i: 0, k: 0, h: 5, miss: 0, good: 0, combo: 0, top: 0, gain: 0, t0: Date.now() }, o); $('#nav').hidden = true; view = 'session'; if (history.state !== 'in') try { history.pushState('in', ''); } catch (e) {} step(); }
function play(i, skip) {
  const s = ST[P.cur]; if (i > sp(s.k).d || i >= s.L) return home();
  begin({ kind: 'lv', s, i, xs: build(s, i), h: 5 + Math.min(6, 2 * (P.n.fail || 0)) });   // قلوب أكثر لمن تعثر
}
function practice(u) {
  const s = ST[P.cur], ts = [s.t[u]], xs = [];
  ts.forEach((t, j) => { const W = t.w, SS = t.s.length ? t.s : W, dw = dq(W), ds = dq(SS); xs.push({ k: 'm', p: sh(W).slice(0, 4) }, G.q(dw(), s, 0), G.ea(ds(), s, u), G.h(dw(), s), G.f(ds(), s, 0), G.lb(ds(), s, u)); if (j === ts.length - 1) xs.push(G.b(ds(), s, 0), G.t(dw()), G.d(dw(), s, 0)); });
  begin({ kind: 'pr', s, u, xs });
}
const itemOf = w => [w, IDX[w].ar];
function review() {
  const ws = due().slice(0, 15);
  if (!ws.length) return toast('لا شيء للمراجعة الآن. عد غدا 👏');
  begin({ kind: 'rev', xs: sh(ws).map((w, j) => { const x = IDX[w]; if (!x.s) return ask(w, j); const s = ST.find(z => z.k === x.k); return G[P.srs[w][0] < 3 ? 'b' : rnd(['b', 'd', 't'])](itemOf(w), s, 1); }) });
}
function talk() {
  if (!canRec(1)) return toast('التعرف على الصوت غير متوفر في هذا المتصفح');
  const s = ST[P.cur], n = Math.max(1, Math.ceil(sp(s.k).d / 5)); begin({ kind: 'pr', talk: 1, s, xs: sh(s.t.slice(0, n).flatMap(t => t.s.concat(t.w.map(w => PH[w[0]]).filter(Boolean)))).slice(0, 8).map(G.v) });
}
function exam() {
  const s = ST[P.cur], ix = ORDER.indexOf(s.k), K = ix < 2 ? ['q', 't', 'h', 'f', 'b', 'sd', 'd'] : ['t', 'f', 'b', 'sd', 'd', 't', 'sd'], xs = [];
  for (let n = 0; n < 12 + 2 * ix; n++) { const tp = rnd(s.t.slice(0, Math.max(1, Math.ceil(sp(s.k).d / 5)))), c = rnd(K), sen = ['b', 'f', 'sd'].includes(c) && tp.s.length; xs.push(G[c === 'sd' ? 'd' : c](rnd(sen ? tp.s : tp.w), s, ix * 2 + 2)); }
  const kn = known(); for (let j = 1; j < xs.length; j += 3) { const m = compose(null, kn); if (m) xs[j] = Object.assign(rnd([G.b, G.t, G.d])(m, s, 2), { w: m[2][0], ws: m[2] }); }
  begin({ kind: 'ex', s, xs });
}
function place() { page(`<h1>اختبار تحديد المستوى</h1>${say('happy', 'خمسة أسئلة لكل مرحلة، من A1 صعودا. نتوقف حين تصعب عليك.')}<p class="sub">إن لم تعرف الجواب فاضغط «لا أعرف»، فالتخمين يضعك في مرحلة أصعب من مستواك. تقدمك الحالي لا يحذف.</p>${go('ابدأ الاختبار', 'placeStart')}${link('رجوع', 'home')}`); }
function placeQs(i) { const s = ST[i]; return sh(pool(s)).slice(0, 3).map(w => Object.assign(G.r(w, s), { pl: 1 })).concat(sh(s.t.flatMap(t => t.s)).slice(0, 2).map(w => Object.assign(G.f(w, s, 0), { pl: 1 }))); }
function placeStart() { P.on = 1; begin({ kind: 'pl', lvl: 0, got: 0, xs: placeQs(0) }); }
function placeEnd(n) {
  n = Math.min(n, ST.length - 1); for (let i = 0; i < n; i++) sp(ST[i].k).x = 1; P.cur = n; openU = -1; save(); sfx('win'); confetti();
  page(`<div class="center">${fox('wow', 150)}<h1>نبدأ من ${ST[n].k}</h1><p class="sub">${n ? 'فتحنا لك كل المراحل السابقة أيضا، ترجع إليها متى شئت.' : 'بداية ممتازة: نبني الأساس خطوة خطوة.'}</p></div>${go('إلى الدروس', 'home')}`);
}
/* رسم وكلام فنّوك لكل نوع سؤال (الأنواع التي فيها شخصية تتكلم لا تحتاج رسما آخر) */
const ART = { m: 'match', ml: 'listen', h: 'listen', lb: 'listen', d: 'listen', mp: 'listen', v: 'speak', f: 'build', q: 'write', mc: 'exam', er: 'spy', so: 'read' };
const SAYS = { m: 'كل كلمة تبحث عن صديقتها!', ml: 'افتح أذنيك مثلي!', h: 'ششش... اسمع جيدا', lb: 'اسمع، ثم رتب', d: 'أنا أسمع وأنت تكتب', mp: 'صوتان متشابهان، أيهما قيل؟', v: 'دورك على الميكروفون!', f: 'هناك كلمة ناقصة', q: 'أي واحدة هي الصحيحة؟', mc: 'فكر في القاعدة', er: 'هناك كلمة خاطئة. اقبض عليها!', tf: 'هل أصدق هذه الترجمة؟', so: 'هل تتذكر النص؟' };
const NAME = { ex: 'اختبار', rev: 'مراجعة', pr: 'تدريب', pl: 'تحديد المستوى', gr: 'قواعد', sto: 'قصة', tk: 'مسارك', tx: 'نص', ck: 'اختبار', ju: 'اختبار' };
function step() {
  const st = S.xs[S.k]; if (!st) return finish(); if (earOff > Date.now()) deaf(st); S.cur = st; S.lock = 0;
  A.innerHTML = `<div class="top"><button class="x" data-go="quit" aria-label="خروج">✕</button><div class="bar"><i style="width:${S.k / S.xs.length * 100}%"></i></div><div class="h">${S.kind === 'lv' ? '♥ ' + S.h : NAME[S.kind]}</div></div>${st.re ? '<p class="re">سؤال أخطأت فيه، جرّبه مرة أخرى</p>' : st.back ? '<p class="re">💡 نتذكرها معا</p>' : st.nw ? '<p class="re nw">✨ كلمة جديدة</p>' : st.sn ? '<p class="re nw">✨ جملة جديدة</p>' : st.rv ? `<p class="re">${st.fresh ? '🧠 جملة جديدة بكلمات تعرفها' : '🔁 كلمة قديمة نراجعها'}</p>` : ''}<div id="g"></div><div id="fb" role="status"></div>`;
  const tp = $('.tipb'); if (tp) tp.remove(); scrollTo(0, 0);
  const art = ART[st.k]; if (art && !st.pl) $('.top').insertAdjacentHTML('afterend', `<div class="art">${pose(st.rv && art !== 'listen' ? 'think' : art, 'happy', 132)}<p>${SAYS[st.k]}</p></div>`);
  ({ m: gm, ml: gm, b: gb, ea: gb, lb: gb, d: gd, t: gd, v: gv, pic: gp, tc: gt, tip: gt }[st.k] || (st.k === 'er' ? ge : gq))(st);
}
/* يكتشف نوع الخطأ النحوي من مقارنة الجوابين. يرجع رقم درس القواعد أو -1 */
const VERBS = new Set(Object.keys(IDX).filter(w => !IDX[w].s && /^(ي|ت)/.test(IDX[w].ar) && !w.includes(' ')));
function slip(input, target) {
  const a = canon(input).split(' '), t = canon(target).split(' '), ex = [...a], ms = t.filter(w => { const i = ex.indexOf(w); if (i < 0) return true; ex.splice(i, 1); return false; });
  if (ex.length > 2 || ms.length > 2 || !(ex.length + ms.length)) return -1;
  const has = (...w) => w.some(x => ms.includes(x)), is = (...w) => w.some(x => ex.includes(x));
  const [x, y] = [ex[0] || '', ms[0] || ''];
  if (x && y && x !== 'do' && y !== 'do' && ex.length === 1 && ms.length === 1) {
    if (y === x + 's' || y === x + 'es' || y === x.replace(/y$/, 'ies')) return VERBS.has(x) && !['a', 'the', 'two', 'three', 'many', 'some'].includes(t[t.indexOf(y) - 1]) ? 3 : 2;
    if (x === y + 's' || x === y + 'es') return /\b(does|did|do)\b/.test(t.join(' ')) ? 4 : VERBS.has(y) ? 3 : 2;
    if (y === x + 'ing' || y === x.replace(/e$/, 'ing')) return 8;
    if (y === x + 'ed' || y === x + 'd' || (y === 'went' && x === 'go')) return 9;
    if (x === 'have' && y === 'has') return 3;
  }
  if (ex.some(x => VERBS.has(x) && (ms.includes(x + 's') || ms.includes(x + 'es')))) return 3;
  if (has('am', 'is', 'are') && (!ex.length || is('am', 'is', 'are', 'be'))) return 0;
  if ((has('a', 'an', 'the') && (!ex.length || is('a', 'an', 'the'))) || (!ms.length && is('a', 'an', 'the'))) return 1;
  if (has('do', 'does') && (!ex.length || is('do', 'does'))) return 4;
  if (has('much', 'many', 'some', 'any') && is('much', 'many', 'some', 'any')) return 12;
  const PO = ['my', 'your', 'his', 'her', 'our', 'their', 'he', 'she']; if (has(...PO) && is(...PO)) return 6;
  if (has('was', 'were') && is('was', 'were', 'is', 'are')) return 9;
  return -1;
}
/* خطأ من نفس النوع مرتين: نوقف الدرس لحظة ونشرح القاعدة ثم نجربها */
function coach(st) {
  if (st.inp === undefined || ['ex', 'pl', 'gr', 'ck', 'ju'].includes(S.kind)) return; const i = slip(st.inp, st.en); if (i < 0) return;
  P.gm[i] = (P.gm[i] || 0) + 1; S.co = S.co || {};
  if (P.gm[i] >= 2 && !S.co[i]) { P.gm[i] = 0; S.co[i] = 1; const q = sh(GRAMMAR[i].q).slice(0, 2); S.xs.splice(S.k + 1, 0, { k: 'tip', gr: i }, ...q.map(z => ({ k: 'mc', q: z[0], a: z[1], o: sh(z.slice(1)) }))); }
}
/* قبل إعادة سؤال أخطأت فيه: بطاقة الكلمة من جديد */
const remindCard = st => { const w = st.w || st.en, x = IDX[w]; if (!x || S.kind === 'rev' && st.re) return []; const s = ST.find(z => z.k === x.k), u = s.t.findIndex(t => t.w.some(y => y[0] === w)); return [{ k: 'tc', back: 1, en: w, ar: x.ar, sn: x.s, ph: x.s ? null : PH[w] || (u < 0 ? null : phrase(w, s, u)) }]; };
/* لماذا الجواب خاطئ؟ نبين ما كتبه أو اختاره المتعلم، والفرق، والقاعدة باختصار */
const RULE = ['مع I نقول am، ومع he و she و it نقول is، ومع الباقي are.', 'الاسم المفرد يحتاج a أو an أو the قبله.', 'أكثر من واحد؟ أضف s في آخر الاسم.', 'مع he و she و it نضيف s للفعل.', 'السؤال والنفي بـ do، ومع he و she و it بـ does، والفعل يبقى بلا s.', 'بعد can الفعل بلا to وبلا s.', 'my لي، your لك، his له، her لها، our لنا، their لهم.', 'There is للمفرد، و There are للجمع.', 'لما يحدث الآن: am أو is أو are مع ing.', 'حدث انتهى: الفعل في الماضي، ed أو شكل شاذ.', 'المستقبل: will ثم الفعل بلا to.', 'المقارنة: er أو more، ثم than.', 'many للمعدود، much لغير المعدود، any في السؤال والنفي.', 'بعد must و should الفعل بلا to.', 'كان يحدث: was أو were مع ing.', 'have أو has ثم التصريف الثالث.'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function why(st) {
  if (st.pick !== undefined) {
    if (st.k === 'q' || st.k === 'pic' || st.k === 'f' || st.k === 'mp') { const m = IDX[st.pick]; return m ? `اخترت <bdi>${show(st.pick)}</bdi> ومعناها «${m.ar}».` : ''; }
    if (st.k === 'rd' || st.k === 'h') { const w = Object.keys(IDX).find(x => IDX[x].ar === st.pick); return w ? `«${st.pick}» بالإنجليزية <bdi>${show(w)}</bdi>.` : ''; }
    return '';
  }
  if (st.k === 'er') return RULE[st.gi];
  if (!st.inp) return '';
  const T = canon(st.en).split(' '), left = [...T], mine = st.inp.trim().split(/\s+/).map(w => { const c = canon(w), ok = c.split(' ').every(x => { const i = left.indexOf(x); if (i < 0) return false; left.splice(i, 1); return true; }); return ok ? esc(w) : `<del>${esc(w)}</del>`; }).join(' ');
  const i = slip(st.inp, st.en), order = !left.length && !mine.includes('<del>');
  return `كتبت: <bdi>${mine}</bdi>${order ? '<br>الكلمات صحيحة، لكن الترتيب مختلف.' : i >= 0 ? '<br>💡 ' + RULE[i] : ''}`;
}
/* نتيجة سؤال: r = 2 صحيح، 1 مقبول، 0 خطأ */
function answer(r, right, note) {
  if (S.lock) return; S.lock = 1;
  const st = S.cur, good = r > 0; if ((st.k !== 'v' || good) && !st.pl) { learn(st, good); if (!st.re) P.acc = P.acc * .95 + good * .05; }
  if (good) { S.good++; S.combo++; S.low = 0; S.top = Math.max(S.top, S.combo); const x = 5; if (S.kind !== 'pl') { S.gain += x; addXP(x); } if (S.kind === 'rev' && !st.re) count('rev'); if (S.kind === 'pl') S.got++; sfx('ok'); }
  else { S.miss++; S.combo = 0; S.low = (S.low || 0) + 1; if (S.kind === 'lv') S.h--; if (!['ex', 'pl', 'ck', 'ju', 'tx'].includes(S.kind) && (st.re || 0) < 2) S.xs.push(...remindCard(st), Object.assign({}, st, { re: (st.re || 0) + 1, inp: undefined, pick: undefined })); sfx('bad'); }
  if (r < 2) coach(st);
  save(); document.querySelectorAll('#g button:not([data-say]), #g input').forEach(e => e.disabled = true);
  if (S.kind === 'lv') $('.h').innerHTML = '♥ ' + S.h; mood(good);
  const praise = S.combo && S.combo % 5 === 0 ? `${S.combo} إجابات متتالية! 🔥` : rnd(['صحيح!', 'ممتاز!', 'أحسنت!', 'هكذا!']);
  $('#fb').innerHTML = `<div class="sheet ${good ? 'good' : 'bad'}">${fox(good ? (S.combo % 5 === 0 ? 'wow' : 'happy') : 'sad', 64)}<div><b>${good ? praise : 'ليس تماما'}</b>${note ? `<p>${note}</p>` : !good && why(st) ? `<p class="why">${why(st)}</p>` : ''}${right ? `<p>${good ? '' : 'الجواب: '}<bdi>${right}</bdi></p>` : ''}</div><button class="go nx">${S.kind === 'lv' && S.h <= 0 ? 'النتيجة' : 'متابعة'}</button></div>`;
  const nx = $('.nx'); nx.onclick = next; setTimeout(() => nx.isConnected && nx.focus({ preventScroll: true }), 350);
}
/* الشخصية التي تتكلم تفرح أو تحزن حسب الجواب */
function mood(good) { const m = good ? 'wow' : 'sad', c = $('#g .cast'), f = $('#g .say .fox'); if (c) c.outerHTML = person(c.dataset.c, m, c.getAttribute('width')); else if (f) f.outerHTML = fox(m, f.getAttribute('width')); const a = $('.art .pose'); if (a) a.classList.add(good ? 'wow' : 'no'); }
/* الدرس يتكيف وأنت تلعب: سلسلة صحيحة تصعّب السؤال القادم، وتعثر يسهّله */
function adapt() {
  const st = S.xs[S.k]; if (!st || !['lv', 'tk'].includes(S.kind) || st.re || st.rv || !st.en || !IDX[st.w || st.en]) return;
  const s = S.s, long = st.en.split(' ').length;
  if (S.combo >= 5 && Math.random() < .5) { if (['q', 'rd'].includes(st.k) && !(S.xs[S.k - 1] && S.xs[S.k - 1].k === 'tc')) st.k = 't'; else if (st.k === 'h') { st.k = 'd'; st.dif = 4; } else if (st.k === 'b' && long < 5) st.k = 't'; }
  else if (S.low >= 2) { S.low = 0; if (st.k === 't') Object.assign(st, long > 1 ? G.b([st.en, st.ar], s, 0) : G.q([st.en, st.ar], s, 0)); else if (st.k === 'd' && long === 1) Object.assign(st, G.h([st.en, st.ar], s)); }
}
function next() {
  if (!S) return;
  if (S.kind === 'lv' && S.h <= 0) return lose();
  S.k++;
  if (S.kind === 'pl' && S.k === S.xs.length) { if (S.got < 4) return placeEnd(S.lvl); S.lvl++; S.got = 0; if (S.lvl >= ST.length) return placeEnd(ST.length - 1); S.xs.push(...placeQs(S.lvl)); }
  adapt(); step();
}
function quit() {
  if (!S || S.k === 0 || !S.xs) return home();
  $('#ask').innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="تأكيد الخروج">${fox('sad', 90)}<h2>تخرج الآن؟</h2><p>لن يحتسب هذا الدرس، لكن نقاطك محفوظة.</p>${go('أكمل', 'stay')}${link('خروج', 'leave')}</div>`; $('#ask').hidden = false; $('#ask .go').focus();
}
function closeAsk() { $('#ask').hidden = true; $('#ask').innerHTML = ''; }

/* ===== النهايات ===== */
const statRow = o => `<div class="stats">${o.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
function finish() {
  const z = S, tot = z.good + z.miss, acc = tot ? Math.round(z.good / tot * 100) : 100;
  let mood = 'wow', title = 'أحسنت!', body = '', btn = '', bonus = 0;
  if (z.kind === 'lv') {
    const p = sp(z.s.k); const sr = z.miss < 1 ? 3 : z.miss < 3 ? 2 : 1; P.n.fail = 0; bonus = 10 * sr; p.s[z.i] = Math.max(p.s[z.i] || 0, sr); if (z.i === p.d) p.d++; count('lv'); if (!z.miss) count('perf');
    title = 'أحسنت!'; body = `<p class="stars" aria-label="${sr} من 3 نجوم">${'★'.repeat(sr)}<s>${'★'.repeat(3 - sr)}</s></p>`; btn = p.d < z.s.L && z.i + 1 < z.s.L ? go('الدرس التالي', 'play|' + (z.i + 1)) : ''; openU = -1;
  } else if (z.kind === 'ex') {
    const th = .8 + Math.min(.1, ORDER.indexOf(z.s.k) * .02), sc = z.good / tot, ok = sc >= th; if (ok) { sp(z.s.k).x = 1; count('ex'); bonus = 100; } else mood = 'sad';
    title = ok ? 'نجحت! 🎓' : 'لم تجتز بعد'; body = `<p class="sub">النجاح من ${Math.round(th * 100)}%.</p>`; const nx = ST.findIndex(x => x.k === z.s.k) + 1; btn = ok ? (ST[nx] ? go('إلى ' + ST[nx].k, 'stage|' + nx) : '') : go('أعد الاختبار', 'exam');
  } else if (z.kind === 'rev') { const n = due().length; title = 'ثبّتّ كلماتك'; body = `<p class="sub">${n ? `بقيت ${n} للمراجعة.` : 'أنهيت مراجعة اليوم.'}</p>`; btn = n ? go('واصل المراجعة', 'review') : ''; }
  else if (z.kind === 'pr') { title = 'تدريب ممتاز'; btn = !z.talk && z.u * 5 <= sp(z.s.k).d ? go('إلى دروس الوحدة', 'start|' + Math.min(Math.max(z.u * 5, sp(z.s.k).d), z.u * 5 + 4)) : ''; if (z.talk) count('talk'); }
  else if (z.kind === 'tx') { const id = z.s.k + z.u; P.tx[id] = Math.max(P.tx[id] || 0, acc); if (acc >= 80) bonus = 20; mood = acc < 50 ? 'sad' : 'wow'; title = acc >= 80 ? 'فهمت النص!' : 'اقرأه مرة أخرى'; btn = acc >= 80 && z.s.t[z.u + 1] ? go('النص التالي', 'text|' + (z.u + 1)) : go('ارجع إلى النص', 'text|' + z.u); }
  else if (z.kind === 'ck') { const ok = acc >= 80; P.ck[z.s.k + z.c] = Math.max(P.ck[z.s.k + z.c] || 0, acc); if (ok) { bonus = 50; count('ck'); } else mood = 'sad'; title = ok ? 'اجتزت الاختبار!' : 'تحتاج مراجعة'; body = '<p class="sub">النجاح من 80%. ما أخطأت فيه دخل مراجعتك.</p>'; btn = ok ? '' : go('أعد الاختبار', 'check|' + z.c); }
  else if (z.kind === 'ju') { const p = sp(z.s.k), ok = z.miss <= 2; if (ok) { p.d = Math.max(p.d, z.u * 5 + 5); for (let i = z.u * 5; i < z.u * 5 + 5; i++) p.s[i] = p.s[i] || 1; z.s.t[z.u].w.forEach(w => P.srs[w[0]] || (P.srs[w[0]] = [1, today() + 1, today(), 1, 0, 0])); bonus = 30; openU = -1; } else mood = 'sad'; title = ok ? 'تجاوزت الوحدة!' : 'الأفضل أن تتعلمها'; body = `<p class="sub">${ok ? 'كلماتها ستظهر في المراجعة لنتأكد أنها ثابتة.' : 'أكثر من خطأين. ابدأ دروسها، ستجدها سهلة.'}</p>`; }
  else if (z.kind === 'tk') { const id = z.s.tr, d = P.tr[id] || 0; P.tr[id] = Math.max(d, z.i + 1); bonus = d <= z.i ? 20 : 0; title = 'خطوة في مسارك'; btn = z.i + 1 < z.s.L ? go('الدرس التالي', `trk|${z.j}|${z.i + 1}`) : go('كل المسارات', 'tracks'); }
  else if (z.kind === 'gr') { P.gr[z.gi] = Math.max(P.gr[z.gi] || 0, acc); title = 'قاعدة جديدة عندك'; btn = go('دروس القواعد', 'grams'); }
  else if (z.kind === 'sto') { bonus = P.sto[z.si] ? 0 : 20; P.sto[z.si] = 1; title = 'أنهيت القصة'; btn = go('قصص أخرى', 'book'); }
  if (bonus) addXP(bonus);
  const ach = checkAch(); save(); sfx(mood === 'sad' ? 'bad' : 'win'); if (mood !== 'sad') confetti();
  const hit = z.goalHit, min = Math.max(1, Math.round((Date.now() - z.t0) / 6e4));
  page(`<div class="center">${mood === 'sad' ? fox('sad', 150) : pose(z.kind === 'tx' || z.kind === 'sto' ? 'read' : z.kind === 'ex' || z.kind === 'ck' || z.kind === 'ju' ? 'exam' : 'win', 'wow', 210)}<h1>${title}</h1>${body}</div>${statRow([['+' + (z.gain + bonus), 'نقطة'], [acc + '%', 'دقة'], [min + ' د', 'الوقت']])}${hit ? '<div class="pass">🎯 أكملت هدف اليوم</div>' : ''}${ach.map(a => `<div class="pass">${a[1]} إنجاز جديد: ${a[2]}</div>`).join('')}${btn}${link('العودة للدروس', 'home')}`);
  if (z.kind === 'lv' && window.onLevelWin) window.onLevelWin(z.s.k, z.i);
}
function lose() {
  count('fail'); save();
  const z = S; page(`<div class="center">${fox('sad', 150)}<h1>انتهت القلوب</h1><p class="sub">الكلمات التي أخطأت فيها أضفناها إلى مراجعتك. أعد المحاولة بلا انتظار، وسنعطيك قلوبا أكثر.</p></div>${go('أعد المحاولة', 'start|' + z.i)}${go('افتح دليل الوحدة', 'lesson|' + Math.floor(z.i / 5), 'alt')}${link('العودة للدروس', 'home')}`);
}

/* ===== التمارين ===== */
const mk = (c, t, f) => { const b = document.createElement('button'); b.className = c; b.textContent = t; b.onclick = f; return b; };
const listenBtns = t => `<div class="ls"><button class="spk" data-say="${t}">🔊 استمع</button><button class="spk sm" data-say="${t}" data-slow="1" aria-label="استمع ببطء">🐢</button></div>`;
/* لا أستطيع الاستماع: نحول تمارين السمع إلى تمارين قراءة ربع ساعة */
let earOff = 0;
const deaf = st => { const m = { h: 'rd', d: 't', ml: 'm', lb: 'b', mp: 'q' }[st.k]; if (st.ear) st.ear = 0; if (m) st.k = m; return st; };
const noEar = () => link('لا أستطيع الاستماع الآن', 'deaf');
const auto = st => setTimeout(() => S && S.cur === st && !S.lock && speak(st.en), 350);
function gm(st) {
  let a = null, n = st.p.length, err = 0; const L = st.k === 'ml'; $('#g').innerHTML = `<p class="q">${L ? 'اربط ما تسمعه بمعناه' : 'اربط كل كلمة بمعناها'}</p><div class="mt"></div>${L ? noEar() : ''}`;
  [0, 1].forEach(ci => { const d = document.createElement('div'); sh(st.p).forEach(p => {
    const b = mk('c' + (ci ? '' : ' en'), ci ? p[1] : L ? '🔊' : show(p[0]), () => {
      if (!ci) speak(p[0]); if (!a || a.ci === ci) { a && a.b.classList.remove('sel'); a = { b, ci, p }; b.classList.add('sel'); return; }
      const o = a; a = null; o.b.classList.remove('sel');
      if (o.p === p) { [o.b, b].forEach(x => { x.disabled = true; x.classList.add('done'); }); if (L) (o.ci ? b : o.b).textContent = show(p[0]); sfx('tap'); if (!--n) answer(2, '', err ? `مع ${err} ${err > 2 ? 'محاولات' : 'محاولة'} خاطئة` : ''); }
      else { err++; sfx('bad'); [o.b, b].forEach(x => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 450); }); [o.p, p].forEach(x => learn({ en: x[0] }, 0)); save(); }
    }); if (L && !ci) { b.dataset.e = p[0]; b.setAttribute('aria-label', 'كلمة مسموعة'); } d.append(b); }); $('.mt').append(d); });
}
function gq(st) {
  const k = st.k, ans = k === 'q' || k === 'mp' ? st.en : k === 'h' || k === 'rd' ? st.ar : st.a, arO = k === 'h' || k === 'rd' || k === 'tf';
  $('#g').innerHTML = `<p class="q">${{ q: 'اختر الترجمة', h: 'استمع واختر المعنى', rd: 'ما معنى هذا؟', f: 'أكمل الجملة', rq: st.tx ? 'اقرأ ثم أجب' : 'أجب عن السؤال', mc: 'اختر الصحيح', dr: 'اختر الرد المناسب', mp: 'أي كلمة سمعت؟', tf: 'هل الترجمة صحيحة؟', so: st.q }[k]}</p>` +
    (k === 'h' || k === 'mp' ? listenBtns(st.en) : k === 'so' ? '' : k === 'tf' ? bubble(st.en) + `<p class="ar">${st.sh}</p>` : k === 'dr' ? bubble(st.q) : k === 'rd' ? bubble(st.en) : k === 'rq' ? `${st.tx ? (st.ear ? `<div class="txt ear">النص مخفي. استمع إليه ثم أجب.</div>` : `<div class="txt" dir="ltr">${hints(st.tx)}</div>`) : ''}${st.tx ? `<div class="ls"><button class="spk sm" data-say="${st.tx}">🔊 استمع للنص</button>${st.ear ? '' : '<button class="lnk" id="tr">الترجمة</button>'}</div>` : ''}<p class="ar" dir="auto">${st.q}</p>` : k === 'mc' ? `<p class="bl">${st.q}</p>` : k === 'f' && st.dif >= 6 ? '' : `<p class="ar">${st.ar}</p>`) + (k === 'f' ? `<p class="bl">${st.bl}</p>` : '') + '<div class="opts"></div>';
  if (['h', 'mp', 'tf'].includes(k) || (k === 'rd' && !st.pl)) auto(st); if (k === 'h' || k === 'mp') $('#g').insertAdjacentHTML('beforeend', noEar()); if (k === 'dr') setTimeout(() => S && S.cur === st && speak(st.q), 350);
  const tr = $('#tr'); if (tr) tr.onclick = () => tr.outerHTML = `<p class="hint">${st.tr}</p>`;
  const lab = o => arO ? o : k === 'q' || k === 'mp' ? show(o) : k === 'f' ? word(o) : o;
  st.o.forEach(o => $('.opts').append(mk('c' + (arO ? '' : ' en'), lab(o), e => {
    const ok = o === ans; if (!ok) st.pick = o; e.currentTarget.classList.add(ok ? 'yes' : 'no'); if (!ok) [...document.querySelectorAll('.opts button')].find(b => b.textContent === lab(ans)).classList.add('yes');
    if (st.en || k === 'dr') speak(st.en || ans); answer(ok ? 2 : 0, k === 'dr' ? `${st.q} ${ans}` : k === 'mc' ? st.q.replace('___', ans) : st.en ? `${show(st.en)}</bdi> = <bdi>${st.ar}` : ok ? '' : ans); })));
  if (st.pl) $('.opts').append(mk('lnk', 'لا أعرف', () => answer(0, st.en ? show(st.en) : '')));
}
/* بطاقة الشرح: لا سؤال ولا قلوب */
const tipOf = (k, u) => P.set.dz && DZ[k] && DZ[k][u] || DATA[k].t[u].g;
const gexp = i => P.set.dz ? DZG[i] : GRAMMAR[i].e;
const dzBtn = () => link(P.set.dz ? 'اشرحها بالفصحى' : 'اشرحها لي بالدارجة', 'dz');
function gt(st) {
  const g = $('#g');
  if (st.k === 'tip') g.innerHTML = `<div class="tch">${pose('teach', 'happy', 190)}<h2>${st.gr === undefined ? 'قبل أن نبدأ: ' + st.n : 'لاحظت أنك تتعثر هنا: ' + GRAMMAR[st.gr].n}</h2>${st.gr === undefined ? `<p class="tip"><bdi>${tipOf(st.sk, st.u)}</bdi></p>` : gexp(st.gr).map(p => `<p class="tip">${p}</p>`).join('') + `<p dir="ltr"><b>${GRAMMAR[st.gr].x[1][0]}</b></p>`}${st.gr !== undefined || (DZ[st.sk] && DZ[st.sk][st.u]) ? dzBtn() : ''}</div><button class="go">فهمت</button>`;
  else {
    g.innerHTML = `<div class="tch">${st.sn ? who(S.k, 'happy', 110) : EM[st.en] ? `<i aria-hidden="true">${EM[st.en]}</i>` : pose('teach', 'happy', 160)}<p class="tw" dir="ltr">${st.sn ? hints(st.en) : show(st.en)}</p><p class="ta">${st.ar}</p>${listenBtns(st.en)}${st.ph ? `<div class="tx"><small>مثال، اضغط على أي كلمة لترى معناها</small><div class="bb" dir="ltr"><button class="sp" data-say="${st.ph[0]}" aria-label="استمع للمثال">🔊</button><p>${hints(st.ph[0])}</p></div><p>${st.ph[1]}</p></div>` : ''}</div><button class="go">فهمت</button>`;
    auto(st);
  }
  $('#g .go').onclick = () => { S.k++; step(); };
}
function gp(st) {
  $('#g').innerHTML = `<p class="q">أي هذه «${st.ar}»؟</p><div class="pics">${st.o.map((o, i) => `<button class="pc" data-i="${i}"><i aria-hidden="true">${EM[o]}</i><b dir="ltr">${show(o)}</b></button>`).join('')}</div>`;
  document.querySelectorAll('.pc').forEach(b => b.onclick = () => { const o = st.o[b.dataset.i], ok = o === st.en; if (!ok) st.pick = o; b.classList.add(ok ? 'yes' : 'no'); if (!ok) $(`.pc[data-i="${st.o.indexOf(st.en)}"]`).classList.add('yes'); speak(st.en); answer(ok ? 2 : 0, `${show(st.en)}</bdi> = <bdi>${st.ar}`); });
}
/* اصطد الخطأ: اضغط على الكلمة الخاطئة */
function ge(st) {
  $('#g').innerHTML = `<p class="q">أي كلمة خاطئة في هذه الجملة؟</p><div class="ersen" dir="ltr">${st.full.split(' ').map(w => `<button class="w">${w}</button>`).join('')}</div>${link('لا أعرف', 'say')}`;
  const pl = x => x.replace(/[.,!?]/g, ''), end = ok => { [...document.querySelectorAll('.ersen .w')].forEach(b => { if (pl(b.textContent) === pl(st.bad)) { b.classList.add('no'); } }); speak(st.right); answer(ok ? 2 : 0, st.right, ok ? RULE[st.gi] : ''); };
  document.querySelectorAll('.ersen .w').forEach(b => b.onclick = () => end(pl(b.textContent) === pl(st.bad)));
  $('#g .lnk').onclick = () => end(false);
}
/* بناء الجملة بالكلمات: b عربي←إنجليزي، ea إنجليزي←عربي، lb ما تسمعه */
function gb(st) {
  const E = st.k === 'ea', T = (E ? st.ar : st.en).split(' '), lab = w => E ? w : word(w), dir = E ? 'rtl' : 'ltr';
  const bank = sh([...T, ...st.x].map(w => ({ w }))); let ans = [];
  $('#g').innerHTML = `<p class="q">${{ b: 'اكتب هذه الجملة بالإنجليزية', ea: 'ماذا تعني هذه الجملة؟', lb: 'اضغط على ما تسمعه' }[st.k]}</p>${E ? bubble(st.en) : st.k === 'lb' ? listenBtns(st.en) : `<div class="say talk">${who(S.k, 'happy', 92)}<p class="ar">${st.ar}</p></div>`}<div class="ans" dir="${dir}"></div><div class="bank" dir="${dir}"></div><button class="go">تحقق</button>${st.k === 'lb' ? noEar() : ''}`;
  if (st.k !== 'b') auto(st);
  const an = $('.ans'), bk = $('.bank'), chk = $('#g .go');
  const draw = () => { an.innerHTML = bk.innerHTML = ''; ans.forEach((x, j) => an.append(mk('w', lab(x.w), () => { ans.splice(j, 1); draw(); }))); bank.forEach(x => { const b = mk('w', lab(x.w), () => { ans.push(x); if (!E) speak(x.w); draw(); }); b.disabled = ans.includes(x); bk.append(b); }); chk.disabled = !ans.length; };
  draw(); chk.onclick = () => {
    const t = ans.map(x => x.w), same = t.join(' ') === T.join(' '), bag = E && [...t].sort().join(' ') === [...T].sort().join(' ');
    if (!E) st.inp = t.join(' '); if (st.k === 'b') speak(st.en); answer(same ? 2 : bag ? 1 : 0, E ? st.ar : show(st.en) + (st.k === 'lb' ? `</bdi> = <bdi>${st.ar}` : ''), !same && bag ? 'فهمت المعنى. الترتيب الأفضل:' : '');
  };
}
function gd(st) {
  const d = st.k === 'd';
  $('#g').innerHTML = `<p class="q">${d ? 'اكتب ما تسمعه' : 'اكتب بالإنجليزية'}</p>${d ? listenBtns(st.en) + (st.dif >= 4 ? '' : `<p class="hint">المعنى: ${st.ar}</p>`) : EM[st.en] ? `<div class="pw"><i aria-hidden="true">${EM[st.en]}</i><p class="ar">${st.ar}</p></div>` : `<div class="say talk">${who(S.k, 'happy', 92)}<p class="ar">${st.ar}</p></div>`}<input id="in" dir="ltr" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="إجابتك"><button class="go">تحقق</button>${link('لا أعرف', 'say')}${d ? noEar() : ''}`;
  if (d) auto(st); const inp = $('#in'), chk = () => { if (!inp.value.trim()) return inp.focus(); const r = judge(inp.value, st.en, d); st.inp = inp.value; inp.blur(); if (!d) speak(st.en); answer(r, show(st.en), r === 1 ? 'مقبول، لكن انتبه لطريقة الكتابة:' : ''); };
  $('#g .go').onclick = chk; $('#g .lnk').onclick = () => answer(0, show(st.en));
  inp.onkeydown = e => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); chk(); } }; 
}

/* ===== النطق ===== */
let recOff = 0;
const canRec = force => (force || Date.now() > recOff) && !!(NATIVE('SpeechRecognition') || window.SpeechRecognition || window.webkitSpeechRecognition);
let recNow = null;
async function hear() {
  const N = NATIVE('SpeechRecognition');
  if (N) { const a = await N.available(); if (!a.available) throw Error('no'); const p = await N.requestPermissions(); if (p.speechRecognition && p.speechRecognition !== 'granted') throw Error('perm'); const r = await N.start({ language: 'en-US', maxResults: 5, partialResults: false, popup: false }); return r.matches || []; }
  return new Promise((ok, no) => { const R = new (window.SpeechRecognition || window.webkitSpeechRecognition)(); recNow = R; let got; R.lang = 'en-US'; R.maxAlternatives = 5; R.onresult = e => { got = [...e.results[0]].map(x => x.transcript); ok(got); }; R.onerror = e => e.error === 'no-speech' ? ok([]) : no(Error(e.error)); R.onend = () => got || ok([]); R.start(); });
}
function matchWords(said, en) { const t = canon(en).split(' '), used = canon(said).split(' '); return t.map(w => { const i = used.findIndex(x => x === w || (w.length > 4 && lev(x, w) < 2)); if (i < 0) return 0; used.splice(i, 1); return 1; }); }
function gv(st) {
  let tries = 0;
  $('#g').innerHTML = `<p class="q">اقرأ بصوت عال</p><p class="bl" id="vw">${show(st.en)}</p><p class="hint">${st.ar}</p>${listenBtns(st.en)}<button class="mic" aria-label="اضغط وتكلم"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3.500 3.500 0 013.500 3.500v6a3.500 3.500 0 01-7 0v-6A3.500 3.500 0 0112 2zM5 11h2a5 5 0 0010 0h2a7 7 0 01-6 6.900V21h3v2H8v-2h3v-3.100A7 7 0 015 11z"/></svg></button><p class="hint" id="vs">اضغط على الميكروفون ثم تكلم</p>${link('لا أستطيع الكلام الآن', 'say')}`;
  const skip = () => { recOff = Date.now() + 9e5; try { recNow && recNow.abort(); } catch (e) {} if (S.talk) return train(); S.xs = S.xs.filter((x, i) => i <= S.k || x.k !== 'v'); S.k++; step(); };
  $('#g .lnk').onclick = skip;
  $('.mic').onclick = async () => {
    const m = $('.mic'); m.disabled = true; m.classList.add('on'); $('#vs').textContent = 'أسمعك...'; try { speechSynthesis.cancel(); } catch (e) {}
    let r; try { r = await hear(); } catch (e) { if (S && S.cur === st && !S.lock) { toast('الميكروفون غير متاح، نكمل بدونه'); skip(); } return; }
    if (!S || S.cur !== st || S.lock) return; m.disabled = false; m.classList.remove('on');
    if (!r.length) { $('#vs').textContent = 'لم أسمع شيئا، حاول مرة أخرى'; return; }
    const best = r.map(x => matchWords(x, st.en)).sort((a, b) => b.reduce((x, y) => x + y, 0) - a.reduce((x, y) => x + y, 0))[0], pc = best.reduce((x, y) => x + y, 0) / best.length;
    const cw = canon(st.en).split(' '); $('#vw').innerHTML = cw.map((w, i) => `<span class="${best[i] ? 'y' : 'n'}">${word(w)}</span>`).join(' '); tries++;
    if (pc >= .7) answer(2, '', `نطق مفهوم بنسبة ${Math.round(pc * 100)}%`); else if (tries >= 3) { answer(1, '', 'نتابع، وستتحسن مع التكرار'); } else $('#vs').textContent = 'قريب! أعد الكلمات الملونة بالأحمر';
  };
}

/* ===== اختبارات ونصوص ===== */
const textQs = (tx, ear) => {
  const [en, , Q] = tx, sens = en.match(/[^.!?]+[.!?]+["”]?/g).map(x => x.trim()).filter(x => x.split(' ').length > 3), xs = Q.map(q => ({ k: 'rq', tx: en, tr: tx[1], ear, q: q[0], a: q[1], o: sh(q.slice(1)) }));
  sh(sens).slice(0, 2).forEach(z => { const ws = z.split(' ').filter(w => plain(w).length > 3 && IDX[plain(w)] && !IDX[plain(w)].s); if (!ws.length) return; const w = rnd(ws), c = plain(w), o = sh([...new Set(en.split(' ').map(plain))].filter(x => x.length > 3 && x !== c && IDX[x])).slice(0, 2); if (o.length === 2) xs.push({ k: 'mc', q: z.replace(w, w.replace(/[a-zA-Z']+/, '___')), a: c, o: sh([c, ...o]) }); });
  if (sens.length > 2) { const i = sh(sens.map((_, i) => i)).slice(0, 3).sort((a, b) => a - b).map(i => sens[i]); xs.push({ k: 'so', q: 'أي جملة جاءت أولا في النص؟', a: i[0], o: sh(i) }); }
  const v = sh([...new Set(en.split(' ').map(plain))].filter(w => w.length > 3 && IDX[w] && !IDX[w].s))[0]; if (v) xs.push(G.r(itemOf(v), ST.find(s => s.k === IDX[v].k)));
  return xs;
};
function texts() {
  const s = ST[P.cur]; page(`<div class="top"><button class="x" data-go="train" aria-label="رجوع">✕</button><h1>نصوص ${s.k}</h1></div><div class="say">${pose('read', 'happy', 130)}<p>اقرأ أو استمع، ثم أجب عن الأسئلة.</p></div><div class="stg">${ST.map((x, i) => `<button data-go="txst|${i}" class="${i === P.cur ? 'on' : ''}" ${unlocked(i) ? '' : 'disabled'}>${x.k}${unlocked(i) ? '' : ' 🔒'}</button>`).join('')}</div><div class="les one">${s.t.map((t, u) => { const v = P.tx[s.k + u]; return `<button class="row tr1" data-go="text|${u}"><b>${t.n}</b><span>${v === undefined ? 'جديد' : v + '%'}${v >= 80 ? ' ✓' : ''}</span></button>`; }).join('')}</div>`);
}
function text(u) {
  const s = ST[P.cur], x = s.t[u].r[0]; page(`<div class="top"><button class="x" data-go="texts" aria-label="رجوع">✕</button><h1>${s.t[u].n}</h1></div><div class="txt big" dir="ltr">${hints(x[0])}</div><div class="ls"><button class="spk" data-say="${esc(x[0])}">🔊 استمع</button><button class="spk sm" data-say="${esc(x[0])}" data-slow="1" aria-label="استمع ببطء">🐢</button></div><details class="dt"><summary>الترجمة الكاملة</summary><p>${x[1]}</p></details>${go('ابدأ الأسئلة', `textQ|${u}|0`)}${go('أصعب: أسئلة بالاستماع فقط', `textQ|${u}|1`, 'alt')}`);
}
const textQ = (u, ear) => { const s = ST[P.cur]; begin({ kind: 'tx', s, u, xs: textQs(rnd(s.t[u].r), ear) }); };
/* أسئلة متنوعة من مجموعة وحدات */
function mixQs(s, us, n) {
  const W = sh(us.flatMap(u => s.t[u].w.map(w => [w, u]))), Z = sh(us.flatMap(u => s.t[u].s.map(x => [x, u]))), T = ['t', 'h', 'q', 'mp', 'd'], xs = [];
  for (let j = 0; j < n; j++) { const [w, u] = W[j % W.length], [z] = Z[j % Z.length]; xs.push(j % 3 === 2 ? [G.b(z, s, 2), G.ea(z, s, u), G.d(z, s, 0), G.t(z)][(j / 3 | 0) % 4] : G[T[j % T.length]](w, s, 2)); }
  return xs;
}
/* اختبار مرحلي بعد كل 5 وحدات */
function check(c) { const s = ST[P.cur], us = [0, 1, 2, 3, 4].map(i => c * 5 + i).filter(u => u < s.t.length), xs = mixQs(s, us, 11), e = G.er(s.k); if (e) xs.push(e); begin({ kind: 'ck', s, c, xs: [...xs, ...textQs(rnd(s.t[rnd(us)].r)).slice(0, 3)] }); }
/* تجاوز وحدة تعرفها */
function jump(u) { const s = ST[P.cur]; begin({ kind: 'ju', s, u, xs: mixQs(s, [u], 10) }); }

/* ===== المسارات ومهمة اليوم وتحدي الدقيقة ===== */
function trackGo(j, i) { const s = TRS[j]; if (i > (P.tr[s.tr] || 0) || i >= s.L) return tracks(); P.track = s.tr; begin({ kind: 'tk', s, j, i, xs: build(s, i) }); }
const trackCard = j => { const x = TRACKS[j], d = P.tr[x.id] || 0, L = TRS[j].L; return `<div class="card"><h2>${x.i} مسار ${x.n}</h2><p>${x.packs.map(p => p.n).join(' · ')}</p>${`<div class="sb one"><i><u style="width:${d / L * 100}%"></u></i><b>${d}/${L}</b></div>`}${d < L ? go(d ? 'واصل المسار' : 'ابدأ المسار', `trk|${j}|${d}`) : go('أعد من البداية', `trk|${j}|0`, 'alt')}</div>`; };
function tracks() { page(`<div class="top"><button class="x" data-go="train" aria-label="رجوع">✕</button><h1>المسارات</h1></div><p class="sub">كلمات وجمل خاصة بهدفك، تتعلمها مع دروسك العادية. الأفضل أن تبدأها بعد نصف A1.</p>${TRACKS.map((x, j) => trackCard(j)).join('')}<p class="sub">مسار البكالوريا مساعدة عامة، فراجع برنامج شعبتك.</p>`); }
function missionCard() { const [m, ex] = MISSION[today() % MISSION.length], ok = P.mi === today(); return `<div class="card ms ${ok ? 'ok' : ''}"><h2>🌍 مهمة اليوم</h2><p>${m}</p><details><summary>مثال يساعدك</summary>${ex.map(e => `<p dir="ltr">${e}</p>`).join('')}</details>${ok ? '<b>أحسنت، أنجزتها ✓</b>' : go('أنجزتها +10', 'mission', 'alt mini')}</div>`; }
function mission() { if (P.mi !== today()) { P.mi = today(); count('mi'); addXP(10); checkAch(); save(); sfx('win'); confetti(); } const y = scrollY; home(1); scrollTo(0, y); }
function minute() {
  let ws = Object.keys(P.srs).filter(w => !IDX[w].s); const own = ws.length >= 10; if (!own) ws = ST[0].t.slice(0, 3).flatMap(t => t.w.map(w => w[0]));
  let score = 0, miss = 0, left = 60, over = 0; const next = dq(ws);
  page(`<div class="top"><button class="x" data-go="train" aria-label="خروج">✕</button><div class="bar"><i id="mt" style="width:100%"></i></div><div class="h" id="ms">0</div></div><p class="q">ما معناها؟ بسرعة!</p><div id="mq"></div>`);
  const box = $('#mq'), draw = () => {
    const w = next(), ar = IDX[w].ar, o = sh([ar, ...sh(ws.filter(x => IDX[x].ar !== ar)).slice(0, 2).map(x => IDX[x].ar)]);
    box.innerHTML = `<p class="tw" dir="ltr" style="text-align:center;margin-bottom:16px">${show(w)}</p><div class="opts"></div>`;
    o.forEach(x => box.querySelector('.opts').append(mk('c', x, e => { if (over) return; const ok = x === ar; if (P.srs[w]) touch(w, 0, ok, 0, 0); if (ok) { score++; sfx('tap'); $('#ms').textContent = score; draw(); } else { miss++; left -= 3; e.currentTarget.classList.add('no'); e.currentTarget.disabled = true; sfx('bad'); } })));
  };
  const T = setInterval(() => {
    if (!box.isConnected) return clearInterval(T); left--; $('#mt').style.width = Math.max(0, left) / 60 * 100 + '%'; if (left > 0) return;
    clearInterval(T); over = 1; const rec = score > P.mb, xp = Math.min(30, score); P.mb = Math.max(P.mb, score); if (xp) addXP(xp); count('min'); const ach = checkAch(); save(); sfx('win'); if (rec) confetti();
    page(`<div class="center">${fox(rec ? 'wow' : 'happy', 140)}<h1>${rec ? 'رقم قياسي جديد!' : 'انتهى الوقت'}</h1></div>${statRow([[score, 'صحيحة'], [miss, 'خاطئة'], [P.mb, 'رقمك القياسي']])}${ach.map(a => `<div class="pass">${a[1]} إنجاز جديد: ${a[2]}</div>`).join('')}${go('مرة أخرى', 'minute')}${link('رجوع', 'train')}`);
  }, 1000);
  draw();
}

/* ===== تدرّب ===== */
function train() {
  const n = due().length, tot = Object.keys(P.srs).length, strong = Object.values(P.srs).filter(x => x[0] >= 4).length;
  page(flame() + `<h1>تدرّب</h1><div class="card"><h2>المراجعة الذكية</h2><p>كل كلمة تعلمتها ترجع لك قبل أن تنساها: بعد يوم، ثم 3 أيام، ثم أسبوع، وهكذا.</p>${statRow([[n, 'للمراجعة الآن'], [tot, 'تعلمتها'], [strong, 'ثابتة']])}${n ? go('راجع الآن', 'review') : `<p class="tip">${tot ? 'لا شيء اليوم. عد غدا.' : 'أنهِ درسا واحدا لتبدأ المراجعة.'}</p>`}</div>
  <div class="card"><h2>📖 نصوص وأسئلة</h2><p>نص قصير لكل وحدة، تقرؤه أو تسمعه ثم تجيب. أنهيت ${Object.keys(P.tx).length}.</p>${go('افتح النصوص', 'texts', 'alt')}</div>
  ${TRACKS.some(x => x.id === P.track) ? trackCard(TRACKS.findIndex(x => x.id === P.track)) + link('كل المسارات', 'tracks') : `<div class="card"><h2>المسارات</h2><p>السفر، العمل، الإعلام الآلي، البكالوريا: كلمات خاصة بهدفك.</p>${go('اختر مسارك', 'tracks', 'alt')}</div>`}
  <div class="card"><h2>⏱️ تحدّي الدقيقة</h2><p>كم كلمة تعرف في 60 ثانية؟ ${P.mb ? 'رقمك القياسي: ' + P.mb : ''}</p>${go('ابدأ التحدي', 'minute', 'alt')}</div>
  <div class="card"><h2>النطق</h2><p>اقرأ جملا من دروسك بصوتك، والتطبيق يبين لك الكلمات التي لم تفهم.</p>${canRec(1) ? go('ابدأ الكلام', 'talk', 'alt') : '<p class="tip">التعرف على الصوت غير متوفر هنا. جرّبه في تطبيق أندرويد أو متصفح Chrome.</p>'}</div>
  <div class="card"><h2>القواعد</h2><p>${GRAMMAR.length} درسا قصيرا بالعربية، مع تمارين. أنهيت ${Object.keys(P.gr).length}.</p>${go('افتح القواعد', 'grams', 'alt')}</div>`, 'train');
}
function grams() { page(`<div class="top"><button class="x" data-go="train" aria-label="رجوع">✕</button><h1>القواعد</h1></div>` + ['A1', 'A2'].map(k => `<h2>${k}</h2><div class="les one">${GRAMMAR.map((g, i) => g.k === k ? `<button class="row" data-go="gram|${i}"><b>${g.n}</b><span>${P.gr[i] !== undefined ? P.gr[i] + '% ✓' : 'جديد'}</span></button>` : '').join('')}</div>`).join('')); }
let gramAt = 0;
function gram(i) {
  gramAt = i;
  const g = GRAMMAR[i]; page(`<div class="top"><button class="x" data-go="grams" aria-label="رجوع">✕</button><h1>${g.n}</h1></div>${gexp(i).map(p => `<p class="ex">${p}</p>`).join('')}${dzBtn()}<h3>أمثلة</h3><div class="les one">${g.x.map(x => `<button class="row" data-say="${x[0]}"><b dir="ltr">${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>${go('تمرّن على القاعدة', 'gramq|' + i)}`);
}
function gramq(i) { begin({ kind: 'gr', gi: i, xs: sh(GRAMMAR[i].q).map(q => ({ k: 'mc', q: q[0], a: q[1], o: sh(q.slice(1)) })) }); }

/* ===== قصص ===== */
const life = () => LIFE.map((s, i) => [s, i]);
function stories() {
  const card = (go, icon, name, ok, sub) => `<button class="sc ${ok ? 'ok' : ''}" data-go="${go}"><i aria-hidden="true">${icon}</i><b>${name}</b><small>${sub}</small></button>`;
  page(flame() + `<h1>مواقف وقصص</h1><h2>مواقف من الحياة</h2><p class="sub">أنت في الموقف. ما تقوله يغير ما يحدث.</p><div class="sg">${life().sort((a, b) => ORDER.indexOf(a[0].k) - ORDER.indexOf(b[0].k) || a[0].u - b[0].u).map(([s, i]) => card('sit|' + i, s.i, s.n, P.sit[i], P.sit[i] ? '★'.repeat(P.sit[i]) : s.k)).join('')}</div><h2>قصص تشارك فيها</h2><p class="sub">اضغط على أي كلمة لترى معناها، وخذ دورك في الحوار.</p><div class="sg">${STORIES.map((s, i) => card('story|' + i, s.i, s.n, P.sto[i], P.sto[i] ? 'قرأتها ✓' : s.k + ' · +20')).join('')}</div>`, 'book');
}
/* سطر محادثة: كل كلمة قابلة للضغط، وزر للصوت، وزر للترجمة الكاملة */
function chatLine(box, who, en, ar, me, cls = '', av = '') {
  const d = document.createElement('div'); d.className = 'ln ' + (me ? 'me ' : '') + cls; d.dir = 'ltr';
  d.innerHTML = `${who ? `<small>${av ? face(av, 34) : ''}${who}</small>` : ''}<div class="lt"><button class="sp" data-say="${en.replace(/"/g, '')}" aria-label="استمع">🔊</button><p>${hints(en)}</p></div><button class="tb" aria-label="ترجمة الجملة" aria-expanded="false">ع</button><p class="tr" dir="rtl" hidden>${ar}</p>`;
  d.querySelector('.tb').onclick = e => { const p = d.querySelector('.tr'); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); };
  box.append(d); return d;
}
const plain = w => w.toLowerCase().replace(/[^a-z']/g, '');
/* الكلمات المستعملة في الحياة تقوي ذاكرتها أيضا */
const used = (en, k) => { new Set(en.split(' ').map(plain)).forEach(w => IDX[w] && P.srs[w] && touch(w, k, 1, 0, 0)); };
const down = () => { const e = $('#act'); e && e.scrollIntoView({ block: 'end' }); };

function story(i) {
  const s = STORIES[i], me = ROLE[i], LK = LOOK.story[i]; if (me === 'Lina' || me === 'Sara') LK.splice(0, 3, LK[0], LK[1], 'lina'); let n = 0, turn = 0;
  page(`<div class="top"><button class="x" data-go="book" aria-label="رجوع">✕</button><h1>${s.n}</h1></div>${scene(LK[0], LK[1], LK[2])}<p class="sub">${me ? `أنت <b>${me}</b> في هذا الحوار. ` : ''}اضغط على أي كلمة لترى معناها، وعلى «ع» لترجمة الجملة.</p><div id="sl"></div><div id="act"></div>`);
  const box = $('#sl'), act = $('#act');
  const more = () => { act.innerHTML = '<button class="go" id="sn"></button>'; $('#sn').textContent = n < s.l.length ? 'التالي' : 'الأسئلة'; $('#sn').onclick = next1; down(); };
  const put = () => { const [who, en, ar] = s.l[n++]; chatLine(box, who === 'Story' ? '' : who === me ? 'أنت' : who, en, ar, who === me, '', who === 'Story' ? '' : who === me ? LK[2] : LK[1]); speak(en); };
  const win = k => { sfx('ok'); used(s.l[n][1], k); addXP(5); save(); put(); more(); };
  const pick = (q, opts, right, k) => {
    act.innerHTML = `<div class="turn">${q}<div class="opts"></div></div>`;
    sh(opts).forEach(o => $('#act .opts').append(mk('c en', o, e => { if (o === right) win(k); else { e.currentTarget.classList.add('no'); e.currentTarget.disabled = true; sfx('bad'); } }))); down();
  };
  function next1() {
    if (n >= s.l.length) return begin({ kind: 'sto', si: i, xs: s.q.map(q => ({ k: 'rq', q: q[0], a: q[1], o: sh(q.slice(1)) })) });
    const [who, en, ar] = s.l[n], g = GUESS[i];
    if (g && g[0] === n && !act.dataset.g) {                       // توقع: كل الأجوبة مقبولة، والقصة تكشف الحقيقة
      act.dataset.g = 1; act.innerHTML = `<div class="turn"><p class="q">${g[1]}</p><div class="opts"></div></div>`;
      g[2].forEach(o => $('#act .opts').append(mk('c en', o, () => { toast('لنر هل توقعك صحيح...'); speak(o); put(); more(); }))); return down();
    }
    if (who === me) {
      const words1 = en.split(' ');
      if (turn++ % 2 && words1.length > 2 && words1.length < 10) {   // ابن ردك بالكلمات
        let ans = []; const bank = sh(words1.map(w => ({ w })));
        act.innerHTML = `<div class="turn"><p class="q">دورك، قل: «${ar}»</p><div class="ans" dir="ltr"></div><div class="bank" dir="ltr"></div><button class="go">قلها</button></div>`;
        const draw = () => { const a = $('#act .ans'), b = $('#act .bank'); a.innerHTML = b.innerHTML = ''; ans.forEach((x, j) => a.append(mk('w', x.w, () => { ans.splice(j, 1); draw(); }))); bank.forEach(x => { const e = mk('w', x.w, () => { ans.push(x); draw(); }); e.disabled = ans.includes(x); b.append(e); }); $('#act .go').disabled = ans.length < words1.length; };
        draw(); $('#act .go').onclick = () => { if (ans.map(x => x.w).join(' ') === en) win(2); else { sfx('bad'); toast('الترتيب ليس صحيحا، حاول مرة أخرى'); let k = 0; while (k < ans.length && ans[k].w === words1[k]) k++; ans = ans.slice(0, k); draw(); } }; return down();
      }
      const other = sh([...new Set(s.l.map(l => l[1]))].filter(x => x !== en)).slice(0, 2);
      return pick(`<p class="q">دورك، ماذا تقول؟</p><p class="hint">المعنى: ${ar}</p>`, [en, ...other], en, 0);
    }
    const c = en.split(' ').map(plain).filter(w => w.length > 3 && IDX[w] && !IDX[w].s);
    if (!me && n > 0 && n % 2 === 0 && c.length) {                  // أكمل السطر قبل أن يظهر
      const w = rnd(c), o = sh(singles(ST[0])).filter(x => x !== w && x.length > 3 && !IDX[x].ar.includes(IDX[w].ar)).slice(0, 2);
      let hit = 0; return pick(`<p class="q">أكمل القصة</p><p class="hint">${ar}</p><p class="bl">${en.split(' ').map(x => !hit && plain(x) === w ? (hit = 1, '____') : x).join(' ')}</p>`, [w, ...o], w, 0);
    }
    put(); more();
  }
  put(); more();
}

/* ===== المواقف ===== */
function sit(i) {
  const s = LIFE[i], done = P.sit[i];
  page(`<div class="top"><button class="x" data-go="book" aria-label="رجوع">✕</button><h1>${s.n}</h1></div>${scene(LOOK.life[s.n][0], LOOK.life[s.n][1], 'amine')}<div class="tch"><p class="ta">${s.goal}</p>${done ? `<p class="stars">${'★'.repeat(done)}<s>${'★'.repeat(3 - done)}</s></p>` : ''}</div>${go('ابدأ: أختار ردي', `sitGo|${i}|pick`)}${go('أصعب: أجيب بكلامي', `sitGo|${i}|own`, 'alt')}<p class="sub">في الوضع الصعب تكتب ردك أو تقوله بصوتك، والشخص يجيبك إن فهمك.</p>`);
}
/* أي رد يشبه ما كتبه المتعلم؟ */
const LITTLE = new Set('a an the to of is am are i it my me please and do'.split(' '));
function closest(text, os) {
  const key = t => [...new Set(canon(t).split(' ').filter(w => !LITTLE.has(w)))], neg = t => /\b(no|not|never)\b/.test(canon(t));
  const a = key(text), all = os.map(o => key(o.en)); if (!a.length) return null;
  const near = w => a.some(x => x === w || (w.length > 4 && lev(x, w) < 2) || (ALT[w] || []).includes(x));
  const rank = os.map((o, j) => {
    if (judge(text, o.en)) return [o, 2];
    const hit = all[j].filter(near).length, uniq = all[j].filter(w => all.filter(x => x.includes(w)).length === 1), u = uniq.filter(near);
    let p = 2 * hit / (a.length + all[j].length) + .3 * (uniq.length ? u.length / uniq.length : 0);
    if (u.some(w => w.length > 4)) p = Math.max(p, .32);
    return [o, neg(text) === neg(o.en) ? p : p * .4];        // «لست...» لا تساوي «أنا...»
  }).sort((x, y) => Math.abs(y[1] - x[1]) < .16 && y[1] < 2 && x[1] < 2 ? y[0].q - x[0].q || y[1] - x[1] : y[1] - x[1]);
  return rank[0][1] >= .3 ? rank[0][0] : null;
}
function sitGo(i, mode) {
  const s = LIFE[i], notes = []; let tot = 0, got = 0, gain = 0, live = 1;
  page(`<div class="top"><button class="x" data-go="sit|${i}" aria-label="خروج">✕</button><h1>${s.n}</h1></div>${scene(LOOK.life[s.n][0], LOOK.life[s.n][1], 'amine')}<p class="sub">${s.goal}</p><div id="sl"></div><div id="act"></div>`);
  const box = $('#sl'), act = $('#act'), here = () => live && box.isConnected;
  const node = id => {
    if (!here()) return; if (id[0] === '=') return end(id);
    const N = s.N[id]; chatLine(box, s.who, N.en, N.ar, 0, '', LOOK.life[s.n][1]); speak(N.en); mode === 'own' ? own(N, 0) : choose(N);
  };
  const reply = (o, text, k) => {
    act.innerHTML = ''; const d = chatLine(box, 'أنت', text || o.en, o.ar, 1, 'q' + o.q, 'amine'); const lf = $('.scene .who1'); if (lf) lf.innerHTML = inner(LOOK.life[s.n][1], o.q === 2 ? 'wow' : o.q ? 'happy' : 'sad'); tot += 2; got += o.q;
    if (o.q) { used(o.en, k); gain += 5; addXP(5); } sfx(o.q === 2 ? 'ok' : o.q ? 'tap' : 'bad'); save();
    if (o.note) { const p = document.createElement('p'); p.className = 'nt'; p.innerHTML = (o.q === 2 ? '👏 ' : '💡 ') + '<bdi></bdi>'; p.lastChild.textContent = o.note; d.after(p); if (o.q < 2) notes.push([o.en, o.note]); }
    act.innerHTML = '<button class="go">تابع</button>'; $('#act .go').onclick = () => node(o.to); down();
  };
  const choose = N => {
    act.innerHTML = '<div class="turn"><p class="q">ماذا تقول؟</p></div>';
    sh(N.o).forEach(o => { const w = document.createElement('div'); w.className = 'rpl'; w.dir = 'ltr'; w.innerHTML = '<button class="c en"></button><button class="tb" aria-label="المعنى">ع</button><p class="tr" dir="rtl" hidden></p>'; const [a, b] = w.querySelectorAll('button'); a.textContent = o.en; w.querySelector('p').textContent = o.ar; a.onclick = () => { speak(o.en); reply(o, '', 0); }; b.onclick = () => { const p = w.querySelector('p'); p.hidden = !p.hidden; }; $('#act .turn').append(w); }); down();
  };
  const own = (N, miss) => {
    act.innerHTML = `<div class="turn"><p class="q">أجب بكلامك</p><input id="in" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" aria-label="ردك"><div class="ls">${canRec(1) ? '<button class="spk sm" id="mc">🎤 تكلم</button>' : ''}<button class="lnk" id="hp">أعطني اقتراحات</button></div><button class="go">قلها</button></div>`;
    const inp = $('#in'), send = () => {
      const t = inp.value.trim(); if (!t) return inp.focus(); const o = closest(t, N.o); if (o) { inp.blur(); return reply(o, t.replace(/[<>&"]/g, ''), 2); }
      chatLine(box, 'أنت', t.replace(/[<>&"]/g, ''), '', 1).querySelector('.tb').remove(); chatLine(box, s.who, 'Sorry, I do not understand.', 'عذرا، لا أفهم.'); speak('Sorry, I do not understand.'); miss ? choose(N) : own(N, 1);
    };
    $('#act .go').onclick = send; inp.onkeydown = e => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); send(); } }; $('#hp').onclick = () => choose(N);
    const m = $('#mc'); if (m) m.onclick = async () => { m.disabled = true; m.textContent = '🎤 أسمعك...'; try { const r = await hear(); if (inp.isConnected && r[0]) { inp.value = r[0]; } else if (inp.isConnected) toast('لم أسمع شيئا'); } catch (e) { toast('الميكروفون غير متاح، اكتب ردك'); } m.disabled = false; m.textContent = '🎤 تكلم'; };
    down();
  };
  const end = id => {
    live = 0; const pc = tot ? got / tot : 0, st = pc >= .9 ? 3 : pc >= .6 ? 2 : 1, first = !P.sit[i]; P.sit[i] = Math.max(P.sit[i] || 0, st); if (first) { gain += 20; addXP(20); } const ach = checkAch(); save(); sfx('win'); if (st > 1) confetti();
    page(`<div class="center">${fox(st > 1 ? 'wow' : 'happy', 130)}<h1>${s.E[id]}</h1><p class="stars" aria-label="${st} من 3 نجوم">${'★'.repeat(st)}<s>${'★'.repeat(3 - st)}</s></p></div>${statRow([['+' + gain, 'نقطة'], [Math.round(pc * 100) + '%', 'ردود مناسبة'], [tot / 2, 'رد']])}${notes.length ? `<h2>تذكّر</h2><div class="les one">${notes.map(x => `<div class="row"><b dir="ltr">${x[0]}</b><span><bdi>${x[1]}</bdi></span></div>`).join('')}</div>` : ''}${ach.map(a => `<div class="pass">${a[1]} إنجاز جديد: ${a[2]}</div>`).join('')}${st < 3 ? go('أعد الموقف بردود أخرى', `sitGo|${i}|${mode}`) : ''}${mode === 'pick' ? go('جرّبه بكلامك', `sitGo|${i}|own`, 'alt') : ''}${link('مواقف أخرى', 'book')}`);
  };
  node('1');
}

/* ===== أنا ===== */
const ACH = [['l1', '🌱', 'أول درس', () => P.n.lv, 1], ['l25', '🚀', '25 درسا', () => P.n.lv, 25], ['l100', '🏔️', '100 درس', () => P.n.lv, 100], ['s3', '🔥', 'سلسلة 3 أيام', () => P.best, 3], ['s7', '⚡', 'سلسلة 7 أيام', () => P.best, 7], ['s30', '👑', 'سلسلة 30 يوما', () => P.best, 30], ['p10', '💎', '10 دروس بلا خطأ', () => P.n.perf, 10], ['w100', '📚', '100 كلمة وجملة', () => Object.keys(P.srs).length, 100], ['w500', '🧠', '500 كلمة وجملة', () => Object.keys(P.srs).length, 500], ['r50', '🔁', '50 مراجعة ناجحة', () => P.n.rev, 50], ['g5', '📐', '5 دروس قواعد', () => Object.keys(P.gr).length, 5], ['st5', '📖', '5 قصص', () => Object.keys(P.sto).length, 5], ['si3', '🎭', '3 مواقف من الحياة', () => Object.keys(P.sit).length, 3], ['si8', '🌍', 'كل المواقف', () => Object.keys(P.sit).length, LIFE.length], ['tx10', '📜', '10 نصوص مفهومة', () => Object.values(P.tx).filter(x => x >= 80).length, 10], ['ck3', '🏰', '3 اختبارات مرحلية', () => P.n.ck, 3], ['mi7', '🧭', '7 مهمات في الحياة', () => P.n.mi, 7], ['mb20', '⏱️', '20 كلمة في دقيقة', () => P.mb, 20], ['tr1', '🛤️', 'مسار كامل', () => TRS.filter(s => (P.tr[s.tr] || 0) >= s.L).length, 1], ['gl7', '🎯', 'هدف اليوم 7 مرات', () => P.n.goal, 7], ['ex1', '🎓', 'أول اختبار ناجح', () => P.n.ex, 1]];
function checkAch() { return ACH.filter(a => !P.ach[a[0]] && (a[3]() || 0) >= a[4]).map(a => { P.ach[a[0]] = 1; return a; }); }
function me() {
  checkAch(); save(); const d = today(), w = Array.from({ length: 7 }, (_, i) => d - 6 + i), mx = Math.max(P.goal, ...w.map(x => P.dx[x] || 0)), nm = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  page(`<div class="center">${fox('happy', 110)}<h1>المستوى ${Math.floor(P.xp / 500) + 1}</h1><p class="sub">${500 - P.xp % 500} نقطة للمستوى التالي</p></div>${statRow([[streak(), 'سلسلة الأيام'], [P.xp, 'نقطة'], [Object.keys(P.srs).length, 'كلمة وجملة']])}
  <h2>آخر 7 أيام</h2><div class="wk">${w.map(x => `<div><small>${P.dx[x] || 0}</small><i class="${(P.dx[x] || 0) >= P.goal ? 'hit' : ''}" style="height:${Math.max(3, (P.dx[x] || 0) / mx * 90)}px"></i><span>${nm[(x + 4) % 7]}</span></div>`).join('')}</div>
  <h2>الإنجازات</h2><div class="ac">${ACH.map(a => `<div class="${P.ach[a[0]] ? 'ok' : ''}"><i aria-hidden="true">${a[1]}</i><b>${a[2]}</b><small>${P.ach[a[0]] ? 'تم ✓' : Math.min(a[3]() || 0, a[4]) + '/' + a[4]}</small></div>`).join('')}</div>
  ${go('مستواي الحقيقي', 'realp')}${go('الإعدادات', 'settings', 'alt')}${link('نسخ احتياطي للتقدم', 'backup')}`, 'me');
}
const seg = (act, cur, o) => `<div class="seg">${o.map(([v, t]) => `<button data-go="${act}|${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
const GOALS = [[50, 'خفيف 50'], [100, 'عادي 100'], [200, 'جاد 200']];
function settings() {
  page(`<div class="top"><button class="x" data-go="me" aria-label="رجوع">✕</button><h1>الإعدادات</h1></div><h3>الهدف اليومي (نقاط)</h3>${seg('setgoal', P.goal, GOALS)}<h3>سرعة النطق</h3>${seg('rate', P.set.rate, [[.6, 'بطيء'], [.85, 'عادي'], [1, 'سريع']])}<h3>لغة الشرح</h3><div class="seg"><button ${P.set.dz ? 'data-go="setdz"' : ''} aria-pressed="${!P.set.dz}">الفصحى</button><button ${P.set.dz ? '' : 'data-go="setdz"'} aria-pressed="${!!P.set.dz}">الدارجة</button></div><h3>المظهر</h3>${seg('theme', P.set.theme, [['', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']])}<h3>أصوات الإجابات</h3>${seg('snd', P.set.snd, [[1, P.set.snd ? 'مفعّلة' : 'معطّلة']])}
  ${NATIVE('LocalNotifications') ? `<h3>تذكير يومي</h3><div class="rm"><input type="time" id="rt" value="${P.set.remT}" aria-label="وقت التذكير"><button class="go mini" data-go="rem">${P.set.rem ? 'أوقف التذكير' : 'فعّل التذكير'}</button></div>` : ''}<p class="sub">تمارين النطق تستعمل خدمة التعرف على الصوت في هاتفك أو متصفحك، وقد ترسل الصوت إلى الشركة التي توفرها. بقية التطبيق يحفظ كل شيء على جهازك فقط.</p>`);
  const rt = $('#rt'); if (rt) rt.onchange = () => { if (!rt.value) return; P.set.remT = rt.value; save(); if (P.set.rem) remind(1); };
}
async function remind(on) {
  const N = NATIVE('LocalNotifications'); if (!N) return;
  try {
    await N.cancel({ notifications: [{ id: 1 }] }).catch(() => {});
    if (on) { const p = await N.requestPermissions(); if (p.display !== 'granted') return toast('اسمح بالإشعارات من إعدادات الهاتف'); const [hour, minute] = P.set.remT.split(':').map(Number); await N.schedule({ notifications: [{ id: 1, title: 'فنّوك ينتظرك 🦊', body: 'خمس دقائق إنجليزية تكفي اليوم', schedule: { on: { hour, minute }, allowWhileIdle: true } }] }); }
    P.set.rem = on ? 1 : 0; save(); settings(); toast(on ? 'سنذكرك كل يوم على ' + P.set.remT : 'توقف التذكير');
  } catch (e) { toast('تعذر ضبط التذكير'); }
}
function backup() { page(`<div class="top"><button class="x" data-go="me" aria-label="رجوع">✕</button><h1>نسخ احتياطي</h1></div><p class="sub">انسخ النص واحفظه. للاستعادة الصق نسخة قديمة مكانه ثم اضغط استيراد.</p><textarea id="bk" rows="8" dir="ltr" aria-label="نص النسخة"></textarea>${go('انسخ النص', 'copy')}${go('استيراد', 'imp', 'alt')}`); $('#bk').value = JSON.stringify(P); }
function imp() { let p; try { p = adopt(JSON.parse($('#bk').value)); } catch (e) { return toast('النص غير صالح. تقدمك الحالي لم يتغير.'); } P = p; save(); theme(); openU = -1; home(); toast('تمت الاستعادة'); }

/* ===== أول تشغيل ===== */
function onboard() { page(`<div class="center">${fox('wow', 170)}<h1>أنا فنّوك!</h1><p class="sub">سنتعلم الإنجليزية معا، من الصفر إلى الاحتراف، مجانا وبالعربية.</p></div><h2>كم تريد كل يوم؟</h2>${[[50, 'خفيف', 'درس واحد'], [100, 'عادي', 'درسان'], [200, 'جاد', '3 دروس']].map(g => `<button class="row big" data-go="goal|${g[0]}"><b>${g[1]}</b><span>${g[2]}</span></button>`).join('')}`); }
function onboardWhy() { page(`<div class="center">${fox('happy', 130)}<h1>لماذا تتعلم الإنجليزية؟</h1></div>${[...TRACKS.map(x => [x.id, x.i, x.n]), ['', '😊', 'للثقافة والمتعة']].map(x => `<button class="row big" data-go="why|${x[0]}"><b>${x[1]} ${x[2]}</b></button>`).join('')}`); }
function onboard2() { page(`<div class="center">${fox('happy', 150)}<h1>من أين نبدأ؟</h1></div>${go('أبدأ من الصفر', 'begin')}${go('أعرف بعض الإنجليزية: حدد مستواي', 'placeStart', 'alt')}`); }

/* ===== زر الرجوع ===== */
addEventListener('popstate', () => { if (!$('#ask').hidden) return closeAsk(); if (S) { try { history.pushState('in', ''); } catch (e) {} quit(); } else if (view !== 'home') home(); });
{ const N = NATIVE('App'); if (N) N.addListener('backButton', () => { if (!$('#ask').hidden) closeAsk(); else if (S) quit(); else if (view !== 'home' && P.on) home(); else N.exitApp(); }); }
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.Capacitor) navigator.serviceWorker.register('sw-en.js').catch(() => {});
theme(); home();

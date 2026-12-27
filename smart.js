/* ===== الذكاء: ذاكرة لكل كلمة، مستوى حقيقي، وجمل جديدة من كلمات المتعلم =====
   سجل كل كلمة P.srs[كلمة] = [الثبات 0-6، موعد المراجعة، آخر مرة، فهم، سمع، تعبير] */
const SKILL = { h: 1, d: 1, lb: 1, ml: 1, t: 2, b: 2, v: 2 };          // الباقي = فهم (0)

/* مولد الجمل: كل كلمة في الجملة يجب أن يكون المتعلم قد تعلمها */
const NN = `book|كتاب|كتابا|m|oc;pen|قلم|قلما|m|oc;bag|حقيبة|حقيبة|f|oc;shirt|قميص|قميصا|m|c;dress|فستان|فستانا|m|c;hat|قبعة|قبعة|f|oc;jacket|سترة|سترة|f|c;coat|معطف|معطفا|m|c;car|سيارة|سيارة|f|cv;bike|دراجة|دراجة|f|cv;door|باب|بابا|m|D;window|نافذة|نافذة|f|D;chair|كرسي|كرسيا|m|cF;table|طاولة|طاولة|f|cF;bed|سرير|سريرا|m|F;house|بيت|بيتا|m|P;room|غرفة|غرفة|f|P;shop|محل|محلا|m|P;hotel|فندق|فندقا|m|P;restaurant|مطعم|مطعما|m|P;cup|فنجان|فنجانا|m|oc;plate|صحن|صحنا|m|oc;spoon|ملعقة|ملعقة|f|o;fork|شوكة|شوكة|f|o;knife|سكين|سكينا|m|o;bottle|قارورة|قارورة|f|oc;towel|منشفة|منشفة|f|oc;blanket|بطانية|بطانية|f|c;pillow|وسادة|وسادة|f|c;mirror|مرآة|مرآة|f|D;pencil|قلم رصاص|قلم رصاص|m|o;map|خريطة|خريطة|f|o;ticket|تذكرة|تذكرة|f|o;apple|تفاحة|تفاحة|f|oe;egg|بيضة|بيضة|f|oe;banana|موزة|موزة|f|oe;lemon|ليمونة|ليمونة|f|oe;phone|هاتف|هاتفا|m|oc;camera|كاميرا|كاميرا|f|oc;key|مفتاح|مفتاحا|m|o;lamp|مصباح|مصباحا|m|oc;scarf|وشاح|وشاحا|m|c;ring|خاتم|خاتما|m|o`.split(';').map(x => x.split('|'));
const MASS = 'milk|الحليب;water|الماء;tea|الشاي;coffee|القهوة;juice|العصير;bread|الخبز;rice|الأرز;meat|اللحم;fish|السمك;soup|الحساء;salt|الملح;chocolate|الشوكولاتة;fruit|الفاكهة;honey|العسل;butter|الزبدة'.split(';').map(x => x.split('|'));
const COL = 'red|أحمر|حمراء;blue|أزرق|زرقاء;green|أخضر|خضراء;yellow|أصفر|صفراء;black|أسود|سوداء;white|أبيض|بيضاء'.split(';').map(x => x.split('|'));
const ADJ = 'big|كبير|كبيرة|كبيرا;small|صغير|صغيرة|صغيرا;new|جديد|جديدة|جديدا;old|قديم|قديمة|قديما;beautiful|جميل|جميلة|جميلا;cheap|رخيص|رخيصة|رخيصا'.split(';').map(x => x.split('|'));
const PRE = 'on|على;under|تحت;next to|بجانب;behind|خلف'.split(';').map(x => x.split('|'));
/* فاعل | العربية | حرف المضارع (أ ن ي ت) | s */
const SUB = [['i', '', 'أ', 0, []], ['we', '', 'ن', 0, ['we']], ['my father', 'أبي', 'ي', 1, ['father']], ['my mother', 'أمي', 'ت', 1, ['mother']], ['my brother', 'أخي', 'ي', 1, ['brother']], ['my sister', 'أختي', 'ت', 1, ['sister']], ['my uncle', 'عمي', 'ي', 1, ['uncle']], ['my grandmother', 'جدتي', 'ت', 1, ['grandmother']]];
const DOING = 'drink tea|drinks tea|شرب الشاي|drink,tea;drink coffee|drinks coffee|شرب القهوة|drink,coffee;drink milk|drinks milk|شرب الحليب|drink,milk;read a book|reads a book|قرأ كتابا|read,book;study english|studies english|درس الإنجليزية|study,english;play football|plays football|لعب كرة القدم|play,football;walk to school|walks to school|مشي إلى المدرسة|walk,school;go to the market|goes to the market|ذهب إلى السوق|go,market;cook dinner|cooks dinner|طبخ العشاء|cook,dinner;watch television|watches television|شاهد التلفاز|television;clean the house|cleans the house|نظف البيت|clean,house;listen to music|listens to music|ستمع إلى الموسيقى|listen,music;speak arabic|speaks arabic|تكلم العربية|speak,arabic;work in a restaurant|works in a restaurant|عمل في مطعم|work,restaurant'.split(';').map(x => x.split('|'));
const WHEN = [['every day', 'كل يوم', 'every day'], ['in the morning', 'في الصباح', 'morning'], ['in the evening', 'في المساء', 'evening'], ['on friday', 'يوم الجمعة', 'friday'], ['on saturday', 'يوم السبت', 'saturday'], ['in summer', 'في الصيف', 'summer'], ['at night', 'في الليل', 'night']];
const WANT = [['i want', 'أريد', ['want']], ['i need', 'أحتاج', ['need']], ['we want', 'نريد', ['want', 'we']], ['i see', 'أرى', ['see']], ['she wants', 'تريد', ['want', 'she']], ['he needs', 'يحتاج', ['need', 'he']], ['i have', 'عندي', []], ['we have', 'عندنا', ['we']]];
const art = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w, al = x => 'ال' + x;
const nn = f => rnd(NN.filter(n => [...f].some(c => n[4].includes(c)))), agree = (n, a) => n[3] === 'f' ? a[2] : a[1];
const TPL = [
  () => { const n = nn('cv'), c = rnd(COL); return [`the ${n[0]} is ${c[0]}`, `${al(n[1])} ${agree(n, c)}`, [n[0], c[0]]]; },
  () => { const n = nn('ocvFPD'), a = rnd(ADJ); return n[1].includes(' ') ? null : [`the ${n[0]} is ${a[0]}`, `${al(n[1])} ${agree(n, a)}`, [n[0], a[0]]]; },
  () => { const n = nn('ocve'), v = rnd(WANT), h = v[1][0] === 'ع'; return [`${v[0]} ${art(n[0])}`, `${v[1]} ${h ? n[1] : n[2]}`, [n[0], ...v[2]]]; },
  () => { const n = nn('cv'), c = rnd(COL), v = rnd(WANT), h = v[1][0] === 'ع'; return [`${v[0]} ${art(c[0])} ${n[0]}`, `${v[1]} ${h ? n[1] : n[2]} ${agree(n, c)}`, [n[0], c[0], ...v[2]]]; },
  () => { const n = nn('ocvF'), a = rnd(ADJ), v = rnd(WANT), h = v[1][0] === 'ع'; return [`${v[0]} ${art(a[0])} ${n[0]}`, `${v[1]} ${h ? n[1] : n[2]} ${n[3] === 'f' ? a[2] : h ? a[1] : a[3]}`, [n[0], a[0], ...v[2]]]; },
  () => { const n = nn('oe'), p = rnd(PRE), f = nn('F'); return n[1].includes(' ') ? null : [`the ${n[0]} is ${p[0]} the ${f[0]}`, `${al(n[1])} ${p[1]} ${al(f[1])}`, [n[0], p[0], f[0]]]; },
  () => { const n = nn('oecvP'); return n[1].includes(' ') ? null : [`where is the ${n[0]}`, `أين ${al(n[1])}`, [n[0], 'where']]; },
  () => { const s = rnd(SUB), d = rnd(DOING), w = rnd(WHEN); return doing(s, d, w); },
  () => { const s = rnd(SUB), d = rnd(DOING), w = rnd(WHEN); return doing(s, d, w); },
  () => { const m = rnd(MASS), t = rnd([['i like', 'يعجبني', 'like'], ['i want', 'أريد', 'want'], ['we need', 'نحتاج', 'need']]); const f = /ة$/.test(m[1]); return [`${t[0]} ${m[0]}`, `${t[2] === 'like' && f ? 'تعجبني' : t[1]} ${m[1]}`, [m[0], t[2]]]; },
  () => { const a = rnd(MASS), b = rnd(MASS); return a === b ? null : [`${a[0]} and ${b[0]} please`, `${a[1]} و${b[1]} من فضلك`, [a[0], b[0], 'please']]; }
];
function doing(s, d, w) {
  if (/dinner/.test(d[0]) && /morning|summer|night/.test(w[0])) return null;
  const stem = { 'قرأ كتابا': { أ: 'أقرأ كتابا', ن: 'نقرأ كتابا', ي: 'يقرأ كتابا', ت: 'تقرأ كتابا' } }[d[2]], v = stem ? stem[s[2]] : s[2] + d[2];
  return [`${s[0]} ${s[3] ? d[1] : d[0]} ${w[0]}`, `${s[1] ? s[1] + ' ' : ''}${v} ${w[1]}`, [...d[3].split(','), w[2], ...s[4]]];
}
/* جملة جديدة فيها target وكل كلماتها معروفة */
function compose(target, known) {
  if (target && !COMPOSABLE.has(target)) return null;
  for (let i = 0; i < 260; i++) { const r = rnd(TPL)(); if (r && (!target || r[2].includes(target)) && r[2].every(w => w === target || known.has(w))) return r; }
  return null;
}
const COMPOSABLE = new Set([...NN.map(x => x[0]), ...MASS.map(x => x[0]), ...COL.map(x => x[0]), ...ADJ.map(x => x[0]), ...PRE.map(x => x[0]), ...SUB.flatMap(x => x[4]), ...DOING.flatMap(x => x[3].split(',')), ...WHEN.map(x => x[2]), ...WANT.flatMap(x => x[2]), 'where', 'like', 'please']);

/* ماذا تستطيع أن تفعل في الحياة: سطر لكل وحدة */
const CAN = {
A1: 'تسلّم على شخص وتعرّف بنفسك|تعدّ وتقول عمرك|تصف لون الأشياء|تحدد موعدا في الأسبوع|تتكلم عن عائلتك|تطلب أكلا وشرابا|تصف ما تلبس|تقول أين يؤلمك|تصف بيتك|تتكلم عن الطقس|تحكي ماذا تفعل كل يوم|تصف الأشياء والناس|تسأل عن السعر وتشتري|تسأل عن الطريق وتفهم الجواب|تقول الوقت وتسأل عنه|تطلب في المطعم وتدفع الحساب|تحكي ماذا فعلت أمس|تتكلم عن هواياتك|تقول ماذا تعمل|تشتري تذكرة وتتنقل|تشير إلى الأشياء والناس|تطرح أسئلة|تفهم الأسعار والأرقام الكبيرة|تقول تاريخ ميلادك|تتكلم عن الفصول والتواريخ|تشتري الخضر من السوق|تختار الفواكه والحلويات|تطلب ما ينقصك على المائدة|تطلب ما تحتاجه في غرفتك|تتابع درسا وتستعير قلما|تصف صباحك|تقول ما تريد وما تحتاج|تجد مكانا في المدينة|تصف مكان الأشياء|تقول من أين أنت وأي لغة تتكلم|تصف شخصا|تعبر عن رأيك في الأشياء|تقول كم مرة تفعل الشيء|تتكلم عن الحيوانات|تتصرف في المواقف اليومية',
A2: 'تحكي قصة قصيرة حدثت لك|تتكلم عن خططك|تقارن بين شيئين|تسافر وتحجز|تشرح للطبيب ما بك|تحل مشكلة في هاتفك|تتكلم عن مباراة|تقضي أمورك في المدينة|تقيس وترجع ما اشتريت|تجتاز مقابلة عمل بسيطة|تتكلم عن دراستك|تعبر عن مشاعرك|تصف الطبيعة|تدعو شخصا إلى مناسبة|تشرح وصفة طبخ|تتكلم عن خبر سمعته|تتعامل مع البنك|تطلب إصلاح شيء في البيت|تتكلم عن علاقاتك|تفهم النشرة الجوية|تشتكي بأدب|تتصرف في الطريق والمحطة|تتكلم عن أهدافك|تتواصل على الإنترنت|تحكي أحداثا أكثر في الماضي|تفهم المسموح والممنوع|تحدد الكميات|تتصرف في المطار|تنزل في فندق|تصف ألما بدقة|تصف لباس شخص|تقول مم صنع الشيء|تصف كيف يحدث الشيء|تصف مذاق الطعام|تتقاسم أعمال البيت|تصف طبع شخص|تقترح نشاطا لوقت الفراغ|تتصرف في حالة إسعاف بسيطة|تعطي تعليمات حركة|تجري مكالمة هاتفية'
};
for (const k in CAN) CAN[k] = CAN[k].split('|');

/* ===== الرسومات: كل الشخصيات والمشاهد مرسومة خصيصا لهذا التطبيق ===== */
const INK = '#12263F';
const svgIn = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const CASTS = {
  amine: { sk: '#E3AC7F', hr: '#2B1B14', st: 'quiff', top: '#2F7DD1', nose: 1 },
  lina: { sk: '#EDBE95', hr: '#5A2E1A', st: 'curly', top: '#E0528F' },
  jeddi: { sk: '#D79E73', hr: '#F3F3F0', st: 'chechia', top: '#8A6B4A', mus: 1, gl: 1, nose: 2, old: 1 },
  khalti: { sk: '#E3AC7F', st: 'hijab', hj: '#1F8A8C', top: '#1F8A8C', nose: 1 },
  tom: { sk: '#F6CFB2', hr: '#C9581F', st: 'spiky', top: '#3E9B5F', gl: 1, fr: 1 },
  doctor: { sk: '#C98B5E', hr: '#1E1410', st: 'bun', top: '#fff', coat: 1 },
  waiter: { sk: '#E3AC7F', hr: '#1E1410', st: 'flat', top: '#fff', bow: 1, mus: 1 },
  boss: { sk: '#EDBE95', hr: '#6B6B6B', st: 'bald', top: '#35405A', tie: '#C5303A', nose: 2 },
  emma: { sk: '#F6CFB2', hr: '#E2B84B', st: 'long', top: '#7A4FC0' }
};
const HAIR = {
  quiff: c => `<path d="M30 46Q26 16 58 14Q74 4 90 20Q96 32 90 48Q86 32 70 32Q48 34 38 30Q32 36 30 46z" fill="${c}"/>`,
  spiky: c => `<path d="M29 46L26 26L38 28L40 10L52 22L62 6L70 22L84 10L82 28L95 28L91 46Q84 32 60 32Q36 32 29 46z" fill="${c}"/>`,
  flat: c => `<path d="M30 44Q28 16 60 15Q92 16 90 44Q84 26 60 27Q36 26 30 44z" fill="${c}"/>`,
  bald: c => `<path d="M28 58Q22 44 30 38Q30 50 32 58zM92 58Q98 44 90 38Q90 50 88 58z" fill="${c}"/><path d="M52 20q8-4 16 0" stroke="${c}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
  curly: c => [[32, 34, 13], [46, 20, 13], [62, 15, 14], [78, 22, 13], [90, 36, 13], [26, 52, 12], [95, 54, 12], [24, 70, 11], [97, 72, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  bun: c => `<circle cx="60" cy="8" r="11" fill="${c}"/><path d="M29 50Q26 16 60 15Q94 16 91 50Q88 30 60 28Q34 30 29 50z" fill="${c}"/>`,
  long: c => `<path d="M29 50Q26 14 60 13Q94 14 91 50Q86 34 66 27Q50 36 29 50z" fill="${c}"/>`,
  chechia: c => `<path d="M31 32Q32 6 60 5Q88 6 89 32Q60 22 31 32z" fill="#B9252F"/><path d="M60 5q10-6 14 4" stroke="${INK}" stroke-width="2" fill="none"/><path d="M29 50q-3-12 3-18 0 10 0 18zM91 50q3-12-3-18 0 10 0 18z" fill="${c}"/>`,
  hijab: () => ''
};
const HBACK = { long: c => `<path d="M26 44Q20 96 34 104L86 104Q100 96 94 44z" fill="${c}"/>`, curly: () => '' };
function person(id, mood = 'happy', size = 92) {
  const p = CASTS[id], brow = { happy: 'M40 44q7-5 13-1M67 43q7-4 13 1', sad: 'M39 46q6-6 13-7M68 39q7 1 13 7', wow: 'M40 39q7-6 13-2M67 37q7-4 13 2' }[mood];
  const mouth = { happy: `<path class="mouth" d="M48 79q12 11 24 0q-12 3-24 0z" fill="#8E2F38"/>`, sad: `<path class="mouth" d="M50 84q10-8 20 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, wow: `<path class="mouth" d="M46 76h28q-2 16-14 16t-14-16z" fill="#8E2F38"/><path d="M50 77h20v4H50z" fill="#fff"/>` }[mood];
  const body = `<path d="M16 130q0-26 26-28h36q26 2 26 28z" fill="${p.top}" stroke="${p.top === '#fff' ? '#C9D6E4' : 'none'}"/>${p.coat ? '<path d="M46 102l14 18 14-18" fill="#7FC4D6"/><path d="M42 104q-2 16 10 18M78 104q2 14-6 16" stroke="#35405A" stroke-width="3" fill="none"/><circle cx="54" cy="123" r="4" fill="#35405A"/>' : ''}${p.bow ? `<path d="M60 106l-12-6v12zM60 106l12-6v12z" fill="${INK}"/>` : ''}${p.tie ? `<path d="M46 102l14 12 14-12z" fill="#fff"/><path d="M60 106l6 6-4 18h-4l-4-18z" fill="${p.tie}"/>` : ''}`;
  const hj = p.st === 'hijab' ? `<path d="M22 60Q18 8 60 7Q102 8 98 60Q98 96 84 112Q60 122 36 112Q22 96 22 60z" fill="${p.hj}"/>` : '';
  const face = p.st === 'hijab' ? `<path d="M34 56Q34 26 60 25Q86 26 86 56Q86 92 60 97Q34 92 34 56z" fill="${p.sk}"/>` : `<circle cx="29" cy="60" r="8" fill="${p.sk}"/><circle cx="91" cy="60" r="8" fill="${p.sk}"/><path d="M30 52Q30 20 60 20Q90 20 90 52Q92 98 60 100Q28 98 30 52z" fill="${p.sk}"/>`;
  const nose = p.nose === 2 ? `<path d="M58 52q-14 18-2 20h10q8-4-2-20" fill="#0001"/><ellipse cx="60" cy="68" rx="11" ry="8" fill="#C97C55" opacity=".55"/>` : `<ellipse cx="60" cy="66" rx="${p.nose ? 8 : 5.500}" ry="${p.nose ? 6 : 4}" fill="#C97C55" opacity=".5"/>`;
  return `<svg class="cast ${mood}" data-c="${id}" width="${size}" height="${size}" viewBox="0 -6 120 136" aria-hidden="true">${(HBACK[p.st] || (() => ''))(p.hr)}${hj}<path d="M50 92h20v16H50z" fill="${p.sk}"/>${body}${p.st === 'curly' ? HAIR.curly(p.hr) : ''}${hj ? `<path d="M22 60Q22 96 36 112Q60 122 84 112Q98 96 98 60L86 56Q86 92 60 97Q34 92 34 56z" fill="${p.hj}"/>` : ''}${face}${p.st !== 'curly' ? HAIR[p.st](p.hr) : `<path d="M32 44Q40 26 60 26Q80 26 88 44Q76 32 60 33Q44 32 32 44z" fill="${p.hr}"/>`}<g class="eyes"><ellipse cx="47" cy="55" rx="8" ry="${mood === 'wow' ? 10 : 9}" fill="#fff"/><ellipse cx="73" cy="55" rx="8" ry="${mood === 'wow' ? 10 : 9}" fill="#fff"/><circle cx="48" cy="56" r="4.500" fill="${INK}"/><circle cx="72" cy="56" r="4.500" fill="${INK}"/><circle cx="50" cy="54" r="1.500" fill="#fff"/><circle cx="74" cy="54" r="1.500" fill="#fff"/></g><path d="${brow}" stroke="${p.old ? '#DADAD4' : p.hr || '#2B1B14'}" stroke-width="4" fill="none" stroke-linecap="round"/>${nose}${p.fr ? '<g fill="#D08B5E"><circle cx="37" cy="68" r="1.500"/><circle cx="42" cy="71" r="1.500"/><circle cx="78" cy="71" r="1.500"/><circle cx="83" cy="68" r="1.500"/></g>' : ''}${mouth}${p.mus ? `<path d="M60 72q-10-3-18 6 10 2 18-1 8 3 18 1-8-9-18-6z" fill="${p.hr}"/>` : ''}${p.gl ? `<g fill="none" stroke="${INK}" stroke-width="2.500"><circle cx="47" cy="55" r="12"/><circle cx="73" cy="55" r="12"/><path d="M59 55h2M35 53l-6-2M85 53l6-2"/></g>` : ''}</svg>`;
}

/* فنّوك كاملا مع أداة تناسب نوع السؤال */
const BODY = '<path class="tail" d="M132 122q44 4 40-34-2-16-16-18 6 14-4 26-8 10-24 12z" fill="#E9A15B"/><path d="M160 70q14 2 14 18-10-2-14-18z" fill="#5A3A22"/><path d="M72 142q-6-44 28-46 34 2 28 46z" fill="#F2B673"/><path d="M84 142q-2-30 16-32 18 2 16 32z" fill="#FFF4E3"/><ellipse cx="82" cy="142" rx="13" ry="6" fill="#E9A15B"/><ellipse cx="118" cy="142" rx="13" ry="6" fill="#E9A15B"/>';
const PROPS = {
  listen: ['', '<path d="M66 58Q66 26 100 26Q134 26 134 58" stroke="#7A4FC0" stroke-width="7" fill="none"/><rect x="56" y="52" width="16" height="26" rx="8" fill="#7A4FC0"/><rect x="128" y="52" width="16" height="26" rx="8" fill="#7A4FC0"/><g class="nts" fill="#2F7DD1"><path d="M30 40v22a7 5 0 11-4-4V34l18-5v24a7 5 0 11-4-4V37z"/><path d="M168 24v18a6 4 0 11-3-3V20l3 0z"/></g>'],
  speak: ['', '<rect x="128" y="86" width="9" height="42" rx="4" fill="#35405A" transform="rotate(24 132 104)"/><circle cx="142" cy="80" r="13" fill="#8C98AB"/><path d="M133 76h18M133 83h18" stroke="#5F6B80" stroke-width="2"/><g class="nts" stroke="#C5303A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M162 64q8 12 0 26"/><path d="M174 56q14 20 0 42"/></g>'],
  write: ['', '<path d="M24 100h50l8 42H14z" fill="#fff" stroke="#BFD1E6" stroke-width="2"/><path d="M30 112h38M28 121h42M26 130h28" stroke="#9DB0C8" stroke-width="3"/><g class="pen"><path d="M62 128l6-14 36-34 9 9-36 34z" fill="#FFB703"/><path d="M62 128l6-14 9 9z" fill="#F7DDB5"/><path d="M104 80l6-6 9 9-6 6z" fill="#E0528F"/></g>'],
  read: ['', '<path d="M100 112Q78 96 46 102v38q32-6 54 8 22-14 54-8v-38q-32-6-54 10z" fill="#fff" stroke="#2F7DD1" stroke-width="5" stroke-linejoin="round"/><path d="M100 112v36" stroke="#2F7DD1" stroke-width="3"/><path d="M58 114q18-2 32 6M58 124q18-2 32 6M142 114q-18-2-32 6M142 124q-18-2-32 6" stroke="#9DB0C8" stroke-width="3" fill="none"/>'],
  match: ['', '<g class="pz"><path d="M20 88h16a8 8 0 1114 0h14v44H20z" fill="#2F7DD1"/></g><g class="pz2"><path d="M140 88h44v44h-44v-14a8 8 0 100-14z" fill="#E0528F"/></g>'],
  build: ['', '<g font-family="system-ui" font-weight="900" font-size="22" fill="#fff" text-anchor="middle"><rect x="10" y="108" width="34" height="34" rx="6" fill="#C5303A"/><text x="27" y="133">A</text><rect x="46" y="108" width="34" height="34" rx="6" fill="#2F7DD1"/><text x="63" y="133">B</text><rect class="drp" x="28" y="72" width="34" height="34" rx="6" fill="#3E9B5F"/><text class="drp" x="45" y="97">C</text></g>'],
  teach: ['<rect x="4" y="8" width="84" height="62" rx="6" fill="#2F6B4C" stroke="#8A5A34" stroke-width="6"/><text x="46" y="46" font-family="system-ui" font-weight="800" font-size="24" fill="#fff" text-anchor="middle">Aa</text>', '<path d="M78 104L50 60" stroke="#8A5A34" stroke-width="5" stroke-linecap="round"/>'],
  think: ['<circle cx="160" cy="26" r="24" fill="#fff" stroke="#BFD1E6" stroke-width="3"/><circle cx="142" cy="56" r="6" fill="#fff" stroke="#BFD1E6" stroke-width="2"/><g class="nts"><path d="M160 10q-12 0-12 12 0 8 6 11v5h12v-5q6-3 6-11 0-12-12-12z" fill="#FFB703"/><path d="M155 42h10" stroke="#8A5A34" stroke-width="4"/></g>', ''],
  exam: ['', '<path d="M100 6l46 18-46 18-46-18z" fill="#12263F"/><path d="M78 33v14q22 10 44 0V33l-22 9z" fill="#24406A"/><path d="M144 24v24" stroke="#FFB703" stroke-width="3"/><circle cx="144" cy="50" r="5" fill="#FFB703"/>'],
  spy: ['', '<path d="M128 118l24 24" stroke="#8A5A34" stroke-width="9" stroke-linecap="round"/><circle cx="114" cy="102" r="22" fill="#BFE3F2aa" stroke="#35405A" stroke-width="6"/><path d="M102 96q4-9 13-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  win: ['', '<path d="M144 74h36q0 34-14 38v12h12v8h-32v-8h12v-12q-14-4-14-38z" fill="#FFB703"/><path d="M144 80q-12 0-10 12 2 10 16 10M180 80q12 0 10 12-2 10-16 10" stroke="#D48F00" stroke-width="5" fill="none"/>']
};
function pose(kind, mood = 'happy', w = 150) {
  const [b, f] = PROPS[kind] || ['', ''];
  return `<svg class="pose ${mood}" width="${w}" height="${Math.round(w * .74)}" viewBox="0 0 200 148" aria-hidden="true"><ellipse cx="100" cy="144" rx="60" ry="4" fill="#0002"/>${b}${BODY}<g transform="translate(52 0) scale(.8)">${svgIn(fox(mood))}</g>${f}</svg>`;
}

/* مشاهد المواقف والقصص */
const R = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const TX = (x, y, t, f = '#fff', s = 14) => `<text x="${x}" y="${y}" font-family="system-ui" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle">${t}</text>`;
const room = (wall, floor) => R(0, 0, 360, 170, wall) + R(0, 132, 360, 38, floor), sky = (c, g) => R(0, 0, 360, 170, c) + R(0, 132, 360, 38, g);
const win1 = (x, y) => R(x, y, 60, 46, '#BFE6F5', 4, 'stroke="#fff" stroke-width="5"') + `<path d="M${x + 30} ${y}v46M${x} ${y + 23}h60" stroke="#fff" stroke-width="3"/>`;
const table = (x, w, y = 122) => R(x, y, w, 8, '#8A5A34', 3) + R(x + 10, y + 8, 6, 34, '#6E4526') + R(x + w - 16, y + 8, 6, 34, '#6E4526');
const SCENES = {
  door: () => room('#F3DDB8', '#C98B5E') + R(150, 30, 64, 104, '#1F7A8C', 6) + `<circle cx="204" cy="86" r="4" fill="#FFB703"/>` + TX(182, 22, '12', INK) + R(40, 104, 26, 30, '#B8471F', 4) + `<path d="M53 104q-20-24-4-44 6 20 4 44zM53 104q18-22 6-40-10 18-6 40z" fill="#3E9B5F"/>`,
  market: () => sky('#BFE6F5', '#E3C99A') + `<path d="M100 40h170l14 28H86z" fill="#C5303A"/><path d="M128 40h28l-4 28h-32zM184 40h28l8 28h-34zM240 40h30l14 28h-34z" fill="#fff"/>` + R(96, 68, 6, 74, '#8A5A34') + R(268, 68, 6, 74, '#8A5A34') + R(92, 108, 188, 34, '#A66A3C', 3) + [110, 126, 142, 118, 134].map((x, i) => `<circle cx="${x}" cy="${i < 3 ? 104 : 94}" r="8" fill="#E8862E"/>`).join('') + [180, 196, 212, 188, 204].map((x, i) => `<circle cx="${x}" cy="${i < 3 ? 104 : 94}" r="8" fill="#C5303A"/>`).join('') + [244, 258].map(x => `<circle cx="${x}" cy="102" r="10" fill="#3E9B5F"/>`).join(''),
  street: () => sky('#CDE7F7', '#7D8797') + [[10, 40, 60, '#D98E6A'], [76, 20, 54, '#8FA7C9'], [226, 34, 60, '#C9A9D8'], [292, 14, 60, '#E3C27A']].map(([x, y, w, c]) => R(x, y, w, 134 - y, c) + [0, 1, 2].map(i => R(x + 10, y + 14 + i * 26, 12, 14, '#fff', 2) + R(x + w - 22, y + 14 + i * 26, 12, 14, '#fff', 2)).join('')).join('') + R(176, 46, 6, 92, '#35405A') + `<path d="M150 50h52l12 11-12 11h-52z" fill="#2F7DD1"/>` + TX(178, 66, 'BANK', '#fff', 13) + [20, 90, 230, 300].map(x => R(x, 150, 40, 5, '#fff')).join(''),
  food: () => room('#5B3A53', '#3E2839') + win1(40, 22) + win1(260, 22) + `<path d="M180 0v26" stroke="#FFB703" stroke-width="3"/><path d="M160 44q20-36 40 0z" fill="#FFB703"/>` + table(110, 140) + `<ellipse cx="180" cy="119" rx="28" ry="6" fill="#fff"/><path d="M164 116q16-18 32 0z" fill="#E8862E"/>` + R(228, 100, 9, 22, '#7FC4D6', 3),
  clinic: () => room('#DDF1F4', '#A9CBD3') + R(150, 18, 60, 60, '#fff', 6) + `<path d="M172 30h16v12h12v14h-12v12h-16V56h-12V42h12z" fill="#C5303A"/>` + R(120, 112, 130, 12, '#7FC4D6', 5) + R(130, 124, 8, 24, '#5F6B80') + R(232, 124, 8, 24, '#5F6B80') + R(120, 100, 30, 14, '#fff', 5),
  office: () => room('#E7E9F0', '#9AA5B8') + win1(40, 24) + R(250, 30, 60, 44, '#fff', 3, 'stroke="#35405A" stroke-width="3"') + `<path d="M258 66l12-14 10 8 20-22" stroke="#3E9B5F" stroke-width="4" fill="none"/>` + table(110, 150) + R(160, 88, 48, 32, '#35405A', 4) + R(165, 93, 38, 22, '#7FC4D6', 2),
  airport: () => room('#CFE4F2', '#AEB9C6') + R(20, 16, 320, 70, '#8CC8E8', 4) + `<path d="M90 58l70-10 40-24h14l-20 26 60 4q14 4 0 10H100z" fill="#fff"/><path d="M200 24l14 0-10 14z" fill="#C5303A"/>` + R(90, 118, 190, 14, '#35405A', 7) + R(130, 92, 34, 28, '#C5303A', 5) + R(140, 86, 14, 8, 'none', 2, 'stroke="#12263F" stroke-width="3"') + R(200, 98, 28, 22, '#3E9B5F', 5),
  hotel: () => room('#24305A', '#4A3A63') + `<circle cx="80" cy="34" r="16" fill="#FFE9A8"/><circle cx="88" cy="30" r="14" fill="#24305A"/>` + R(120, 96, 140, 46, '#8A5A34', 5) + R(112, 90, 156, 9, '#B57A48', 4) + `<path d="M180 88q-12 0-12-10h24q0 10-12 10z" fill="#FFB703"/>` + [0, 1, 2, 3].map(i => R(150 + i * 18, 34, 12, 16, '#FFB703', 2)).join('') + TX(180, 26, 'HOTEL', '#FFE9A8', 15),
  pharmacy: () => room('#E3F4E8', '#A8CDB4') + `<path d="M170 12h20v14h14v18h-14v14h-20V44h-14V26h14z" fill="#3E9B5F"/>` + [0, 1].map(r => R(20, 60 + r * 36, 90, 5, '#8A5A34') + R(250, 60 + r * 36, 90, 5, '#8A5A34') + [0, 1, 2, 3].map(i => R(26 + i * 21, 40 + r * 36, 14, 20, ['#2F7DD1', '#E0528F', '#FFB703', '#7A4FC0'][i], 3) + R(256 + i * 21, 40 + r * 36, 14, 20, ['#C5303A', '#1F7A8C', '#E8862E', '#3E9B5F'][i], 3)).join('')).join('') + R(124, 106, 112, 36, '#fff', 4),
  bank: () => room('#EFE6D2', '#B9A67F') + `<path d="M110 40l70-30 70 30z" fill="#1F7A8C"/>` + TX(180, 34, 'BANK') + [122, 158, 194, 228].map(x => R(x, 44, 12, 60, '#fff')).join('') + R(110, 104, 140, 38, '#35405A', 4) + `<circle cx="150" cy="98" r="7" fill="#FFB703"/><circle cx="162" cy="98" r="7" fill="#FFB703"/>`,
  flat: () => room('#F6E3D3', '#B88B64') + win1(150, 20) + R(110, 98, 120, 34, '#C5303A', 10) + R(104, 90, 18, 44, '#A8242E', 8) + R(218, 90, 18, 44, '#A8242E', 8) + R(286, 60, 8, 80, '#8A5A34') + `<path d="M270 62h40l-8-26h-24z" fill="#FFB703"/><path d="M52 132q-6-20 8-22l4-8 6 7h8l5-7 3 9q4 6 0 21z" fill="#35405A"/>`,
  phone: () => R(0, 0, 360, 170, '#2F7DD1') + `<path d="M180 0L160 170M200 0L180 170" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>` + R(196, 0, 164, 170, '#7A4FC0') + `<path d="M192 0l-22 170h26z" fill="#fff"/>`,
  desert: () => R(0, 0, 360, 170, '#1E2A55') + `<circle cx="290" cy="36" r="18" fill="#FFE9A8"/>` + [[40, 20], [90, 44], [150, 16], [210, 40], [250, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('') + `<path d="M0 120q90-50 180 0t180-10v60H0z" fill="#C98B4E"/><path d="M0 144q100-30 200 4t160-10v32H0z" fill="#E3B27C"/>`,
  mountain: () => R(0, 0, 360, 170, '#AFC4D9') + `<path d="M0 140L80 40l50 60 60-80 80 90 40-40 50 70v30H0z" fill="#5F7694"/><path d="M80 40l-22 28 20-6 14 10 10-6zM190 20l-26 35 20-8 16 12 14-12z" fill="#fff"/>` + R(0, 136, 360, 34, '#fff') + R(240, 100, 56, 40, '#8A5A34') + `<path d="M232 104l36-28 36 28z" fill="#C5303A"/>` + R(260, 114, 16, 26, '#FFB703') + [30, 90, 140, 210, 320].map((x, i) => `<circle cx="${x}" cy="${20 + i * 18 % 70}" r="3" fill="#fff"/>`).join('')
};
/* المشهد وشخصيته لكل موقف وقصة */
const LOOK = {
  life: { 'جار جديد': ['door', 'tom'], 'في السوق': ['market', 'jeddi'], 'تائه في المدينة': ['street', 'emma'], 'في المطعم': ['food', 'waiter'], 'عند الطبيب': ['clinic', 'doctor'], 'مقابلة عمل': ['office', 'boss'], 'حقيبة ضائعة': ['airport', 'emma'], 'غرفة مزعجة': ['hotel', 'waiter'], 'في الصيدلية': ['pharmacy', 'khalti'], 'فتح حساب في البنك': ['bank', 'boss'], 'كراء شقة': ['flat', 'jeddi'], 'مكالمة مهمة': ['phone', 'emma'], 'أول يوم في العمل': ['office', 'emma'] },
  story: [['food', 'waiter', 'amine'], ['flat', 'khalti', 'lina'], ['desert', 'fox', 'fox'], ['street', 'jeddi', 'amine'], ['flat', 'lina', 'amine'], ['market', 'jeddi', 'lina'], ['hotel', 'lina', 'tom'], ['office', 'boss', 'amine'], ['mountain', 'khalti', 'amine'], ['clinic', 'doctor', 'amine']]
};
const inner = (id, mood) => id === 'fox' ? svgIn(fox(mood)) : svgIn(person(id, mood));
function scene(bg, left, right, mood = 'happy') {
  return `<svg class="scene" viewBox="0 0 360 170" role="img" aria-label="رسم للمشهد">${SCENES[bg]()}<g class="who1" transform="translate(4 46) scale(.95)">${inner(left, 'happy')}</g>${right === left ? '' : `<g transform="translate(356 46) scale(-.95 .95)">${inner(right, mood)}</g>`}</svg>`;
}
const face = (id, size = 40) => id === 'fox' ? fox('happy', size) : person(id, 'happy', size);

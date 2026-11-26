'use strict';
/* ===== Pembuat soal ===== */
// Setiap opsi: { key: teks jawaban, h, m (untuk opsi berbentuk jam) }

function timeFor(lvl) {
  const h = rnd(1, 12);
  let m;
  switch (lvl) {
    case 1: m = 0; break;
    case 2: m = pick([0, 30, 30]); break;
    case 3: m = pick([15, 45, 15, 45, 30, 0]); break;
    case 4: m = rnd(0, 11) * 5; break;
    case 5: m = rnd(0, 59); break;
    default: m = pick([rnd(0, 11) * 5, rnd(0, 11) * 5, rnd(0, 59)]);
  }
  return [h, m];
}

function readDistractors(h, m, lvl) {
  const c = [[h + 1, m], [h - 1, m]];
  if (m !== 0) { c.push([h, 0]); c.push([h + 1, 0]); }
  if (m !== 0 && m % 5 === 0) c.push([m / 5, (h * 5) % 60]);       // tertukar jarum
  if (m === 15 || m === 45) c.push([h, 60 - m]);
  if (m === 30) c.push([h, 15], [h, 45]);
  if (lvl >= 4) c.push(normT(h, m + 5), normT(h, m - 5));
  if (lvl >= 5) c.push(normT(h, m + 1), normT(h, m - 1), normT(h, m + 2));
  if (lvl === 1) c.push([h + 2, 0], [h + 3, 0]);
  return c.map((p) => [wh(p[0]), p[1]]);
}

function makeTimeOptions(h, m, lvl) {
  h = wh(h);
  const answer = keyRead(h, m);
  const seen = new Set([answer]);
  const opts = [{ key: answer, h: h, m: m }];
  const cands = shuffle(readDistractors(h, m, lvl));
  for (let i = 0; i < cands.length && opts.length < 3; i++) {
    const k = keyRead(cands[i][0], cands[i][1]);
    if (!seen.has(k)) { seen.add(k); opts.push({ key: k, h: cands[i][0], m: cands[i][1] }); }
  }
  let guard = 0;
  while (opts.length < 3 && guard++ < 100) {
    const a = rnd(1, 12), b = pick([0, 15, 30, 45]);
    const k = keyRead(a, b);
    if (!seen.has(k)) { seen.add(k); opts.push({ key: k, h: a, m: b }); }
  }
  return { options: shuffle(opts), answer: answer };
}

function makeTextOptions(answer, cands) {
  const seen = new Set([answer]);
  const opts = [{ key: answer }];
  shuffle(cands).forEach((k) => {
    if (opts.length < 3 && !seen.has(k)) { seen.add(k); opts.push({ key: k }); }
  });
  return { options: shuffle(opts), answer: answer };
}

function hintRead(h, m) {
  const hh = wh(h);
  if (m === 0) return 'Jarum panjang di angka 12, jadi jam tepat. Jarum pendek di angka ' + hh + '. Jadi jam ' + hh + '!';
  if (m === 15) return 'Jarum panjang di angka 3. Angka 3 artinya 15 menit. Jarum pendek baru lewat angka ' + hh + '.';
  if (m === 30) return 'Jarum panjang di angka 6. Angka 6 artinya 30 menit. Jarum pendek sudah lewat angka ' + hh + '.';
  if (m === 45) return 'Jarum panjang di angka 9. Angka 9 artinya 45 menit. Jarum pendek hampir sampai angka ' + (hh % 12 + 1) + '.';
  const n = Math.floor(m / 5) || 12;
  if (m % 5 === 0) return 'Jarum pendek sudah lewat angka ' + hh + '. Jarum panjang di angka ' + n + ', jadi ' + n + ' x 5 = ' + m + ' menit.';
  return 'Jarum panjang ada ' + (m % 5) + ' garis kecil setelah angka ' + n + ' (' + (Math.floor(m / 5) * 5) + ' menit). Hitung garis kecilnya!';
}

function qRead(lvl) {
  const t = timeFor(lvl);
  const o = makeTimeOptions(t[0], t[1], lvl);
  return { type: 'read', h: t[0], m: t[1], title: 'Jam berapa ini?', options: o.options, answer: o.answer, hint: hintRead(t[0], t[1]) };
}

function qPick(lvl) {
  const t = timeFor(lvl);
  const o = makeTimeOptions(t[0], t[1], lvl);
  const hint = t[1] === 0
    ? 'Jam tepat: jarum panjang di angka 12 dan jarum pendek di angka ' + t[0] + '.'
    : 'Jarum pendek dekat angka ' + t[0] + '. Jarum panjang di angka ' + (Math.floor(t[1] / 5) || 12) + (t[1] % 5 === 0 ? ' (' + t[1] + ' menit).' : ' lebih sedikit garis.');
  return { type: 'pick', h: t[0], m: t[1], title: 'Mana jam yang tepat?', target: keyRead(t[0], t[1]), options: o.options, answer: o.answer, hint: hint };
}

function qConv(dir) {
  const h24 = rnd(0, 23);
  const m = pick([0, 0, 30, 15, 45]);
  const h12 = h24 % 12 || 12;
  let shown, tag, answer, cands, hint;
  if (dir === 0) {
    shown = fmt12(h24, m); tag = 'Format 12 jam'; answer = fmt24(h24, m);
    cands = [fmt24((h24 + 12) % 24, m), fmt24(h12 % 24, m), fmt24((h24 + 1) % 24, m), fmt24((h24 + 23) % 24, m)];
    if (h24 === 0) hint = '12 AM itu tengah malam. Di format 24 jam jadi 00.';
    else if (h24 < 12) hint = 'AM berarti pagi. Angkanya sama, tinggal tambah angka 0 di depan kalau perlu.';
    else if (h24 === 12) hint = '12 PM itu tengah hari. Angkanya tetap 12.';
    else hint = 'PM berarti siang, sore, atau malam. Tambah 12 ya! ' + h12 + ' + 12 = ?';
  } else {
    shown = fmt24(h24, m); tag = 'Format 24 jam'; answer = fmt12(h24, m);
    cands = [fmt12((h24 + 12) % 24, m), fmt12((h24 + 1) % 24, m), fmt12((h24 + 23) % 24, m), fmt12((h24 + 11) % 24, m)];
    if (h24 === 0) hint = 'Jam 00 itu 12 tengah malam, jadi 12 AM.';
    else if (h24 < 12) hint = 'Sebelum jam 12 berarti pagi. Angkanya tetap dan pakai AM.';
    else if (h24 === 12) hint = 'Jam 12 itu tengah hari, jadi 12 PM.';
    else hint = 'Lebih dari 12? Kurangi 12 ya! ' + h24 + ' - 12 = ?';
  }
  const pos = ((h24 + m / 60) / 24) * 100;
  return {
    type: 'conv', title: shown + ' jadi jam berapa?', shown: shown, tag: tag, dir: dir,
    marker: h12 + ' ' + periodOf(h24), pos: Math.min(88, Math.max(12, pos)),
    options: makeTextOptions(answer, cands).options, answer: answer, hint: hint
  };
}

function durText(min) {
  const h = Math.floor(min / 60), m = min % 60;
  if (h && m) return h + ' jam ' + m + ' menit';
  if (h) return h + ' jam';
  return m + ' menit';
}

/* sign = 1: "lagi", sign = -1: "yang lalu". mode: h (jam penuh), q (seperempat), m (kelipatan 5 menit) */
function qShift(sign, mode) {
  const h = rnd(1, 12);
  const m = mode === 'm' ? rnd(0, 11) * 5 : pick([0, 15, 30, 45]);
  let dh = rnd(mode === 'h' ? 1 : 0, 3);
  let dm = mode === 'h' ? 0 : mode === 'm' ? pick([5, 10, 15, 20, 25, 30, 35, 40, 45]) : pick([0, 15, 30, 45]);
  if (dh === 0 && dm === 0) dm = 30;
  const tot = dh * 60 + dm;
  const r = normT(h, m + sign * tot);
  const answer = keyRead(r[0], r[1]);
  const cands = [
    normT(h, m + sign * (tot + 60)), normT(h, m + sign * Math.max(15, tot - 60)),
    normT(h, m + sign * (tot + 15)), normT(h, m + sign * Math.max(5, tot - 15)), normT(h, m - sign * tot)
  ].map((p) => keyRead(p[0], p[1]));
  const dur = durText(tot);
  return {
    type: 'add', h: h, m: m, start: keyRead(h, m), title: dur + (sign > 0 ? ' lagi' : ' yang lalu') + ' jam berapa?',
    options: makeTextOptions(answer, cands).options, answer: answer,
    hint: sign > 0 ? 'Tambah jamnya dulu, lalu menitnya. Kalau menit lebih dari 60, jam bertambah 1 lagi.'
      : 'Mundur dulu jamnya, lalu menitnya. Kalau menit kurang dari 0, mundur 1 jam lagi.'
  };
}

function qDur(mode) {
  const sh = rnd(6, 17);
  const sm = mode === 'h' ? 0 : mode === 'q' ? pick([0, 15, 30, 45]) : rnd(0, 11) * 5;
  let dh = rnd(1, 4);
  let dm = mode === 'h' ? 0 : mode === 'q' ? pick([0, 15, 30, 45]) : pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  if (mode === 'm' && Math.random() < 0.3) { dh = 0; dm = pick([15, 20, 25, 35, 40, 45]); }
  const total = dh * 60 + dm;
  const end = sh * 60 + sm + total;
  const answer = durText(total);
  const cands = [total + 30, Math.max(5, total - 30), total + 60, Math.max(5, total - 15), total + 15, Math.max(5, total - 60)].map(durText);
  return {
    type: 'dur', long: true, title: 'Berapa lama dari mulai sampai selesai?',
    card: fmt24(sh, sm) + ' – ' + fmt24(Math.floor(end / 60) % 24, end % 60),
    options: makeTextOptions(answer, cands).options, answer: answer,
    hint: 'Hitung dari jam mulai ke jam selesai. Hitung jamnya dulu, lalu menitnya.'
  };
}

function numQ(q, v, unit, hint) {
  const w = shuffle([v * 2, Math.round(v / 2), v + 10, v + 30, v * 10, v - 10, v + 60].filter((x) => x > 0 && x !== v));
  return [q, v + ' ' + unit, w.slice(0, 4).map((x) => x + ' ' + unit), hint];
}
const UNIT_KAL = [
  ['1 minggu = … hari', '7 hari', ['5 hari', '6 hari', '10 hari']],
  ['1 tahun = … bulan', '12 bulan', ['10 bulan', '11 bulan', '13 bulan']],
  ['1 tahun = … hari', '365 hari', ['300 hari', '360 hari', '400 hari']],
  ['1 bulan kira-kira … hari', '30 hari', ['20 hari', '40 hari', '50 hari']],
  ['1 hari = … jam', '24 jam', ['12 jam', '20 jam', '60 jam']],
  ['Setengah hari = … jam', '12 jam', ['6 jam', '10 jam', '24 jam']],
  ['2 minggu = … hari', '14 hari', ['12 hari', '7 hari', '16 hari']],
  ['3 minggu = … hari', '21 hari', ['18 hari', '20 hari', '30 hari']],
  ['2 hari = … jam', '48 jam', ['24 jam', '36 jam', '40 jam']],
  ['Hari setelah Sabtu adalah …', 'Minggu', ['Senin', 'Jumat', 'Rabu']],
  ['Bulan setelah Maret adalah …', 'April', ['Februari', 'Mei', 'Juni']],
  ['Bulan terakhir dalam setahun adalah …', 'Desember', ['November', 'Januari', 'Oktober']]
];
function unitItem(group) {
  const n = rnd(2, 5);
  const jam = [
    numQ(n + ' jam = … menit', n * 60, 'menit', '1 jam = 60 menit. Kalikan dengan 60.'),
    numQ('Setengah jam = … menit', 30, 'menit', 'Setengah dari 60 menit.'),
    numQ('Seperempat jam = … menit', 15, 'menit', '60 menit dibagi 4.'),
    [(n * 60) + ' menit = … jam', n + ' jam', [(n + 1) + ' jam', (n * 2) + ' jam', (n + 2) + ' jam'], '60 menit = 1 jam. Bagi dengan 60.'],
    ['90 menit = …', '1 jam 30 menit', ['1 jam 9 menit', '9 jam', '2 jam 30 menit'], '60 menit = 1 jam, sisanya 30 menit.'],
    ['150 menit = …', '2 jam 30 menit', ['1 jam 50 menit', '2 jam 15 menit', '3 jam 30 menit'], '120 menit = 2 jam, sisanya 30 menit.'],
    ['1 hari = … jam', '24 jam', ['12 jam', '20 jam', '60 jam'], 'Satu hari penuh ada 24 jam.']
  ];
  const detik = [
    numQ(n + ' menit = … detik', n * 60, 'detik', '1 menit = 60 detik. Kalikan dengan 60.'),
    numQ('1 menit = … detik', 60, 'detik', 'Satu putaran jarum detik = 60 detik.'),
    numQ('Setengah menit = … detik', 30, 'detik', 'Setengah dari 60 detik.'),
    [(n * 60) + ' detik = … menit', n + ' menit', [(n + 1) + ' menit', (n * 2) + ' menit', (n + 2) + ' menit'], '60 detik = 1 menit. Bagi dengan 60.'],
    numQ('1 jam = … menit', 60, 'menit', '1 jam = 60 menit.')
  ];
  if (group === 'jam') return pick(jam);
  if (group === 'detik') return pick(detik);
  if (group === 'kal') return pick(UNIT_KAL);
  return pick(jam.concat(detik, UNIT_KAL));
}
function qUnit(group) {
  const it = unitItem(group);
  return {
    type: 'unit', long: true, title: it[0], options: makeTextOptions(it[1], it[2]).options, answer: it[1],
    hint: it[3] || 'Ingat: 1 jam = 60 menit, 1 menit = 60 detik, 1 hari = 24 jam, 1 minggu = 7 hari.'
  };
}

const ACTS = [
  ['sarapan', '🍳', [6, 7]], ['berangkat sekolah', '🎒', [6, 7]], ['makan siang', '🍛', [12, 13]],
  ['tidur siang', '😴', [13, 14]], ['bermain di taman', '🛝', [16, 17]], ['mandi sore', '🛁', [17, 17]],
  ['makan malam', '🍽️', [18, 19]], ['tidur malam', '🌙', [20, 21]], ['bangun tidur', '⏰', [5, 6]],
  ['menggosok gigi sebelum tidur', '🪥', [20, 21]]
];
function qAct() {
  const a = pick(ACTS);
  const h24 = rnd(a[2][0], a[2][1]);
  const m = pick([0, 30]);
  const txt = (h, mm) => fmt24(h, mm) + ' ' + periodOf(h);
  const answer = txt(h24, m);
  const far = shuffle(ACTS.filter((b) => Math.abs(b[2][0] - a[2][0]) >= 3)).slice(0, 4)
    .map((b) => txt(rnd(b[2][0], b[2][1]), pick([0, 30])));
  return {
    type: 'act', long: true, emoji: a[1], title: 'Kapan waktu yang cocok untuk ' + a[0] + '?',
    options: makeTextOptions(answer, far).options, answer: answer,
    hint: 'Biasanya ' + a[0] + ' dilakukan pada waktu ' + periodOf(h24) + '.'
  };
}

const NUM_ID = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas'];
function sayTime(h, m) {
  const a = NUM_ID[wh(h)], b = NUM_ID[wh(h + 1)];
  if (m === 0) return 'jam ' + a + ' tepat';
  if (m === 15) return 'jam ' + a + ' lewat seperempat';
  if (m < 30) return 'jam ' + a + ' lewat ' + m + ' menit';
  if (m === 30) return 'setengah ' + b;
  if (m === 45) return 'jam ' + b + ' kurang seperempat';
  return 'jam ' + b + ' kurang ' + (60 - m) + ' menit';
}
function qWords(p) {
  const h = rnd(1, 12);
  const m = p >= 5 ? rnd(0, 59) : pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  const o = makeTimeOptions(h, m, p >= 5 ? 5 : 4);
  const options = o.options.map((x) => ({ key: sayTime(x.h, x.m) }));
  const hint = m === 0 ? 'Jarum panjang di angka 12, jadi jamnya tepat.'
    : m < 30 ? 'Jarum panjang belum melewati angka 6. Jam ' + NUM_ID[wh(h)] + ' sudah lewat, jadi "lewat".'
      : m === 30 ? '"Setengah ' + NUM_ID[wh(h + 1)] + '" artinya 30 menit sebelum jam ' + NUM_ID[wh(h + 1)] + ' (jam ' + NUM_ID[wh(h)] + ' lewat 30).'
        : 'Jarum panjang sudah lewat angka 6. Sebentar lagi jam ' + NUM_ID[wh(h + 1)] + ', jadi "kurang".';
  return { type: 'read', long: true, h: h, m: m, title: 'Bagaimana cara membaca jam ini?', options: options, answer: sayTime(wh(h), m), hint: hint };
}

/* ===== Soal pembeda 12 jam dan 24 jam ===== */
function qRead24() {
  const h = rnd(0, 23), m = pick([0, 15, 30, 45]);
  const answer = fmt24(h, m);
  const cands = [fmt24((h + 12) % 24, m), fmt24((h + 1) % 24, m), fmt24((h + 23) % 24, m), fmt24(h, (m + 30) % 60)];
  let hint;
  if (h === 0) hint = 'Penanda di AM dan jarum pendek di angka 12. Tengah malam ditulis 00.';
  else if (h < 12) hint = 'Penanda di AM, jadi jamnya sama dengan angka hitam di luar: ' + h + '.';
  else if (h === 12) hint = 'Penanda di PM dan jarum pendek di angka 12. Itu tengah hari, ditulis 12.';
  else hint = 'Penanda di PM, jadi pakai angka biru di dalam. Angka luar ' + (h - 12) + ' menjadi ' + h + ' (tambah 12).';
  return {
    type: 'read24', h: h, m: m, title: 'Jam berapa ini? (format 24 jam)', options: makeTextOptions(answer, cands).options,
    answer: answer, hint: hint
  };
}

function qSame() {
  const h = rnd(1, 11), m = pick([0, 30]);
  const a = fmt24(h, m), b = fmt24(h + 12, m);
  const answer = a + ' atau ' + b;
  const cands = ['hanya ' + a, 'hanya ' + b, a + ' atau ' + fmt24((h + 6) % 24, m), b + ' atau ' + fmt24((h + 13) % 24, m)];
  return {
    type: 'read', long: true, h: h, m: m, title: 'Jarum menunjuk seperti ini. Bisa jam berapa dalam 24 jam?',
    options: makeTextOptions(answer, cands).options, answer: answer,
    hint: 'Jam analog hanya sampai 12. Dalam sehari jarum pendek berputar 2 kali: pagi (AM) dan siang-malam (PM). Jadi ada dua jawaban.'
  };
}

function qFmt() {
  const h = rnd(13, 23), m = pick([0, 15, 30, 45]);
  if (Math.random() < 0.5) {
    return {
      type: 'fmt', long: true, emoji: '🕒', title: 'Mana penulisan jam format 24 jam?',
      options: makeTextOptions(fmt24(h, m), [fmt12(h, m), fmt12((h + 12) % 24, m), fmt12((h + 1) % 24, m)]).options, answer: fmt24(h, m),
      hint: 'Format 24 jam tidak memakai AM atau PM. Angkanya bisa sampai 23.'
    };
  }
  return {
    type: 'fmt', long: true, emoji: '🕒', title: 'Mana penulisan jam format 12 jam?',
    options: makeTextOptions(fmt12(h, m), [fmt24(h, m), fmt24((h + 1) % 24 || 13, m), fmt24(Math.min(23, h + 2), m)]).options, answer: fmt12(h, m),
    hint: 'Format 12 jam memakai AM (sebelum tengah hari) atau PM (setelah tengah hari).'
  };
}

const LEVEL_PLAN = {
  1: ['read:1', 'read:1', 'pick:1', 'read:1', 'pick:1'],
  2: ['read:2', 'read:2', 'pick:2', 'read:2', 'pick:2'],
  3: ['read:3', 'read:3', 'pick:3', 'read:3', 'pick:3'],
  4: ['read:4', 'read:4', 'pick:4', 'read:4', 'pick:4'],
  5: ['read:5', 'read:5', 'pick:5', 'read:5', 'pick:5'],
  6: ['conv:0', 'conv:1', 'fmt:0', 'r24:0', 'same:0'],
  7: ['read:7', 'conv:1', 'pick:7', 'add:q', 'r24:0'],
  8: ['act:0', 'act:0', 'read:2', 'act:0', 'pick:3'],
  9: ['dur:h', 'dur:h', 'dur:h', 'dur:h', 'add:h'],
  10: ['unit:jam', 'unit:jam', 'unit:jam', 'unit:jam', 'unit:jam'],
  11: ['words:4', 'words:4', 'words:4', 'read:4', 'words:4'],
  12: ['add:q', 'sub:q', 'add:m', 'sub:m', 'read:5'],
  13: ['dur:q', 'dur:q', 'dur:q', 'dur:q', 'dur:q'],
  14: ['unit:detik', 'unit:detik', 'unit:detik', 'unit:jam', 'dur:m'],
  15: ['dur:m', 'dur:m', 'add:m', 'sub:m', 'dur:m'],
  16: ['r24:0', 'conv:0', 'r24:0', 'conv:1', 'fmt:0'],
  17: ['unit:kal', 'unit:kal', 'unit:kal', 'unit:kal', 'unit:kal'],
  18: ['read:5', 'words:5', 'pick:5', 'read:5', 'words:5'],
  19: ['unit:mix', 'r24:0', 'dur:m', 'words:5', 'same:0'],
  20: ['pick:7', 'r24:0', 'dur:m', 'unit:mix', 'words:5', 'conv:1', 'same:0']
};

const BUILDERS = {
  read: (p) => qRead(Number(p)), pick: (p) => qPick(Number(p)), conv: (p) => qConv(Number(p)),
  add: (p) => qShift(1, p), sub: (p) => qShift(-1, p), dur: (p) => qDur(p), unit: (p) => qUnit(p),
  act: () => qAct(), words: (p) => qWords(Number(p)), r24: () => qRead24(), same: () => qSame(), fmt: () => qFmt()
};

function buildQuestions(lvl) {
  const used = new Set();
  return LEVEL_PLAN[lvl].map((token) => {
    const parts = token.split(':');
    let q = null;
    for (let tries = 0; tries < 40; tries++) {
      q = BUILDERS[parts[0]](parts[1]);
      const sig = q.type + '|' + q.title + '|' + q.answer;
      if (!used.has(sig)) { used.add(sig); break; }
    }
    return q;
  });
}

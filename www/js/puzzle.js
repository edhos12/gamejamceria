'use strict';
/* ===== Puzzle Jam: 20 level =====
   swap = tukar potongan, order = urutkan waktu, slide = geser potongan */
const PZ_STICKERS = [
  ['Jam Mungil', '🧩'], ['Jam Roda', '🎡'], ['Jam Balon', '🎈'], ['Jam Permen', '🍭'], ['Jam Cat', '🎨'],
  ['Jam Dadu', '🎲'], ['Jam Boneka', '🧸'], ['Jam Layangan', '🪁'], ['Jam Komidi', '🎠'], ['Jam Sepeda', '🚲'],
  ['Jam Skate', '🛹'], ['Jam Gitar', '🎸'], ['Jam Drum', '🥁'], ['Jam Terompet', '🎺'], ['Jam Yoyo', '🪀'],
  ['Jam Kristal', '🔮'], ['Jam Mata', '🧿'], ['Jam Berlian', '💎'], ['Jam Medali', '🥇'], ['Jam Piala', '🎖️']
];
const PZ_DEF = [
  ['swap', 2], ['swap', 2], ['swap', 2], ['swap', 3], ['swap', 3], ['swap', 3],
  ['order', 3, 'a'], ['order', 3, 'd'], ['order', 4, 'a'], ['order', 4, 'd'], ['order', 5, 'a'], ['order', 5, 'd'],
  ['slide', 6], ['slide', 10], ['slide', 14], ['slide', 18], ['slide', 24], ['slide', 32], ['slide', 42], ['slide', 55]
];
const PUZZLES = PZ_DEF.map((d, i) => ({ id: i + 1, kind: d[0], n: d[1], mode: d[2], sticker: PZ_STICKERS[i] }));
const PZ_KIND = { swap: ['🧩', 'Susun Jam'], order: ['🔢', 'Urutkan Waktu'], slide: ['🔀', 'Geser Jam'] };
let PZ = null;

function puzzleUnlocked(id) {
  return id === 1 || !!(state.puzzle[id - 1] && state.puzzle[id - 1].stars >= 1);
}

function renderPuzzles() {
  let cells = '';
  PUZZLES.forEach((p) => {
    const open = puzzleUnlocked(p.id), n = state.puzzle[p.id] ? state.puzzle[p.id].stars : 0;
    cells += '<button class="pcell' + (n ? ' done' : '') + (open ? '' : ' locked') + '" data-act="puzzle" data-id="' + p.id + '" aria-label="Puzzle ' + p.id + (open ? '' : ' (terkunci)') + '">' +
      '<span class="pn">' + (open ? p.id : '🔒') + '</span><span class="pk">' + PZ_KIND[p.kind][0] + '</span>' +
      '<span class="sstars">' + [0, 1, 2].map((i) => (i < n ? '★' : '☆')).join('') + '</span></button>';
  });
  el('s-puzzles').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-hub" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Puzzle Jam</h2>' + starsBadge() + '</div>' +
    '<div class="coll-count">' + countDone(state.puzzle) + ' dari ' + PUZZLES.length + ' puzzle selesai</div>' +
    '<div class="pgrid">' + cells + '</div>' +
    '<div class="legend card"><div>🧩 <b>Susun Jam</b>: tukar potongan sampai jam utuh</div><div>🔢 <b>Urutkan Waktu</b>: ketuk dari yang paling awal</div><div>🔀 <b>Geser Jam</b>: geser potongan ke tempat kosong</div></div>';
}

function startPuzzle(id) {
  if (!puzzleUnlocked(id)) { toast('Selesaikan puzzle sebelumnya dulu ya!'); sfx.bad(); return; }
  const p = PUZZLES[id - 1];
  PZ = { p: p, moves: 0, sel: -1, locked: false, h: rnd(1, 12), m: pick([0, 15, 30, 45]) };
  show('puzzle');
  if (p.kind === 'swap') initSwap(); else if (p.kind === 'slide') initSlide(); else initOrder();
  renderPuzzle();
}

function cycleCount(perm) {
  const seen = new Array(perm.length).fill(false);
  let c = 0;
  perm.forEach((_, i) => { if (!seen[i]) { c++; let j = i; while (!seen[j]) { seen[j] = true; j = perm[j]; } } });
  return c;
}
function initSwap() {
  const n = PZ.p.n, size = n * n;
  let perm;
  do { perm = shuffle(Array.from({ length: size }, (_, i) => i)); } while (perm.filter((v, i) => v !== i).length < Math.ceil(size / 2));
  PZ.perm = perm;
  PZ.best = size - cycleCount(perm);
}
function initSlide() {
  const size = 9, k = PZ.p.n;
  let perm, blank, prev;
  do {
    perm = Array.from({ length: size }, (_, i) => i);
    blank = 8; prev = -1;
    for (let s = 0; s < k; s++) {
      const r = Math.floor(blank / 3), c = blank % 3, nb = [];
      if (r > 0) nb.push(blank - 3);
      if (r < 2) nb.push(blank + 3);
      if (c > 0) nb.push(blank - 1);
      if (c < 2) nb.push(blank + 1);
      const opts = nb.filter((x) => x !== prev);
      const t = pick(opts);
      perm[blank] = perm[t]; perm[t] = 8; prev = blank; blank = t;
    }
  } while (perm.every((v, i) => v === i));
  PZ.perm = perm;
  PZ.k = k;
}
function initOrder() {
  const c = PZ.p.n, analog = PZ.p.mode === 'a';
  let list;
  for (let tries = 0; tries < 200; tries++) {
    const used = new Set();
    list = [];
    while (list.length < c) {
      const h = analog ? rnd(1, 11) : rnd(0, 23), m = rnd(0, 11) * 5, k = h * 60 + m;
      if (!used.has(k)) { used.add(k); list.push({ h: h, m: m, t: k }); }
    }
    const s = list.map((x) => x.t).sort((a, b) => a - b);
    if (s.every((v, i) => i === 0 || v - s[i - 1] >= 25)) break;
  }
  PZ.cards = list;
  PZ.sorted = list.slice().sort((a, b) => a.t - b.t).map((x) => x.t);
  PZ.next = 0; PZ.mistakes = 0; PZ.done = [];
}

function renderPuzzle() {
  const p = PZ.p, kind = PZ_KIND[p.kind];
  const head = '<div class="qhead"><button class="icon-btn" data-act="pz-quit" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2 class="gh">' + kind[0] + ' Puzzle ' + p.id + '</h2><div class="pill"><b id="pzcount">' + (p.kind === 'order' ? PZ.mistakes : PZ.moves) + '</b></div></div>';
  let body = '';
  if (p.kind === 'order') {
    const cols = p.n <= 3 ? p.n : p.n === 4 ? 2 : 3;
    body = '<div class="qsub">' + (p.mode === 'a' ? 'Semua jam ini terjadi di pagi hari.' : 'Waktu dalam format 24 jam.') + '</div>' +
      '<h1 class="qtitle">Ketuk dari yang paling AWAL!</h1><div class="ogrid" style="grid-template-columns:repeat(' + cols + ',1fr)">';
    PZ.cards.forEach((c, i) => {
      body += '<button class="ocard" data-act="pz-order" data-i="' + i + '">' + (p.mode === 'a' ? clockSVG(c.h, c.m) : '<span class="odig">' + fmt24(c.h, c.m) + '</span>') + '<span class="obadge"></span></button>';
    });
    body += '</div><div class="gmsg" id="gmsg">Mulai dari waktu yang paling awal.</div>';
  } else {
    const n = p.kind === 'slide' ? 3 : p.n;
    const target = p.kind === 'swap'
      ? '<div class="pz-target card"><div class="clock-card small" style="margin:0">' + clockSVG(PZ.h, PZ.m) + '</div><div><div class="qsub" style="margin:0">Hasil akhir</div><div class="digital-big sm" style="margin:6px 0 0">' + keyRead(PZ.h, PZ.m) + '</div></div></div>'
      : '<div class="qsub">Geser potongan ke tempat kosong sampai jam ' + keyRead(PZ.h, PZ.m) + ' utuh</div>';
    body = '<h1 class="qtitle" style="margin-top:12px">' + (p.kind === 'swap' ? 'Tukar dua potongan!' : 'Geser potongannya!') + '</h1>' + target +
      '<div class="pboard n' + n + '" id="pboard"></div><div class="gmsg" id="gmsg"></div>';
  }
  el('s-puzzle').innerHTML = head + body;
  if (p.kind !== 'order') drawBoard();
  speak(p.kind === 'swap' ? 'Tukar dua potongan sampai jam utuh' : p.kind === 'slide' ? 'Geser potongan ke tempat kosong' : 'Ketuk dari waktu yang paling awal');
}

function drawBoard() {
  const p = PZ.p, n = p.kind === 'slide' ? 3 : p.n;
  let out = '';
  PZ.perm.forEach((t, pos) => {
    if (p.kind === 'slide' && t === 8) { out += '<div class="ptile empty"></div>'; return; }
    const ok = t === pos;
    out += '<button class="ptile' + (PZ.sel === pos ? ' sel' : '') + (ok ? ' ok' : '') + '" data-act="pz-tile" data-i="' + pos + '" aria-label="Potongan ' + (pos + 1) + '">' +
      clockTile(PZ.h, PZ.m, Math.floor(t / n), t % n, n) + '</button>';
  });
  el('pboard').innerHTML = out;
  const cnt = el('pzcount');
  if (cnt) cnt.textContent = PZ.moves;
}

function puzzleTile(pos) {
  if (!PZ || PZ.locked) return;
  const p = PZ.p;
  if (p.kind === 'swap') {
    if (PZ.sel < 0) { PZ.sel = pos; sfx.pop(); drawBoard(); return; }
    if (PZ.sel === pos) { PZ.sel = -1; drawBoard(); return; }
    const a = PZ.sel;
    const t = PZ.perm[a]; PZ.perm[a] = PZ.perm[pos]; PZ.perm[pos] = t;
    PZ.sel = -1; PZ.moves++;
    sfx.swap();
  } else {
    const b = PZ.perm.indexOf(8);
    const dr = Math.abs(Math.floor(b / 3) - Math.floor(pos / 3)), dc = Math.abs((b % 3) - (pos % 3));
    if (dr + dc !== 1) { sfx.bad(); const g = el('gmsg'); if (g) g.textContent = 'Geser yang dekat dengan tempat kosong ya!'; return; }
    PZ.perm[b] = PZ.perm[pos]; PZ.perm[pos] = 8;
    PZ.moves++;
    sfx.slide();
  }
  drawBoard();
  if (PZ.perm.every((v, i) => v === i)) {
    PZ.locked = true;
    const g = el('gmsg'); if (g) g.textContent = 'Jamnya sudah utuh!';
    sfx.ok();
    later(finishPuzzle, 1000);
  }
}

function puzzleOrder(i) {
  if (!PZ || PZ.locked || PZ.done.indexOf(i) >= 0) return;
  const btn = document.querySelector('#s-puzzle .ocard[data-i="' + i + '"]');
  if (PZ.cards[i].t === PZ.sorted[PZ.next]) {
    PZ.next++; PZ.done.push(i);
    btn.classList.add('ok');
    btn.querySelector('.obadge').textContent = PZ.next;
    sfx.ok();
    if (PZ.next === PZ.cards.length) { PZ.locked = true; later(finishPuzzle, 900); }
  } else {
    PZ.mistakes++;
    el('pzcount').textContent = PZ.mistakes;
    btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
    el('gmsg').textContent = 'Belum tepat. Cari waktu yang lebih awal!';
    sfx.bad();
  }
}

function finishPuzzle() {
  const p = PZ.p, id = p.id;
  let stars, big, label;
  if (p.kind === 'swap') { stars = PZ.moves <= PZ.best + 1 ? 3 : PZ.moves <= PZ.best * 2 + 1 ? 2 : 1; big = PZ.moves; label = 'Langkah'; }
  else if (p.kind === 'slide') { stars = PZ.moves <= Math.ceil(PZ.k * 1.4) + 4 ? 3 : PZ.moves <= PZ.k * 2 + 10 ? 2 : 1; big = PZ.moves; label = 'Langkah'; }
  else { stars = PZ.mistakes === 0 ? 3 : PZ.mistakes <= (p.n >= 5 ? 2 : 1) ? 2 : 1; big = PZ.mistakes; label = 'Salah ketuk'; }
  const reward = 10 + stars * 5;
  addStars(reward);
  const prev = state.puzzle[id];
  if (!prev || prev.stars < stars) state.puzzle[id] = { stars: stars };
  const isNew = giveSticker('P' + id);
  save();
  bump('lvl', 1);
  showResult({
    title: ['', 'Bagus!', 'Pintar!', 'Hebat!'][stars], subtitle: 'Puzzle ' + id + ' · ' + PZ_KIND[p.kind][1],
    stars: stars, leftLabel: label, leftBig: String(big), reward: reward,
    rightHTML: stickerCard('P' + id, isNew),
    nextLabel: id < PUZZLES.length ? 'Puzzle Berikutnya' : 'Ke Daftar',
    next: () => { if (id < PUZZLES.length) startPuzzle(id + 1); else { show('puzzles'); renderPuzzles(); } },
    retryLabel: 'Ulangi', retryIcon: 'refresh', retry: () => startPuzzle(id)
  });
}

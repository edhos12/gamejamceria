'use strict';
/* ===== Taman Bermain ===== */
let G = null;

function gameHeader(title, rightHTML) {
  return '<div class="qhead"><button class="icon-btn" data-act="go-play" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2 style="margin:0;flex:1;text-align:center;font-family:var(--hf);font-size:26px">' + title + '</h2>' + rightHTML + '</div>';
}
function startGame(kind) {
  if (kind === 'atur') startAtur();
  else if (kind === 'kilat') startKilat();
  else if (kind === 'memori') startMemori();
}
function gameFinish(o) {
  bump('game', 1);
  addStars(o.reward);
  save();
  const kind = G.kind;
  showResult({
    title: o.title, subtitle: o.subtitle, stars: o.stars,
    leftLabel: o.leftLabel, leftBig: o.leftBig, reward: o.reward, rightHTML: o.rightHTML,
    nextLabel: 'Main lagi', next: () => startGame(kind),
    retryLabel: 'Taman', retryIcon: 'gamepad', retry: () => { show('play'); renderPlay(); }
  });
}

/* ---------- Atur Jam ---------- */
function startAtur() {
  G = { kind: 'atur', round: 0, total: 5, ok: 0 };
  show('game');
  nextAtur();
}
function nextAtur() {
  G.round++;
  G.target = { h: rnd(1, 12), m: rnd(0, 11) * 5 };
  do { G.h = rnd(1, 12); G.m = pick([0, 15, 30, 45]); } while (G.h === G.target.h && G.m === G.target.m);
  G.missed = false; G.locked = false;
  renderAtur();
}
function renderAtur() {
  const t = G.target;
  el('s-game').innerHTML =
    gameHeader('Atur Jam', '<div class="pill"><b>' + G.round + '/' + G.total + '</b></div>') +
    '<div class="qsub">Putar jarum supaya jamnya jadi</div>' +
    '<div class="digital-big" style="margin-top:6px">' + keyRead(t.h, t.m) + '</div>' +
    '<div class="clock-card" id="setClock">' + clockSVG(G.h, G.m) + '</div>' +
    '<div class="ctrl-grid">' +
    '<button class="btn" data-act="atur-adj" data-k="h-">Jam −</button><button class="btn" data-act="atur-adj" data-k="h+">Jam +</button>' +
    '<button class="btn" data-act="atur-adj" data-k="m-">Menit −</button><button class="btn" data-act="atur-adj" data-k="m+">Menit +</button></div>' +
    '<div class="gmsg" id="gmsg">Jarum pendek = jam, jarum panjang = menit</div>' +
    '<button class="btn btn-big btn-green" data-act="atur-check">' + icon('check') + ' Cek!</button>';
}
function adjustAtur(k) {
  if (!G || G.kind !== 'atur' || G.locked) return;
  if (k === 'h+') G.h = wh(G.h + 1);
  else if (k === 'h-') G.h = wh(G.h - 1);
  else if (k === 'm+') G.m = (G.m + 5) % 60;
  else if (k === 'm-') G.m = (G.m + 55) % 60;
  el('setClock').innerHTML = clockSVG(G.h, G.m);
  sfx.tap();
}
function checkAtur() {
  if (!G || G.kind !== 'atur' || G.locked) return;
  const t = G.target;
  const msg = el('gmsg');
  if (G.h === t.h && G.m === t.m) {
    G.locked = true;
    if (!G.missed) G.ok++;
    msg.textContent = pick(OK_MSG);
    sfx.ok();
    later(() => {
      if (G.round >= G.total) {
        const stars = G.ok >= 5 ? 3 : G.ok >= 3 ? 2 : 1;
        gameFinish({
          title: 'Selesai!', subtitle: 'Atur Jam', stars: stars, leftLabel: 'Langsung benar', leftBig: G.ok + ' / ' + G.total,
          reward: 5 + G.ok * 3, rightHTML: '<div class="clabel">Ronde</div><div class="cbig">' + G.total + '</div><div class="csub">selesai</div>'
        });
      } else nextAtur();
    }, 1000);
  } else {
    G.missed = true;
    msg.textContent = G.h !== t.h ? 'Jarum pendek belum tepat. Coba lagi!' : 'Jam sudah benar! Cek jarum panjang.';
    sfx.bad();
    const c = el('setClock');
    c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
  }
}

/* ---------- Kilat Jam ---------- */
function startKilat() {
  G = { kind: 'kilat', score: 0, total: 45, left: 45, locked: false };
  show('game');
  el('s-game').innerHTML =
    gameHeader('Kilat Jam', '<div class="pill">' + icon('star') + '<b id="kscore">0</b></div>') +
    '<div class="kbar"><i id="kfill"></i></div>' +
    '<div class="kinfo"><span id="ktime">45 detik</span><span>Rekor: ' + state.bestKilat + '</span></div>' +
    '<div id="kq"></div>';
  nextKilat();
  intervals.push(setInterval(tickKilat, 200));
}
function nextKilat() {
  const lvl = G.score < 3 ? 2 : G.score < 7 ? 3 : 4;
  G.q = qRead(lvl);
  G.locked = false;
  const q = G.q;
  let opts = '';
  q.options.forEach((o, i) => {
    opts += '<button class="opt" data-act="kans" data-i="' + i + '"><span class="letter">' + LETTERS[i] + '</span><span class="otext">' + o.key + '</span></button>';
  });
  el('kq').innerHTML = '<h1 class="qtitle" style="margin-top:14px">Jam berapa ini?</h1><div class="clock-card">' + clockSVG(q.h, q.m) + '</div><div class="opts" id="kopts">' + opts + '</div>';
}
function answerKilat(i) {
  if (!G || G.kind !== 'kilat' || G.locked || G.left <= 0) return;
  const btn = document.querySelector('#kopts [data-i="' + i + '"]');
  if (!btn || btn.classList.contains('bad')) return;
  if (G.q.options[i].key === G.q.answer) {
    G.locked = true;
    G.score++;
    btn.classList.add('ok');
    el('kscore').textContent = G.score;
    sfx.ok();
    later(nextKilat, 350);
  } else {
    btn.classList.add('bad');
    sfx.bad();
  }
}
function tickKilat() {
  if (!G || G.kind !== 'kilat') return;
  G.left = Math.max(0, G.left - 0.2);
  const f = el('kfill'), t = el('ktime');
  if (f) { f.style.width = (G.left / G.total * 100).toFixed(1) + '%'; f.classList.toggle('low', G.left < 10); }
  if (t) t.textContent = Math.ceil(G.left) + ' detik';
  if (G.left < 10 && G.left > 0 && Math.abs(G.left - Math.round(G.left)) < 0.1) sfx.tick();
  if (G.left <= 0) endKilat();
}
function endKilat() {
  clearTimers();
  const s = G.score;
  const stars = s >= 8 ? 3 : s >= 5 ? 2 : s >= 2 ? 1 : 0;
  const newBest = s > state.bestKilat;
  if (newBest) state.bestKilat = s;
  gameFinish({
    title: s >= 5 ? 'Cepat!' : 'Waktu habis!', subtitle: 'Kilat Jam', stars: stars,
    leftLabel: 'Jawaban benar', leftBig: String(s), reward: s * 2,
    rightHTML: '<div class="clabel">' + (newBest && s > 0 ? 'Rekor baru!' : 'Rekor') + '</div><div class="cbig">' + state.bestKilat + '</div>'
  });
}

/* ---------- Pasangan Jam (memori) ---------- */
function startMemori() {
  const seen = new Set();
  const pairs = [];
  while (pairs.length < 6) {
    const h = rnd(1, 12), m = pick([0, 30]);
    const k = keyRead(h, m);
    if (!seen.has(k)) { seen.add(k); pairs.push({ h: h, m: m, k: k }); }
  }
  const cards = [];
  pairs.forEach((p, i) => {
    cards.push({ k: p.k, h: p.h, m: p.m, kind: 'clock', id: i * 2 });
    cards.push({ k: p.k, h: p.h, m: p.m, kind: 'text', id: i * 2 + 1 });
  });
  G = { kind: 'memori', cards: shuffle(cards), open: [], matched: new Set(), moves: 0, lock: false };
  show('game');
  el('s-game').innerHTML =
    gameHeader('Pasangan Jam', '<div class="pill"><b id="mmoves">0</b></div>') +
    '<div class="qsub">Cocokkan jam analog dengan jam digital</div><div class="mgrid" id="mgrid"></div>';
  drawMemori();
}
function drawMemori() {
  let out = '';
  G.cards.forEach((c, i) => {
    const isOpen = G.open.indexOf(i) >= 0, isMatch = G.matched.has(i);
    let inner, cls = 'mcard';
    if (isOpen || isMatch) {
      cls += isMatch ? ' match' : ' open';
      inner = c.kind === 'clock' ? clockSVG(c.h, c.m) : c.k;
    } else inner = '<span class="q">?</span>';
    out += '<button class="' + cls + '" data-act="mem" data-i="' + i + '" aria-label="Kartu ' + (i + 1) + '">' + inner + '</button>';
  });
  el('mgrid').innerHTML = out;
}
function flipMemori(i) {
  if (!G || G.kind !== 'memori' || G.lock || G.matched.has(i) || G.open.indexOf(i) >= 0) return;
  G.open.push(i);
  sfx.flip();
  drawMemori();
  if (G.open.length < 2) return;
  G.moves++;
  el('mmoves').textContent = G.moves;
  const a = G.cards[G.open[0]], b = G.cards[G.open[1]];
  if (a.k === b.k) {
    G.matched.add(G.open[0]); G.matched.add(G.open[1]);
    G.open = [];
    sfx.ok();
    later(drawMemori, 250);
    if (G.matched.size === G.cards.length) later(finishMemori, 900);
  } else {
    G.lock = true;
    later(() => { G.open = []; G.lock = false; drawMemori(); }, 900);
  }
}
function finishMemori() {
  const stars = G.moves <= 9 ? 3 : G.moves <= 13 ? 2 : 1;
  if (stars === 3) { state.flags = state.flags || {}; state.flags.memori3 = true; }
  gameFinish({
    title: 'Pintar!', subtitle: 'Semua pasangan ketemu', stars: stars,
    leftLabel: 'Langkah', leftBig: String(G.moves), reward: 8 + stars * 4,
    rightHTML: '<div class="clabel">Pasangan</div><div class="cbig">6</div><div class="csub">ketemu semua</div>'
  });
}

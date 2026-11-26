'use strict';
/* ===== Mesin kuis (dipakai Pulau Jam dan Cerita) ===== */
let Q = null;
const LETTERS = ['A', 'B', 'C'];
const OK_MSG = ['Benar sekali!', 'Hebat!', 'Pintar!', 'Kamu keren!', 'Yeay, tepat!', 'Mantap!'];
const BAD_MSG = ['Hampir! Coba lagi ya.', 'Ups, lihat lagi pelan-pelan.', 'Tenang, kamu pasti bisa!'];

/* o: { mode, id, name, qs, back, finish(r) } */
function startQuiz(o) {
  Q = Object.assign({ idx: 0, res: [], missed: false, locked: false, hintStage: 0, say: null }, o);
  show('quiz');
  renderQuestion();
}

function startLevel(id) {
  if (!levelUnlocked(id)) { toast('Selesaikan level sebelumnya dulu ya!'); sfx.bad(); return; }
  startQuiz({ mode: 'level', id: id, name: LEVELS[id - 1].name, qs: buildQuestions(id), back: goMap, finish: finishLevel });
}

function questionBody(q) {
  const b = questionBody0(q);
  return (q.type === 'conv' || q.type === 'read24' || q.type === 'fmt')
    ? b + '<button class="btn mini tblbtn" data-act="table">Lihat tabel 12 jam dan 24 jam</button>' : b;
}
function questionBody0(q) {
  if (q.type === 'read') return '<div class="clock-card"><span class="ftag">Format 12 jam</span>' + clockSVG(q.h, q.m) + '</div>';
  if (q.type === 'read24') return '<div class="clock-card"><span class="ftag f24">Format 24 jam</span>' + clock24HTML(q.h, q.m) + '</div>';
  if (q.type === 'pick') return '<div class="digital-big">' + q.target + '</div>';
  if (q.type === 'add') return '<div class="clock-card small">' + clockSVG(q.h, q.m) + '</div><div class="digital-big sm">Sekarang ' + q.start + '</div>';
  if (q.type === 'conv') {
    const label = q.dir === 0 ? 'format 24 jam' : 'format 12 jam';
    return '<div class="train"><span class="tag">' + q.tag + '</span><div class="train-body"><div class="train-screen">' + q.shown + '</div></div>' +
      '<div class="wheels"><i></i><i></i></div><div class="track"></div></div>' +
      '<div class="card tl"><div class="tl-head"><b>Garis waktu sehari</b><span>' + label + '</span></div>' +
      '<div class="tl-wrap"><div class="tl-marker" style="left:' + q.pos.toFixed(1) + '%">' + q.marker + '</div>' +
      '<div class="tl-bar"><span class="n">' + icon('moon') + '</span><span class="m">' + icon('sun') + '</span><span class="a">' + icon('sun') + '</span><span class="n">' + icon('moon') + '</span></div></div>' +
      '<div class="tl-ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>' +
      '<div class="tl-names"><span>malam</span><span>pagi</span><span>siang-sore</span><span>malam</span></div></div>';
  }
  let b = '';
  if (q.emoji) b += '<div class="emoji-card">' + q.emoji + '</div>';
  if (q.card) b += '<div class="digital-big sm">' + q.card + '</div>';
  return b;
}

function renderQuestion() {
  const q = Q.qs[Q.idx];
  Q.missed = false; Q.locked = false; Q.hintStage = 0; Q.say = null;
  const segs = Q.qs.map((_, i) => {
    let c = 'seg';
    if (i < Q.idx) c += Q.res[i] ? ' ok' : ' miss'; else if (i === Q.idx) c += ' cur';
    return '<span class="' + c + '"></span>';
  }).join('');
  const sub = q.sub || (q.type === 'conv' ? Q.name + ' · Kereta Waktu' : Q.name + ' · Soal ' + (Q.idx + 1) + ' dari ' + Q.qs.length);
  let optsHTML = '';
  q.options.forEach((o, i) => {
    if (q.type === 'pick') {
      optsHTML += '<button class="opt-clock" data-act="ans" data-i="' + i + '" aria-label="Pilihan ' + LETTERS[i] + '"><span class="letter">' + LETTERS[i] + '</span>' + clockSVG(o.h, o.m) + '</button>';
    } else {
      optsHTML += '<button class="opt" data-act="ans" data-i="' + i + '"><span class="letter">' + LETTERS[i] + '</span><span class="otext">' + o.key + '</span>' +
        (q.type === 'conv' ? '<span class="dots"><i></i><i></i></span>' : '') + '</button>';
    }
  });
  const cls = q.type === 'pick' ? 'clocks' : q.type === 'conv' ? 'cols' : q.long ? 'txt' : '';
  el('s-quiz').innerHTML =
    '<div class="qhead"><button class="icon-btn" data-act="quit" aria-label="Kembali">' + icon('back') + '</button>' +
    '<div class="segs">' + segs + '</div>' +
    '<div class="pill">' + icon('star') + '<b>' + Q.res.filter(Boolean).length + '</b></div></div>' +
    '<div class="qsub">' + sub + '</div><h1 class="qtitle">' + q.title + '</h1>' + questionBody(q) +
    '<div class="opts ' + cls + '" id="opts">' + optsHTML + '</div><div class="qbottom" id="qbottom"></div>';
  renderBottom();
  el('s-quiz').scrollTop = 0;
  speak(q.title);
}

function renderBottom() {
  const box = el('qbottom');
  if (!box || !Q) return;
  const q = Q.qs[Q.idx];
  let right;
  if (Q.say) {
    right = '<div class="bubble left ' + (Q.say.cls || '') + '">' + Q.say.text +
      (Q.hintStage === 0 && !Q.locked ? '<br><button class="btn mini" data-act="hint">Bantu aku!</button>' : '') + '</div>';
  } else if (Q.hintStage === 0) {
    right = '<button class="btn btn-yellow" data-act="hint">' + icon('bulb') + ' Bantu aku!</button>';
  } else {
    right = '<div class="bubble left">' + q.hint +
      (Q.hintStage === 1 && !Q.locked ? '<br><button class="btn mini" data-act="elim">Hilangkan 1 jawaban salah</button>' : '') + '</div>';
  }
  box.innerHTML = '<div class="peek">' + catSVG(Q.say && Q.say.mood ? Q.say.mood : 'normal') + '</div>' + right;
}

function answerQuestion(i) {
  if (!Q || Q.locked) return;
  const q = Q.qs[Q.idx];
  const btn = document.querySelector('#opts [data-i="' + i + '"]');
  if (!btn || btn.classList.contains('bad') || btn.classList.contains('gone')) return;
  if (q.options[i].key === q.answer) {
    Q.locked = true;
    btn.classList.add('ok');
    el('opts').classList.add('done');
    Q.res[Q.idx] = !Q.missed;
    if (!Q.missed) {
      bump('ans', 1);
      const sb = document.querySelector('.qhead .pill b');
      if (sb) sb.textContent = Q.res.filter(Boolean).length;
    }
    Q.say = { text: pick(OK_MSG), cls: 'good', mood: 'happy' };
    sfx.ok();
    renderBottom();
    speak(Q.say.text);
    later(nextQuestion, 1300);
  } else {
    Q.missed = true;
    btn.classList.add('bad');
    sfx.bad();
    Q.say = { text: pick(BAD_MSG), cls: 'oops', mood: 'sad' };
    renderBottom();
    speak(Q.say.text);
  }
}

function giveHint() {
  if (!Q || Q.locked) return;
  Q.hintStage = 1; Q.say = null;
  sfx.tap();
  renderBottom();
  speak(Q.qs[Q.idx].hint);
}

function eliminateOne() {
  if (!Q || Q.locked || Q.hintStage !== 1) return;
  const q = Q.qs[Q.idx];
  const wrong = [];
  q.options.forEach((o, i) => {
    const b = document.querySelector('#opts [data-i="' + i + '"]');
    if (o.key !== q.answer && b && !b.classList.contains('bad') && !b.classList.contains('gone')) wrong.push(b);
  });
  if (wrong.length > 1) pick(wrong).classList.add('gone');
  Q.hintStage = 2;
  sfx.tap();
  renderBottom();
}

function nextQuestion() {
  Q.idx++;
  if (Q.idx >= Q.qs.length) finishQuiz(); else renderQuestion();
}

function finishQuiz() {
  const total = Q.qs.length;
  const correct = Q.res.filter(Boolean).length;
  const ratio = correct / total;
  const stars = ratio >= 1 ? 3 : ratio >= 0.8 ? 2 : ratio >= 0.6 ? 1 : 0;
  Q.finish({ correct: correct, total: total, stars: stars, passed: stars >= 1, reward: correct * 6 });
}

/* Hasil level Pulau Jam */
function finishLevel(r) {
  const L = LEVELS[Q.id - 1];
  const id = L.id;
  addStars(r.reward);
  let isNew = false;
  if (r.passed) {
    const prev = state.levels[id];
    if (!prev || prev.stars < r.stars) state.levels[id] = { stars: r.stars };
    isNew = giveSticker('L' + id);
  }
  save();
  if (r.passed) bump('lvl', 1);
  const titles = ['Semangat!', 'Lumayan!', 'Bagus!', 'Hebat!'];
  showResult({
    title: titles[r.stars],
    subtitle: r.passed ? L.name + ' selesai' : 'Butuh ' + Math.ceil(r.total * 0.6) + ' jawaban benar. Coba lagi ya!',
    stars: r.stars, leftLabel: 'Jawaban benar', leftBig: r.correct + ' / ' + r.total, reward: r.reward,
    rightHTML: stickerCard(r.passed ? 'L' + id : null, isNew, L),
    nextLabel: r.passed ? (id < LEVELS.length ? 'Lanjut' : 'Ke Peta') : 'Coba lagi',
    next: () => { if (r.passed && id < LEVELS.length) startLevel(id + 1); else if (r.passed) goMap(); else startLevel(id); },
    retryLabel: 'Ulangi', retryIcon: 'refresh', retry: () => startLevel(id)
  });
}

function stickerCard(id, isNew, L) {
  if (!id) return '<div class="clabel">Stiker</div>' + stickerHTML(null, false) + '<div class="csub">Belum dapat</div>';
  const s = stickerInfo(id);
  return '<div class="clabel">' + (isNew ? 'Stiker baru!' : 'Stiker kamu') + '</div>' + stickerHTML(s, true) + '<div class="csub">' + s.name + '</div>';
}

/* ===== Layar hasil (dipakai semua mode) ===== */
let R = null;
function showResult(o) {
  R = o;
  const starsHTML = [0, 1, 2].map((i) => bigStar(i < o.stars, i === 1)).join('');
  el('s-result').innerHTML =
    (o.stars > 0 ? confettiHTML(24) : '') +
    '<div class="title-box">' + o.title + '</div>' +
    '<p class="res-sub">' + o.subtitle + '</p>' +
    '<div class="stars3">' + starsHTML + '</div>' +
    '<div class="cat-res">' + catSVG(o.stars > 0 ? 'happy' : 'sad') + '</div>' +
    '<div class="res-cards"><div class="card"><div class="clabel">' + o.leftLabel + '</div><div class="cbig">' + o.leftBig + '</div>' +
    '<div class="chip">' + icon('star') + ' +' + o.reward + ' bintang</div></div>' +
    '<div class="card">' + o.rightHTML + '</div></div>' +
    '<div class="res-btns"><button class="btn btn-big" data-act="res-next">' + o.nextLabel + ' ' + icon('arrow') + '</button>' +
    '<div class="two"><button class="btn" data-act="res-retry">' + icon(o.retryIcon || 'refresh') + ' ' + o.retryLabel + '</button>' +
    '<button class="btn" data-act="go-home">' + icon('home') + ' Beranda</button></div></div>';
  show('result');
  if (o.stars > 0) {
    sfx.fanfare();
    for (let i = 0; i < o.stars; i++) (function (k) { later(() => sfx.star(k), 500 + k * 320); })(i);
    if (o.stars === 3) later(() => sfx.clap(), 1500);
    later(() => speak(o.title), 700);
  } else {
    sfx.bad();
    later(() => speak(o.title), 500);
  }
  checkAchievements();
}

function goMap() { show('map'); renderMap(); scrollMapToCurrent(); }
function goHome() { show('home'); renderHome(); }

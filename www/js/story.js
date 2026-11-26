'use strict';
/* ===== Cerita Waktu: 20 bab ===== */
let ST = null;

function storyUnlocked(id) {
  return id === 1 || !!(state.story[id - 1] && state.story[id - 1].stars >= 1);
}
function storyDone(id) {
  return !!(state.story[id] && state.story[id].stars >= 1);
}

function renderStories() {
  let cards = '';
  STORIES.forEach((ch) => {
    const open = storyUnlocked(ch.id), done = storyDone(ch.id);
    const n = done ? state.story[ch.id].stars : 0;
    cards += '<button class="scard' + (done ? ' done' : '') + (open ? '' : ' locked') + '" data-act="story" data-id="' + ch.id + '" aria-label="Bab ' + ch.id + ': ' + ch.title + (open ? '' : ' (terkunci)') + '">' +
      '<span class="snum">' + ch.id + '</span><span class="semoji">' + (open ? ch.emoji : '🔒') + '</span>' +
      '<b>' + ch.title + '</b><span class="sstars">' + [0, 1, 2].map((i) => (i < n ? '★' : '☆')).join('') + '</span></button>';
  });
  el('s-stories').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-hub" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Cerita Waktu</h2>' + starsBadge() + '</div>' +
    '<div class="coll-count">' + countDone(state.story) + ' dari ' + STORIES.length + ' cerita selesai</div>' +
    '<div class="sgrid2">' + cards + '</div>';
}

function startStory(id) {
  if (!storyUnlocked(id)) { toast('Selesaikan cerita sebelumnya dulu ya!'); sfx.bad(); return; }
  const ch = STORIES[id - 1];
  const pages = [{ kind: 'intro', text: ch.intro, emoji: ch.emoji, head: ch.title }];
  ch.ev.forEach((e) => pages.push({ kind: 'ev', text: e[3], emoji: e[4], h: e[0], m: e[1], head: 'Jam ' + fmt24(e[0], e[1]) }));
  pages.push({ kind: 'lesson', text: ch.lesson, emoji: '💡', head: 'Pelajaran' });
  ST = { id: id, ch: ch, pages: pages, page: 0 };
  show('story');
  renderStoryPage();
}

function renderStoryPage() {
  const p = ST.pages[ST.page];
  const last = ST.page === ST.pages.length - 1;
  let mid = '<div class="scene">' + p.emoji + '</div>';
  if (p.kind === 'ev') {
    mid += '<div class="sclock">' + clock24HTML(p.h, p.m) + '</div><div class="stime">' + fmt24(p.h, p.m) +
      ' <small>= ' + fmt12(p.h, p.m) + ' · ' + periodOf(p.h) + '</small></div>';
  }
  const dots = ST.pages.map((_, i) => '<i class="' + (i === ST.page ? 'cur' : i < ST.page ? 'on' : '') + '"></i>').join('');
  el('s-story').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="story-quit" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Bab ' + ST.id + '</h2><div class="pill"><b>' + (ST.page + 1) + '/' + ST.pages.length + '</b></div></div>' +
    '<div class="card story-card"><div class="shead">' + p.head + '</div>' + mid + '<p class="stext">' + p.text + '</p></div>' +
    '<div class="sdots">' + dots + '</div>' +
    '<div class="story-btns"><button class="btn" data-act="story-say">🔊 Dengar</button>' +
    '<button class="btn btn-big btn-green" data-act="story-next">' + (last ? 'Mulai Kuis' : 'Lanjut') + ' ' + icon('arrow') + '</button></div>';
  speak(p.kind === 'ev' ? 'Pukul ' + p.h + (p.m ? ' lewat ' + p.m + ' menit' : ' tepat') + '. ' + p.text : p.text);
}

function storyNext() {
  sfx.page();
  if (ST.page < ST.pages.length - 1) { ST.page++; renderStoryPage(); } else startStoryQuiz(ST.id);
}
function storySay() {
  const p = ST.pages[ST.page];
  sfx.tap();
  speak(p.text);
}

/* ---- Kuis dari isi cerita ---- */
function storyQuestions(ch) {
  const ev = ch.ev.map((e) => ({ h: e[0], m: e[1], w: e[2], s: e[3], e: e[4], t: e[0] * 60 + e[1] }));
  const qs = [];
  const a = pick(ev);
  const o1 = makeTimeOptions(a.h, a.m, 3);
  qs.push({ type: 'read', h: wh(a.h), m: a.m, title: a.w + '. Jam berapa ini? (' + periodOf(a.h) + ')', options: o1.options, answer: o1.answer, hint: hintRead(a.h, a.m) });

  const three = shuffle(ev).slice(0, 3);
  const sorted = three.slice().sort((x, y) => x.t - y.t);
  const first = Math.random() < 0.5;
  qs.push({
    type: 'order', long: true, emoji: '🕰️', title: first ? 'Mana yang terjadi paling DULU?' : 'Mana yang terjadi paling AKHIR?',
    options: shuffle(three.map((e) => ({ key: e.w }))), answer: (first ? sorted[0] : sorted[2]).w,
    hint: 'Ingat jam di cerita. Jam yang lebih kecil terjadi lebih dulu.'
  });

  const pairs = [];
  for (let i = 0; i < ev.length; i++) for (let j = i + 1; j < ev.length; j++) if (ev[j].t - ev[i].t >= 15) pairs.push([ev[i], ev[j]]);
  const pr = pick(pairs);
  const diff = pr[1].t - pr[0].t;
  qs.push({
    type: 'dur', long: true, title: pr[0].w + ' sampai ' + pr[1].w + '. Berapa lama?', card: fmt24(pr[0].h, pr[0].m) + ' – ' + fmt24(pr[1].h, pr[1].m),
    options: makeTextOptions(durText(diff), [diff + 30, Math.max(5, diff - 30), diff + 60, Math.max(5, diff - 15), diff + 15].map(durText)).options,
    answer: durText(diff), hint: 'Hitung dari jam pertama ke jam kedua. Jamnya dulu, lalu menitnya.'
  });

  const others = ev.filter((e) => e !== a);
  const w = pick(others.length ? others : ev);
  const o4 = makeTimeOptions(w.h, w.m, 3);
  qs.push({
    type: 'when', emoji: w.e, title: w.w + ' pukul berapa? (' + periodOf(w.h) + ')', options: o4.options, answer: o4.answer,
    hint: 'Ingat cerita tadi: ' + w.s
  });

  qs.push({
    type: 'val', long: true, emoji: ch.emoji, title: ch.val.q,
    options: shuffle([{ key: ch.val.a }].concat(ch.val.w.map((k) => ({ key: k })))), answer: ch.val.a,
    hint: 'Ingat pesan ceritanya: ' + ch.lesson
  });
  return qs;
}

function startStoryQuiz(id) {
  const ch = STORIES[id - 1];
  startQuiz({ mode: 'story', id: id, name: 'Cerita ' + id, qs: storyQuestions(ch), back: () => { show('stories'); renderStories(); }, finish: finishStory });
}

function finishStory(r) {
  const id = Q.id, ch = STORIES[id - 1];
  addStars(r.reward);
  let isNew = false;
  if (r.passed) {
    const prev = state.story[id];
    if (!prev || prev.stars < r.stars) state.story[id] = { stars: r.stars };
    isNew = giveSticker('S' + id);
  }
  save();
  if (r.passed) bump('lvl', 1);
  const titles = ['Semangat!', 'Lumayan!', 'Bagus!', 'Hebat!'];
  showResult({
    title: titles[r.stars],
    subtitle: r.passed ? 'Bab ' + id + ': ' + ch.title : 'Baca ceritanya lagi, lalu coba kuisnya!',
    stars: r.stars, leftLabel: 'Jawaban benar', leftBig: r.correct + ' / ' + r.total, reward: r.reward,
    rightHTML: stickerCard(r.passed ? 'S' + id : null, isNew),
    nextLabel: r.passed ? (id < STORIES.length ? 'Cerita Berikutnya' : 'Ke Daftar') : 'Baca Lagi',
    next: () => { if (r.passed && id < STORIES.length) startStory(id + 1); else if (r.passed) { show('stories'); renderStories(); } else startStory(id); },
    retryLabel: 'Ulangi Kuis', retryIcon: 'refresh', retry: () => startStoryQuiz(id)
  });
}

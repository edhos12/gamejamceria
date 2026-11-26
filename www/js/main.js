'use strict';
/* ===== Penanganan klik & start ===== */
function handleAction(act, t, ev) {
  switch (act) {
    case 'go-home': closeModal(); sfx.tap(); goHome(); break;
    case 'go-map': sfx.tap(); goMap(); break;
    case 'go-hub': sfx.tap(); show('hub'); renderHub(); break;
    case 'go-stories': sfx.tap(); show('stories'); renderStories(); break;
    case 'go-puzzles': sfx.tap(); show('puzzles'); renderPuzzles(); break;
    case 'story': sfx.tap(); startStory(Number(t.dataset.id)); break;
    case 'story-next': storyNext(); break;
    case 'story-say': storySay(); break;
    case 'story-quit': sfx.tap(); show('stories'); renderStories(); break;
    case 'puzzle': sfx.tap(); startPuzzle(Number(t.dataset.id)); break;
    case 'pz-tile': puzzleTile(Number(t.dataset.i)); break;
    case 'pz-order': puzzleOrder(Number(t.dataset.i)); break;
    case 'pz-quit': sfx.tap(); show('puzzles'); renderPuzzles(); break;
    case 'sticker-tab': sfx.tap(); stickerTab = t.dataset.k; renderStickers(); break;
    case 'go-play': sfx.tap(); show('play'); renderPlay(); break;
    case 'go-stickers': sfx.tap(); show('stickers'); renderStickers(); break;
    case 'go-house': sfx.tap(); show('house'); renderHouse(); break;
    case 'settings': sfx.tap(); openSettings(); break;
    case 'closeModal': closeModal(); break;
    case 'table': sfx.tap(); openTable(); break;
    case 'backdrop': if (ev.target === t) closeModal(); break;
    case 'toggle-sound': state.sound = !state.sound; save(); sfx.tap(); openSettings(); break;
    case 'toggle-music':
      state.music = !state.music; save();
      if (state.music) startMusic(SCREEN_TRACK[currentScreen] || 'happy'); else stopMusic();
      sfx.tap(); openSettings(); break;
    case 'toggle-voice':
      state.voice = !state.voice; save();
      if (state.voice) speak('Suara pembaca menyala'); else stopSpeech();
      openSettings(); break;
    case 'reset-ask': openResetConfirm(); break;
    case 'reset-yes': resetState(); closeModal(); toast('Mulai dari awal. Selamat bermain!'); goHome(); break;
    case 'pet': {
      const b = el('homeBubble'), c = el('homeCat');
      if (b) b.textContent = pick(['Hihi, geli!', 'Tik-tok, tik-tok!', 'Ayo belajar jam!', 'Aku sayang kamu!', 'Meong~']);
      if (c) { c.classList.remove('bounce'); void c.offsetWidth; c.classList.add('bounce'); }
      sfx.meow();
      break;
    }
    case 'pet-house': {
      const room = el('room');
      if (room) {
        const h = document.createElement('span');
        h.className = 'heart';
        h.textContent = pick(['💖', '💛', '⭐']);
        h.style.left = rnd(30, 65) + '%';
        h.style.bottom = '55%';
        room.appendChild(h);
        setTimeout(() => { if (h.parentNode) h.parentNode.removeChild(h); }, 1300);
      }
      sfx.meow();
      break;
    }
    case 'level': startLevelFromMap(Number(t.dataset.id)); break;
    case 'quit': sfx.tap(); if (Q && Q.back) Q.back(); else goMap(); break;
    case 'ans': answerQuestion(Number(t.dataset.i)); break;
    case 'hint': giveHint(); break;
    case 'elim': eliminateOne(); break;
    case 'res-next': if (R) R.next(); break;
    case 'res-retry': if (R) R.retry(); break;
    case 'sticker': {
      const info = stickerInfo(t.dataset.id);
      sfx.tap();
      toast(hasSticker(info.id) ? info.name + ' ' + info.emoji : info.hint);
      break;
    }
    case 'acc': buyOrEquip(t.dataset.id); break;
    case 'game': sfx.tap(); startGame(t.dataset.g); break;
    case 'atur-adj': adjustAtur(t.dataset.k); break;
    case 'atur-check': checkAtur(); break;
    case 'kans': answerKilat(Number(t.dataset.i)); break;
    case 'mem': flipMemori(Number(t.dataset.i)); break;
    default: break;
  }
}

function startLevelFromMap(id) {
  if (!levelUnlocked(id)) {
    toast('Selesaikan level sebelumnya dulu ya!');
    sfx.bad();
    const n = document.querySelector('.node[data-id="' + id + '"]');
    if (n) { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); }
    return;
  }
  sfx.tap();
  startLevel(id);
}

function buyOrEquip(id) {
  const a = ACCESSORIES.find((x) => x.id === id);
  if (!a) return;
  if (state.owned.indexOf(id) < 0) {
    if (state.stars < a.price) { toast('Bintangmu belum cukup. Ayo main dulu!'); sfx.bad(); return; }
    state.stars -= a.price;
    state.owned.push(id);
    sfx.buy();
    toast('Yeay! ' + a.name + ' jadi milik Tik-Tok');
  } else sfx.tap();
  state.acc = id;
  save();
  renderHouse();
}

/* tombol Kembali di HP: true kalau sudah ditangani di dalam game */
function androidBack() {
  if (el('modal').innerHTML) { closeModal(); return true; }
  const s = currentScreen;
  if (s === 'home') return false;
  if (s === 'quiz') { if (Q && Q.back) Q.back(); else goMap(); }
  else if (s === 'story') { show('stories'); renderStories(); }
  else if (s === 'puzzle') { show('puzzles'); renderPuzzles(); }
  else if (s === 'map' || s === 'stories' || s === 'puzzles') { show('hub'); renderHub(); }
  else if (s === 'game') { show('play'); renderPlay(); }
  else goHome();
  return true;
}

function init() {
  document.getElementById('app').addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-act]');
    if (!t) return;
    handleAction(t.dataset.act, t, ev);
  });
  document.addEventListener('keydown', (ev) => {
    if (currentScreen !== 'quiz' || !Q || Q.locked) return;
    const map = { a: 0, b: 1, c: 2, '1': 0, '2': 1, '3': 2 };
    const i = map[ev.key.toLowerCase()];
    if (i !== undefined) answerQuestion(i);
  });
  document.addEventListener('pointerdown', unlockAudio, true);
  if ('serviceWorker' in navigator && !window.Capacitor && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  daily();
  renderHome();
  show('home');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

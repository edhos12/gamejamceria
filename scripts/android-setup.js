/* Dijalankan setelah "npx cap add android".
   Menyesuaikan proyek Android: MainActivity (suara + tombol Kembali), ikon, dan layar potret. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8'));
const main = path.join(root, 'android', 'app', 'src', 'main');
if (!fs.existsSync(main)) {
  console.error('Folder android belum ada. Jalankan dulu: npx cap add android');
  process.exit(1);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

// 1. MainActivity dengan narator dan tombol Kembali
const javaDir = path.join(main, 'java', ...cfg.appId.split('.'));
fs.mkdirSync(javaDir, { recursive: true });
const act = fs.readFileSync(path.join(root, 'android-overrides', 'MainActivity.java'), 'utf8').split('__APP_ID__').join(cfg.appId);
fs.writeFileSync(path.join(javaDir, 'MainActivity.java'), act);
console.log('MainActivity ditulis di', path.relative(root, javaDir));

// 2. Ikon: hapus ikon bawaan lalu salin ikon Tik-Tok
for (const f of ['drawable/ic_launcher_background.xml', 'drawable-v24/ic_launcher_foreground.xml']) {
  const p = path.join(main, 'res', f);
  if (fs.existsSync(p)) { fs.unlinkSync(p); console.log('Hapus ikon bawaan', f); }
}
copyDir(path.join(root, 'android-overrides', 'res'), path.join(main, 'res'));
console.log('Ikon Tik-Tok disalin');

// 3. Layar selalu potret
const manifestPath = path.join(main, 'AndroidManifest.xml');
let mf = fs.readFileSync(manifestPath, 'utf8');
if (!/android:screenOrientation=/.test(mf)) {
  mf = mf.replace(/<activity(\s)/, '<activity android:screenOrientation="portrait"$1');
  fs.writeFileSync(manifestPath, mf);
  console.log('Orientasi potret diatur');
}
console.log('Selesai.');

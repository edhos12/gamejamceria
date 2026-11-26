# Cara Menjadikan Jam Ceria sebagai APK

Game **Jam Ceria** dibungkus menjadi aplikasi Android menggunakan [Capacitor](https://capacitorjs.com).
Isi folder game (HTML/CSS/JS) sudah disalin ke folder `www/`.

Ada **3 cara**. Pilih salah satu. Cara 1 paling mudah karena kamu tidak perlu memasang apa pun di komputer.

---

## Cara 1 — Build otomatis di GitHub (TANPA pasang apa pun) ✅ paling mudah

1. Buat repositori baru di GitHub (boleh privat).
2. Unggah **seluruh isi folder `jam-ceria-apk`** ke repositori itu
   (lewat website GitHub: tombol *Add file → Upload files*, atau lewat `git push`).
3. Di repositori, buka tab **Actions**. Kalau diminta, klik **I understand my workflows, enable them**.
4. Pilih workflow **Build APK Jam Ceria** → klik **Run workflow**.
5. Tunggu sekitar 5–10 menit sampai muncul tanda centang hijau.
6. Klik hasil run tadi, scroll ke bagian **Artifacts**, unduh **jam-ceria-apk**.
   Di dalamnya ada file **`jam-ceria.apk`**.

File `.github/workflows/build-apk.yml` yang mengatur ini sudah disiapkan.

---

## Cara 2 — Build di komputer sendiri

**Yang harus terpasang lebih dulu:**
- [Node.js 22+](https://nodejs.org)
- [JDK 21](https://adoptium.net) (Capacitor 8 wajib JDK 21)
- [Android Studio](https://developer.android.com/studio) (sudah termasuk Android SDK)

**Langkah:**
```bash
cd jam-ceria-apk
npm install
npm run apk:setup     # membuat folder android + menata ikon, suara, tombol kembali
npm run apk:build     # menghasilkan APK
```
APK ada di:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

> Alternatif: setelah `npm run apk:setup`, jalankan `npx cap open android`
> untuk membukanya di Android Studio, lalu **Build → Build APK(s)**.

---

## Cara 3 — Install sebagai aplikasi dari browser (PWA, tanpa APK)

Game ini juga sudah menjadi PWA, jadi bisa "dipasang" tanpa file APK:

1. Taruh folder `www/` (atau folder `jam-ceria` asli) di sebuah hosting HTTPS,
   misalnya GitHub Pages, Netlify, atau Vercel (semuanya gratis).
2. Buka alamatnya di **Chrome di HP Android**.
3. Ketuk menu ⋮ → **Install app** / **Tambahkan ke layar utama**.
4. Ikon Tik-Tok muncul di layar HP dan game bisa dibuka tanpa internet.

---

## Memasang APK di HP

1. Pindahkan `jam-ceria.apk` ke HP.
2. Buka file itu. Android akan meminta izin **"Install dari sumber tak dikenal"** — izinkan.
3. Selesai. Ikon Tik-Tok muncul di layar.

> APK ini adalah versi **debug** untuk dipakai sendiri/dibagikan ke keluarga.
> Untuk mengunggah ke Google Play, perlu APK/AAB versi **release** yang ditandatangani —
> beri tahu saya kalau butuh ini.

---

## Yang berjalan di dalam aplikasi

- Semua tantangan: Pulau Jam (20 level), Cerita Waktu (20 bab), Puzzle Jam (20 level), Taman Bermain.
- **Suara narator** memakai Text-to-Speech bawaan HP dalam bahasa Indonesia.
- **Tombol Kembali** HP: kembali ke layar sebelumnya; di beranda menutup aplikasi.
- Layar dikunci **potret** dan menyesuaikan poni/takik layar HP.
- Semua tersimpan di HP; tidak butuh internet.

**appId:** `com.jamceria.app` · **Nama:** Jam Ceria · ganti di `capacitor.config.json` bila perlu.

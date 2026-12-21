# MPC Coach Manager - Android

Game web kamu dibungkus jadi aplikasi Android (Capacitor). Kode game ada di `www/index.html`.
Data save tetap di penyimpanan aplikasi; tombol "Unduh file save" membuka menu Bagikan (simpan ke Files/Drive).

## Cara 1: APK otomatis lewat GitHub (tanpa install apa pun)
1. Buat repo GitHub, unggah isi folder ini.
2. Buka tab Actions > Build APK > Run workflow.
3. Setelah selesai, unduh `MPC-Coach-Manager-APK` dari bagian Artifacts, ekstrak, lalu pasang `app-debug.apk` di HP.

## Cara 2: Build di komputer
Butuh Node 18+, JDK 17, dan Android Studio (untuk Android SDK).
    npm run setup
    npm run apk
APK ada di `android/app/build/outputs/apk/debug/app-debug.apk`. Atau `npm run open` lalu Build di Android Studio.

## Memperbarui game
Ganti `www/index.html` dengan versi baru, lalu `npm run apk` (atau push ulang ke GitHub).

## Catatan
- APK debug cukup untuk dipasang sendiri. Untuk Play Store, buat Release build bertanda tangan (Build > Generate Signed Bundle di Android Studio).
- Font Google dimuat saat online; saat offline game memakai font cadangan sistem.
- Ganti logo di folder `assets/` (lihat `assets/README.md`), lalu push; ikon dan splash dibuat otomatis.

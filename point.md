# MPC Coach Manager — Point MD v22

## Ronde: Penghapusan Peta Jalan

**Basis pengembangan:** MPC Coach Manager v21.

### Permintaan
Pengguna menyatakan aplikasi sudah mantap dan meminta bagian **Peta jalan** dihapus karena tidak diperlukan lagi.

### Perubahan implementasi
- Menghapus panel **Peta jalan** dari halaman Beranda.
- Menghapus daftar fase 1–5 yang sebelumnya tampil di atas Inbox.
- Menghapus variabel/markup pembentuk daftar fase yang sudah tidak digunakan.
- Menghapus CSS khusus daftar `.road` yang tidak lagi diperlukan.
- Tidak mengubah fitur gameplay, Inbox, Rekap Event, transfer, negosiasi, draft, roster, maupun sistem penyimpanan.
- Tidak menghapus komentar/penamaan fase internal pada bagian kode fitur yang masih aktif; yang dihapus hanya tampilan roadmap dan kode UI khususnya.

### Kompatibilitas
- Berangkat dari file v21.
- Struktur save dan key penyimpanan tidak diubah.
- Seluruh data karier yang tersimpan tetap menggunakan mekanisme sebelumnya.

### File
`MPC_Coach_Manager_v22.html`

## Ronde: Konversi ke aplikasi Android (v23)
- Permintaan: ubah format dari HTML ke aplikasi game. Platform dipilih: Android (APK).
- Pendekatan: bungkus game dengan Capacitor 6. Kode game tetap satu file `www/index.html`; save dan key penyimpanan tidak berubah.
- Perubahan kode game: `dlSave()` kini memakai Filesystem + Share bila berjalan sebagai aplikasi native (menu Bagikan untuk menyimpan file save .json). Judul tanpa angka versi.
- Ditambahkan: manifest, sw.js, ikon (PNG + SVG), `capacitor.config.json` (appId id.mpc.coachmanager), workflow GitHub Actions untuk APK debug, README.
- Keterbatasan: APK tidak bisa dibuild di sandbox (tanpa Android SDK dan jaringan); build dilakukan di GitHub Actions atau komputer pengguna.

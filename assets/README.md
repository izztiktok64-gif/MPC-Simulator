# Folder asset

Taruh logo di sini, dengan nama file persis seperti ini. File yang tidak ada dilewati.

| File | Ukuran | Fungsi |
|---|---|---|
| `icon.png` | 1024x1024, persegi | Ikon aplikasi (wajib; bisa dipakai sendirian) |
| `icon-foreground.png` | 1024x1024, transparan | Ikon adaptive Android (logo di tengah, sisakan margin sekitar 33%) |
| `icon-background.png` | 1024x1024 | Latar ikon adaptive Android (warna atau pola polos) |
| `splash.png` | 2732x2732 | Layar pembuka, logo di tengah |
| `splash-dark.png` | 2732x2732 | Layar pembuka mode gelap (opsional) |

Setelah file diganti, commit dan push ke `main`. Build GitHub Actions otomatis membuat ikon Android, ikon PWA (`www/icon-192.png`, `www/icon-512.png`) dan rilis APK baru.
Jika memakai `icon-foreground.png`, sediakan juga `icon-background.png`.

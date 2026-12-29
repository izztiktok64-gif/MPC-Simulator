# SFX event pertandingan

Taruh file suara di folder ini. Format: .mp3, .ogg, atau .wav (pilih salah satu per nama). Nama file persis:

| Nama file | Kapan diputar |
|---|---|
| matchstart | Game mulai |
| firstblood | First Blood |
| doublekill | Double kill |
| triplekill | Triple kill |
| megakill | 4 kill beruntun cepat |
| killingspree | 3 kill beruntun tanpa mati |
| kill | Kill biasa (pendek, jangan terlalu panjang) |
| ace | Satu tim habis |
| turtle | Turtle diambil |
| lord | Lord diambil |
| tower | Tower hancur |
| victory | Timmu menang |
| defeat | Timmu kalah |

Catatan:
- Yang belum ada filenya otomatis dilewati (tidak ada suara, tidak error).
- Hanya satu suara pengumuman diputar sekaligus. Suara dengan prioritas lebih tinggi (mis. ace, victory) memotong yang lebih rendah. "kill" biasa tidak memotong pengumuman.
- Jarak antar kill di tontonan sudah diperlebar (minimal sekitar 2,4 detik) supaya suara tidak bertumpuk. Pakai klip sekitar 1-2 detik.
- Pakai suara bebas hak cipta atau buatanmu sendiri. Ukuran kecil (mp3 mono, di bawah 100 KB per klip) agar APK tidak membengkak.

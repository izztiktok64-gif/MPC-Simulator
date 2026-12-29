# SFX event pertandingan

File sudah terisi dari paket MLBB-sfx. Format yang dibaca: .mp3, .ogg, .wav. Awalan `a-` = aksi timmu, `e-` = aksi lawan. Bila file satu sisi tidak ada, dipakai sisi lainnya.

| Nama file | Kapan diputar |
|---|---|
| first-blood | First Blood (kedua sisi) |
| a-/e-doublekill, triplekill, maniac, savage | Beruntun cepat 2, 3, 4, 5 kill |
| a-/e-killingspree, megakill, unstoppable, monsterkill, godlike, legendary | Rentetan kill tanpa mati: 3, 4, 5, 6, 7, 8 atau lebih |
| shutdown | Menghentikan rentetan kill lawan (3 kill atau lebih) |
| a-enemyslain | Timmu menumbangkan lawan (kill biasa) |
| e-allyslain | Pemain timmu tumbang (kill biasa) |
| a-/e-turtle, a-/e-lord | Turtle atau Lord diambil timmu (a-) atau lawan (e-) |
| a-destturret | Timmu menghancurkan tower lawan |
| a-turretdest | Tower timmu dihancurkan lawan |
| wiped-out | Ace (satu tim habis) |
| victory, defeat | Game berakhir |

Aturan putar: satu pengumuman sekaligus. Prioritas lebih tinggi memotong yang lebih rendah; kill biasa tidak pernah memotong. Saat "Lewati ke akhir" hanya victory/defeat yang berbunyi.

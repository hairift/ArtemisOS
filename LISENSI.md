# Lisensi dan atribusi

Perubahan ArtemisOS oleh hairift dan kode dasar LordOS oleh iPERFEX serta kontributor LordOS tersedia dengan [lisensi MIT](LICENSE). Salinan atau bagian substansial perangkat lunak harus menyertakan pemberitahuan hak cipta dan izin tersebut. Perangkat lunak diberikan tanpa jaminan. Teks lisensi asli dipertahankan.

Perakitan menggunakan [revisi 1d47636](https://github.com/lordbasex/LordOS/tree/1d476365ceaf2d8669acfa57d9c282992cebc2e0). ArtemisOS adalah proyek turunan independen. Nama penerbit, tanda tangan dan kunci rilis LordOS tidak digunakan untuk menyatakan pengesahan ArtemisOS.

| Komponen | Lisensi dan sumber pemberitahuan |
| --- | --- |
| React, React Reconciler, Scheduler | MIT, dalam `mesin/pemberitahuan` pada paket Linux |
| QuickJS, NanoSVG, stb, Monocypher dan protokol Wayland | Lihat pemberitahuan masing-masing dalam `mesin/third_party` dan `mesin/server/protocols` |
| Inter, Plus Jakarta Sans, JetBrains Mono | SIL Open Font License 1.1 dalam `mesin/assets/fonts` |
| Data lokasi IP oleh [DB-IP](https://db-ip.com) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Daftar kata [EFF](https://www.eff.org/dice) dan SecLists | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) dan MIT |
| Model segmentasi Google | Apache 2.0, lihat `mesin/third_party/studio-models` |

[Rincian komponen hulu](https://github.com/lordbasex/LordOS/blob/1d476365ceaf2d8669acfa57d9c282992cebc2e0/THIRD_PARTY.md) juga disertakan sebagai `mesin/THIRD_PARTY.md` dalam paket. Setiap dependensi tetap mengikuti lisensinya sendiri. Paket pratinjau menggunakan kernel Linux yang sudah terpasang di komputer.

## Media Debian

Setiap paket di ISO, OVA atau citra papan tunggal tetap memiliki lisensinya sendiri. Periksa berkas copyright pada /usr/share/doc masing-masing paket di media. Rilis menyertakan inventaris TSV dengan empat kolom berurutan berupa paket biner, versi biner, paket sumber dan versi sumber.

Untuk menemukan sumber versi yang tepat, cari nama paket sumber pada [arsip Debian](https://snapshot.debian.org/) dan pilih versi yang tertera pada kolom terakhir. Jika indeks sumber versi itu masih aktif, gunakan perintah berikut dari direktori kosong dengan mengganti nama dan versi sesuai TSV.

```bash
apt-get source 'nama-paket-sumber=versi-sumber'
```

Paket khusus Raspberry Pi berasal dari [arsip Raspberry Pi](https://archive.raspberrypi.com/debian/). Rujuk kode dan konfigurasi perakitan dalam [direktori media](media) untuk perubahan ArtemisOS. Untuk melaporkan sumber yang sulit ditemukan, sertakan nama media, versi, nama paket dan versi sumber pada [pelacak proyek](https://github.com/hairift/ArtemisOS/issues).

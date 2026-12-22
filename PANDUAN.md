# Panduan ArtemisOS 0.3.1-beta

## Menyiapkan Linux

Siapkan Linux AMD64 dengan X11 atau XWayland, termasuk WSL2 dengan WSLg. Periksa arsitektur dengan `uname -m`, versi pustaka C dengan `ldd --version`, dan sesi grafis dengan `echo "$DISPLAY"`. Jalankan pratinjau dari akun biasa di lingkungan uji. Contoh pemasangan dependensi pada sistem berbasis Debian berikut memerlukan hak administrator hanya untuk pemasangan paket.

```bash
sudo apt update
sudo apt install python3 python3-pil python3-tk libwayland-client0 libwayland-server0 libxkbcommon0 xkb-data libssl3t64 libpoppler-glib8t64 libarchive13t64 libavcodec61 libavformat61 libavutil59 libswscale8 libswresample5 libva2 libva-drm2 fastfetch
```

Ikuti [petunjuk unduhan](README.md) untuk memakai paket siap uji. Hentikan proses jika pemeriksaan SHA256SUMS-pratinjau gagal. Nilai SHA-256 membantu mendeteksi kerusakan unduhan. Rilis beta ini belum memiliki tanda tangan digital.

## Merakit dari repositori

Gunakan Git, Node.js 22 dengan npm, GCC dan Make. Gunakan protokol Wayland cukup baru untuk menyediakan berkas XML yang diminta Makefile. Kompilasi pengujian memakai versi 1.50. Untuk WSL, simpan proyek di sistem berkas Linux agar kompilasi lebih cepat.

```bash
sudo apt install build-essential git pkg-config libxkbcommon-dev libwayland-dev libwayland-bin wayland-protocols libcrypt-dev libxcb1-dev
git clone https://github.com/hairift/ArtemisOS.git
cd ArtemisOS
node --version
node perkakas/rakit.mjs
source perkakas/pendamping.sh
sudo apt install "${pustaka[@]}"
make -C mesin/server SESSIOND=0 -j4 build/lord-server-test
rakit_pendamping mesin
python3 perkakas/pratinjau.py --jendela
```

Sumber mesin tersedia di `mesin/` sejak klona pertama. Perintah perakitan memasang dependensi dari berkas kunci npm dan membuat tema di `mesin/themes/artemis`. Koneksi internet diperlukan. Perubahan di direktori hasil perakitan bisa tertimpa. Sunting tema dalam `artemis`, kode mesin dalam `mesin` atau aturan integrasi di `perkakas`, kemudian rakit ulang. Gunakan salinan repositori baru bila direktori mesin berasal dari versi lain. Paket unduhan berisi hasil kompilasi dan sebagian sumber mesin. Gunakan klona Git terpisah untuk membangun ulang dari awal.

## Memakai sesi uji

1. Tunggu sampai bilah atas dan ikon muncul. Jendela menyesuaikan ukuran layar saat dibuka. Klik di dalamnya untuk memberi fokus papan ketik.
2. Buka peluncur empat kotak. Ketik nama aplikasi, tekan Enter untuk membuka atau Esc untuk menutup. Aplikasi tambahan yang terdeteksi bergantung pada komputer induk.
3. Klik ikon Berkas untuk membuka Rumah. Folder Dokumen, Gambar, Musik, Unduhan dan Video disiapkan untuk sesi itu. Simpan pekerjaan penting di luar sesi uji.
4. Pilih **Mulai** untuk bekerja selama 25 menit. Pilih **Jeda** untuk berhenti sementara atau **Lanjut** untuk meneruskan. Saat sesi selesai, lihat pemberitahuan lalu pilih **Rehat 5 mnt**. Mulai sesi baru setelah rehat atau tekan **Atur ulang** untuk kembali ke 25 menit. Jumlah sesi selesai dihitung sejak desktop dibuka.
5. Klik tanggal di kalender mingguan untuk membuka Kalender. Klik kanan area kosong untuk menampilkan atau menyembunyikan kedua widget secara terpisah. Penghitung yang disembunyikan tetap berjalan.
6. Tutup jendela pratinjau untuk mengakhiri kompositor. Profil sementara dibuang. Tindakan pada berkas di luar profil dapat tetap berlaku.

## Latar dan ikon

Buka Pengaturan lalu pilih latar. Rinjani menampilkan hutan dan pegunungan, Orbit menampilkan planet bercincin, Arus memakai lipatan hijau laut, Rona memakai bukit merah muda dan Selat Senja tetap tersedia. Folder khusus memakai tanda pada bagian depan. Jika folder diberi label warna, warna pilihan pengguna mendapat prioritas.

Untuk menggambar ulang aset, gunakan Node.js dengan pustaka `sharp` yang dapat dimuat melalui `require`. Jalankan `node perkakas/ikon.cjs` dan `node perkakas/lanskap.cjs` dari akar proyek. PNG dan JPEG siap pakai sudah disertakan.

## Fastfetch

Gambar Nara disesuaikan menjadi 35 kolom dan 16 baris agar informasi sistem tetap sejajar. [ASCII ukuran asli](mesin/assets/fastfetch/nara.txt) juga tersedia.

Buka Terminal dan ketik `fastfetch`. Media langsung menyertakan program dan konfigurasi Nara. Pada pratinjau dalam jendela, pasang `fastfetch` di Linux induk terlebih dahulu, misalnya dengan `sudo apt install fastfetch` pada Debian 13. Profil sementara memakai konfigurasi sendiri. Jika konfigurasi pribadi di komputer induk lebih dahulu dimuat, jalankan dari akar paket dengan `fastfetch --config mesin/assets/fastfetch/config.jsonc`. Perlebar Terminal bila informasi perangkat terlipat ke baris berikutnya.

## Pengujian dan pengemasan

Jalankan dari akar klona setelah perakitan. Perintah tangkapan layar memakai profil sementara tanpa pembesaran ikon. Ia merekam layar 1600 × 900, mengeklik Mulai lalu membuka Berkas. Periksa gambar secara visual karena posisi ikon dapat berubah mengikuti aplikasi sistem.

```bash
node --test perkakas/uji.mjs perkakas/hasil-uji.mjs perkakas/widget-uji.mjs
node perkakas/regresi.mjs
node mesin/tools/code-manifest.mjs --check
HASIL=/tmp/artemis-gambar python3 perkakas/pratinjau.py
python3 perkakas/pratinjau.py --jendela --uji
bash perkakas/paket.sh
```

Rangkaian regresi menjalankan 21 kelompok uji mesin, antara lain penataan jendela, bahasa, tanggal, peluncur, bilah menu dan latar. Di Windows, pemuat modul mengubah jalur absolut menjadi URL berkas agar Node dapat membacanya.

Paket dan SHA256SUMS-pratinjau akan berada di `hasil`. Untuk membuat ulang aset, pasang `sharp` dengan `npm install --no-save --package-lock=false sharp`, kemudian jalankan `node perkakas/senja.cjs` dan `node perkakas/ikon.cjs` dari akar proyek. Rakit ulang setelah mengganti aset.

### Cakupan pengujian

Uji widget memajukan jam simulasi untuk memeriksa jeda, dua sesi kerja, satu rehat, jumlah notifikasi dan pergantian tahun. Uji aset memeriksa nama aplikasi, gambar folder, konfigurasi Fastfetch dan pasangan latar dengan gambar mini. Pemeriksaan visual tetap diperlukan untuk memastikan ukuran teks, kontras dan posisi tombol pada layar sebenarnya.

## Pemecahan masalah

| Gejala | Tindakan |
| --- | --- |
| Versi GLIBC tidak ditemukan | Gunakan jalur kompilasi dari repositori di komputer tujuan. |
| Tk tidak menemukan layar | Periksa DISPLAY dan jalankan di dalam sesi grafis. Tanpa layar, gunakan perintah HASIL. |
| XML Wayland tidak ditemukan | Periksa versi wayland-protocols dan lokasi direktori dengan pkg-config. |
| Peluncur atau aplikasi lambat | Pratinjau menyalin tampilan CPU sekitar setiap 80 milidetik. Tutup aplikasi yang berat. |
| Kalender menampilkan pesan layanan tidak tersedia | Pastikan `rakit_pendamping mesin` berhasil setelah memuat `perkakas/pendamping.sh`. Pada paket pratinjau, periksa dependensi dengan `ldd mesin/server/build/lord-maild`. |
| Fitur jaringan, mesin virtual atau perangkat tidak tersedia | Sesi jendela tidak menyiapkan daemon sistem, perangkat khusus atau integrasi distribusi lengkap. |
| Pengaturan hilang setelah ditutup | Setiap sesi memakai direktori sementara yang baru. |

## Batas penggunaan

Kompositor versi uji menerima masukan melalui soket lokal khusus pengguna. Jangan memasangnya sebagai pengelola sesi utama. Profil sementara tidak mengisolasi akun dari sistem induk. Hindari menjalankan pemasang, mengubah partisi, atau memasukkan rahasia. Untuk menghapus pratinjau, tutup jendela lalu hapus direktori hasil ekstraksi yang sudah diperiksa.

# Panduan ArtemisOS 0.1.0-beta

## Menyiapkan Linux

Siapkan Linux AMD64 dengan X11 atau XWayland, termasuk WSL2 dengan WSLg. Periksa arsitektur dengan `uname -m`, versi pustaka C dengan `ldd --version`, dan sesi grafis dengan `echo "$DISPLAY"`. Jalankan pratinjau dari akun biasa di lingkungan uji. Contoh pemasangan dependensi pada sistem berbasis Debian berikut memerlukan hak administrator hanya untuk pemasangan paket.

```bash
sudo apt update
sudo apt install python3 python3-pil python3-tk libwayland-client0 libwayland-server0 libxkbcommon0 xkb-data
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
make -C mesin/server -j4 build/lord-server-test
python3 perkakas/pratinjau.py --jendela
```

Sumber mesin tersedia di `mesin/` sejak klona pertama. Perintah perakitan memasang dependensi dari berkas kunci npm dan membuat tema di `mesin/themes/artemis`. Koneksi internet diperlukan. Perubahan di direktori hasil perakitan bisa tertimpa. Sunting tema dalam `artemis`, kode mesin dalam `mesin` atau aturan integrasi di `perkakas`, kemudian rakit ulang. Gunakan salinan repositori baru bila direktori mesin berasal dari versi lain. Paket unduhan berisi hasil kompilasi dan sebagian sumber mesin. Gunakan klona Git terpisah untuk membangun ulang dari awal.

## Memakai sesi uji

1. Tunggu sampai bilah atas dan ikon muncul. Jendela menyesuaikan ukuran layar saat dibuka. Klik di dalamnya untuk memberi fokus papan ketik.
2. Buka peluncur empat kotak. Ketik nama aplikasi, tekan Enter untuk membuka atau Esc untuk menutup. Aplikasi tambahan yang terdeteksi bergantung pada komputer induk.
3. Klik ikon Berkas untuk membuka Rumah. Folder Dokumen, Gambar, Musik, Unduhan dan Video disiapkan untuk sesi itu. Simpan pekerjaan penting di luar sesi uji.
4. Klik Mulai pada Waktu fokus. Jeda mempertahankan sisa waktu. Atur ulang mengembalikan 25 menit. Saat selesai, pilih Ulangi untuk sesi baru. Penghitung tersembunyi pada layar di bawah 560 × 420 piksel.
5. Tutup jendela pratinjau untuk mengakhiri kompositor. Profil sementara dibuang. Tindakan pada berkas di luar profil dapat tetap berlaku.

## Pengujian dan pengemasan

Jalankan dari akar klona setelah perakitan. Perintah tangkapan layar memakai profil sementara tanpa pembesaran ikon. Ia merekam layar 1600 × 900, mengeklik Mulai lalu membuka Berkas. Periksa gambar secara visual karena posisi ikon dapat berubah mengikuti aplikasi sistem.

```bash
node --test perkakas/uji.mjs perkakas/hasil-uji.mjs
node perkakas/regresi.mjs
node mesin/tools/code-manifest.mjs --check
HASIL=/tmp/artemis-gambar python3 perkakas/pratinjau.py
python3 perkakas/pratinjau.py --jendela --uji
bash perkakas/paket.sh
```

Rangkaian regresi menjalankan 21 kelompok uji mesin, antara lain penataan jendela, bahasa, tanggal, peluncur, bilah menu dan latar. Di Windows, pemuat modul mengubah jalur absolut menjadi URL berkas agar Node dapat membacanya.

Paket dan SHA256SUMS-pratinjau akan berada di `hasil`. Untuk membuat ulang aset, pasang `sharp` dengan `npm install --no-save --package-lock=false sharp`, kemudian jalankan `node perkakas/senja.cjs` dan `node perkakas/ikon.cjs` dari akar proyek. Rakit ulang setelah mengganti aset.

## Pemecahan masalah

| Gejala | Tindakan |
| --- | --- |
| Versi GLIBC tidak ditemukan | Gunakan jalur kompilasi dari repositori di komputer tujuan. |
| Tk tidak menemukan layar | Periksa DISPLAY dan jalankan di dalam sesi grafis. Tanpa layar, gunakan perintah HASIL. |
| XML Wayland tidak ditemukan | Periksa versi wayland-protocols dan lokasi direktori dengan pkg-config. |
| Peluncur atau aplikasi lambat | Pratinjau menyalin tampilan CPU sekitar setiap 80 milidetik. Tutup aplikasi yang berat. |
| Fitur jaringan, mesin virtual atau perangkat tidak tersedia | Sesi jendela tidak menyiapkan daemon sistem, perangkat khusus atau integrasi distribusi lengkap. |
| Pengaturan hilang setelah ditutup | Setiap sesi memakai direktori sementara yang baru. |

## Batas penggunaan

Kompositor versi uji menerima masukan melalui soket lokal khusus pengguna. Jangan memasangnya sebagai pengelola sesi utama. Profil sementara tidak mengisolasi akun dari sistem induk. Hindari menjalankan pemasang, mengubah partisi, atau memasukkan rahasia. Untuk menghapus pratinjau, tutup jendela lalu hapus direktori hasil ekstraksi yang sudah diperiksa.

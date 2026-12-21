<p align="center"><img src="panduan/logo.svg" width="108" alt="Lambang ArtemisOS"></p>
<h1 align="center">ArtemisOS</h1>
<p align="center">
  <a href="https://github.com/hairift/ArtemisOS/releases/tag/v0.1.0-beta"><img alt="Versi 0.1.0 beta" src="https://img.shields.io/badge/versi-0.1.0--beta-15635f"></a>
  <img alt="Linux AMD64" src="https://img.shields.io/badge/Linux-amd64-233d43">
  <a href="LICENSE"><img alt="Lisensi MIT" src="https://img.shields.io/badge/lisensi-MIT-b66a35"></a>
</p>

ArtemisOS adalah desktop Linux berbahasa Indonesia yang dikembangkan dari [LordOS](https://github.com/lordbasex/LordOS). Pada edisi **Selat Senja**, bilah menu mengikuti jendela aktif, peluncur menempatkan aplikasi di tepi bawah layar, dan penghitung waktu fokus tetap terlihat di sudut meja kerja.

![Desktop ArtemisOS dengan latar Selat Senja dan penghitung waktu fokus](panduan/desktop.png)

## Coba versi beta

[Unduh paket Linux AMD64 dan SHA256SUMS](https://github.com/hairift/ArtemisOS/releases/tag/v0.1.0-beta) · [Panduan penggunaan dan kompilasi](PANDUAN.md) · [Lisensi komponen](LISENSI.md)

Paket ini menjalankan kompositor asli dalam jendela uji di Linux dengan X11 atau XWayland. Program yang disertakan memerlukan glibc 2.43 atau lebih baru. Pada sistem lain, kompilasi ulang dari sumber. Belum tersedia media instalasi atau citra untuk mesin virtual.

Setelah memasang dependensi di [panduan](PANDUAN.md), buka terminal di direktori unduhan.

```bash
sha256sum -c SHA256SUMS
tar -xzf ArtemisOS-0.1.0-beta-linux-amd64.tar.gz
cd ArtemisOS-0.1.0-beta-linux-amd64
python3 perkakas/pratinjau.py --jendela
```

**Gunakan akun uji tanpa hak administrator.** Profil sementara dihapus saat jendela ditutup. Aplikasi tetap dapat mengakses sumber daya komputer sesuai izin akun. Hindari data penting dan kredensial asli.

## Menjelajahi desktop

- Klik **Mulai** untuk bekerja selama 25 menit. Jeda, lanjutkan, atau atur ulang sesuai kebutuhan. Klik kanan latar untuk menyembunyikan penghitung tanpa menghentikannya.
- Klik ikon empat kotak untuk mencari aplikasi. Seret ikon ke bilah bawah untuk menyematkannya.
- Buka **Berkas** untuk menelusuri folder. Gunakan **Pengaturan** untuk mengubah tampilan, ukuran ikon, dan posisi bilah.
- Ikon Pendar memakai garis gading dengan dasar berwarna. Plus Jakarta Sans digunakan untuk angka waktu dan menu, Inter untuk teks antarmuka, serta JetBrains Mono untuk terminal.

![Pengelola Berkas dari sesi uji ArtemisOS](panduan/berkas.png)

## Cakupan rilis

Versi 0.1.0-beta menggabungkan tema, ikon, latar, waktu fokus, dan alat pratinjau ArtemisOS dengan kompositor Wayland, SDK, serta aplikasi dari satu revisi LordOS. Sumber mesin diambil saat perakitan. Nama internal, lisensi, sebagian tampilan aplikasi dan bantuan bawaan masih mengikuti proyek asal. Dukungan perangkat fisik, layanan sistem, instalasi, dan seluruh aplikasi belum diuji menyeluruh.

Laporkan masalah di [pelacak masalah](https://github.com/hairift/ArtemisOS/issues) dengan versi Linux, langkah reproduksi, hasil yang diharapkan dan hasil aktual. Hapus informasi pribadi dari log dan gambar.

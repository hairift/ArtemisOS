<p align="center"><img src="panduan/logo.svg" width="108" alt="Lambang ArtemisOS"></p>
<h1 align="center">ArtemisOS</h1>
<p align="center">
  <a href="https://github.com/hairift/ArtemisOS/releases/tag/v0.3.1-beta"><img alt="Versi 0.3.1 beta" src="https://img.shields.io/badge/versi-0.3.1--beta-15635f"></a>
  <img alt="Linux AMD64 dan ARM64" src="https://img.shields.io/badge/Linux-amd64%20%7C%20arm64-233d43">
  <a href="LICENSE"><img alt="Lisensi MIT" src="https://img.shields.io/badge/lisensi-MIT-b66a35"></a>
</p>

ArtemisOS adalah desktop Linux berbahasa Indonesia berbasis Debian 13. Edisi **Rinjani** menghadirkan logo Nara, 43 ikon aplikasi dan sistem, folder bergambar, kalender mingguan dan pengatur waktu fokus.

![Hasil boot ISO AMD64 di QEMU dengan latar Rinjani dan Waktu fokus](panduan/langsung.png)

## Kode sumber

Kode kompositor tersedia langsung di [mesin/server/src/main.c](mesin/server/src/main.c). Buka [Makefile](mesin/server/Makefile) untuk melihat target kompilasinya. Sumber lain mencakup [aplikasi desktop](mesin/apps), [mesin antarmuka](mesin/runtime), [penulis citra dalam Rust](mesin/desktop/imager/core/src) dan [tema ArtemisOS](artemis). Lihat [panduan kompilasi](PANDUAN.md) untuk membangun dari satu klona.

<details>
<summary>Isi direktori mesin pada versi 0.3.1-beta</summary>

Direktori ini memuat 10.942 berkas termasuk pengujian, aset, pustaka dan dokumentasi. Jalankan `node perkakas/inventaris.mjs` untuk menghitung ulang dari indeks Git.

| Jenis berkas | Jumlah | Contoh |
| --- | ---: | --- |
| C | 1.327 | [Kompositor](mesin/server/src/main.c) |
| Header C dan C++ | 743 | [Pengelolaan fon](mesin/server/src/ui/fonts.h) |
| JavaScript, JSX dan MJS | 1.745 | [Maskot Nara](mesin/sdk/mascot.js) |
| Shell | 296 | [Perakitan media hulu](mesin/tools/iso/build.sh) |
| Python | 89 | [Perkakas](mesin/tools) |
| Rust | 9 | [Inti penulis citra](mesin/desktop/imager/core/src/lib.rs) |
| C++ | 1 | [Penskalaan gambar](mesin/server/src/upscale/upsgpu.cpp) |
| Go | 1 | [Pengujian pendamping](mesin/server/tests/companion/probe/main.go) |

</details>

## Memilih cara mencoba

[Unduh rilis beta](https://github.com/hairift/ArtemisOS/releases) · [Panduan media](MEDIA.md) · [Kompilasi dan pengujian](PANDUAN.md) · [Lisensi](LISENSI.md)

| Tujuan | Berkas yang digunakan |
| --- | --- |
| Membuka desktop dalam jendela Linux AMD64 | Arsip pratinjau `.tar.gz` |
| Menjalankan sistem langsung pada mesin virtual | ISO AMD64 atau ARM64 sesuai arsitektur |
| Mengimpor mesin virtual AMD64 | Arsip OVA berisi cakram langsung |
| Menguji pada Raspberry Pi 5 | Citra eksperimental `.img.xz` |

Pilih paket yang tersedia di halaman rilis. Periksa SHA-256 sebelum menjalankan media. Informasi versi, hasil uji dan batas setiap arsitektur tercantum di catatan rilis.

### Pratinjau dalam jendela

Gunakan Linux AMD64 dengan glibc 2.41 atau lebih baru, Python 3, Tk, Pillow, X11 atau XWayland dan pustaka di [panduan](PANDUAN.md). Unduh arsip pratinjau dan daftar periksanya ke direktori yang sama.

```bash
sha256sum -c SHA256SUMS-pratinjau
tar -xzf ArtemisOS-0.3.1-beta-linux-amd64.tar.gz
cd ArtemisOS-0.3.1-beta-linux-amd64
python3 perkakas/pratinjau.py --jendela
```

**Gunakan akun uji biasa.** Profil pratinjau sementara dihapus saat jendela ditutup. Aplikasi tetap dapat mengakses sumber daya komputer sesuai izin akun. Hindari data penting dan kredensial asli.

## Menjelajahi desktop

- Klik **Mulai** untuk bekerja selama 25 menit. Jeda, lanjutkan, atau atur ulang sesuai kebutuhan. Setelah pemberitahuan muncul, pilih **Rehat 5 mnt**. Klik tanggal untuk membuka Kalender. Klik kanan latar untuk menyembunyikan widget.
- Klik ikon empat kotak untuk mencari aplikasi. Seret ikon ke bilah bawah untuk menyematkannya.
- Buka **Berkas** untuk menelusuri folder. Gunakan **Pengaturan** untuk mengubah tampilan, ukuran ikon, dan posisi bilah.
- Folder khusus memiliki warna dan tanda sendiri. Plus Jakarta Sans digunakan untuk angka waktu dan menu, Inter untuk teks antarmuka, serta JetBrains Mono untuk terminal.

![Pengelola Berkas dari sesi uji ArtemisOS](panduan/berkas.png)

![Kalender lokal yang dibuka dari widget mingguan](panduan/kalender.png)

## Galeri edisi Rinjani

![Ikon aplikasi, sistem dan folder](panduan/ikon.png)

| Rinjani | Orbit |
| --- | --- |
| ![Rinjani](artemis/assets/rinjani-mini.jpg) | ![Orbit](artemis/assets/orbit-mini.jpg) |
| **Arus** | **Rona** |
| ![Arus](artemis/assets/arus-mini.jpg) | ![Rona](artemis/assets/rona-mini.jpg) |

Galeri memuat 28 pilihan bawaan. Empat latar baru beresolusi 3840 × 2160 melengkapi Selat Senja dan 23 latar dari koleksi mesin.

## Kenalan dengan Nara

ASCII Nara berukuran 35 kolom × 16 baris. [Gambar asli](mesin/assets/fastfetch/nara.txt) dan [konfigurasi Fastfetch](mesin/assets/fastfetch/config.jsonc) tersedia terpisah. Ketik `fastfetch` di Terminal media langsung untuk melihat Nara dalam seni ASCII bersama informasi sistem. Untuk pratinjau di dalam jendela, ikuti [panduan Fastfetch](PANDUAN.md#fastfetch).


<p align="center">
  <img src="mesin/assets/mascot/nara-sapa.png" width="150" alt="Nara menyapa">
  <img src="mesin/assets/mascot/nara-cari.png" width="150" alt="Nara mencari dengan kaca pembesar">
  <img src="mesin/assets/mascot/nara-jaga.png" width="150" alt="Nara membawa perisai">
  <img src="mesin/assets/mascot/nara-rayakan.png" width="150" alt="Nara merayakan keberhasilan">
</p>

![Hasil perintah fastfetch pada ISO AMD64 di QEMU](panduan/fastfetch.png)

Nara terinspirasi dari kubung Sunda. Bulan sabit keemasan di dahinya dan syal jingga mengambil warna matahari dalam Selat Senja. Buka **Bantuan → Selamat datang di ArtemisOS** untuk mengikuti tur bersama Nara.

![Nara dalam tur desktop ArtemisOS](panduan/nara.png)

## Bantuan dalam bahasa Indonesia

Buka **Bantuan** di bilah menu. Ada 46 artikel tentang penggunaan desktop, aplikasi dan perangkat. Ketik kata kunci seperti “fokus”, “berkas”, atau “pintasan” untuk menemukan langkah yang sesuai.

![Pencarian dan daftar topik dalam aplikasi Bantuan](panduan/bantuan.png)

## Hasil pengujian 0.3.1-beta

| Media | Pemeriksaan |
| --- | --- |
| [ISO AMD64 dan OVA](https://github.com/hairift/ArtemisOS/actions/runs/51047489656) | Boot ISO dan cakram VMDK di QEMU hingga [desktop](panduan/langsung.png). Isi VMDK dibandingkan dengan ISO. Fastfetch dijalankan di Terminal ISO. |
| [ISO ARM64](https://github.com/hairift/ArtemisOS/actions/runs/51047481539) | Boot UEFI hingga [desktop ARM64](panduan/arm64.png) di QEMU. |
| [Raspberry Pi 5](https://github.com/hairift/ArtemisOS/actions/runs/51047497534) | Pemeriksaan berkas awal, partisi, FAT dan ext4. Belum diuji di papan fisik. |
| [Pratinjau Linux](https://github.com/hairift/ArtemisOS/actions/workflows/pratinjau.yml) | Ekstraksi, pemeriksaan SHA-256 dan pembukaan jendela uji di Debian 13. |

## Cakupan rilis

ArtemisOS 0.3.1-beta menggunakan kompositor Wayland, SDK dan aplikasi dari [mesin hulu yang tercatat di atribusi](LISENSI.md). Sumber mesin mencakup 40 aplikasi bawaan. Media menyertakan [delapan program pendamping](MEDIA.md#komponen-desktop), termasuk layanan kalender lokal. Satu klona sudah mencakup [kompositor C](mesin/server/src), [aplikasi](mesin/apps), [SDK](mesin/sdk), [lingkungan eksekusi](mesin/runtime), [tema](mesin/themes), [perkakas](mesin/tools) dan [pengujian mesin](mesin/server/tests). Identitas pihak ketiga, penamaan internal serta sebagian teks dan tampilan aplikasi hulu tetap dipertahankan. Media langsung menjalankan sesi desktop minimal. Pemasangan permanen, integrasi semua layanan, dan kompatibilitas perangkat fisik belum diverifikasi.

Laporkan masalah di [pelacak masalah](https://github.com/hairift/ArtemisOS/issues) dengan versi Linux, langkah reproduksi, hasil yang diharapkan dan hasil aktual. Hapus informasi pribadi dari log dan gambar.

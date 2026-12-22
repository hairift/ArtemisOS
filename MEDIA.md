# Media langsung ArtemisOS

## Edisi Rinjani 0.3.0-beta

Di desktop, buka Terminal dan ketik `fastfetch` untuk melihat maskot Nara dan laporan perangkat. Paket DEB memasang konfigurasi global di `/etc/xdg/fastfetch/config.jsonc`. Konfigurasi pribadi dapat menggantikan tampilan ini.

## Memilih berkas

Gunakan halaman [Rilis](https://github.com/hairift/ArtemisOS/releases) sebagai daftar berkas yang tersedia. Pilih berkas sesuai prosesor dan cara memulai komputer. Akhiran `beta` menandai edisi pengujian. Jangan gunakan untuk menyimpan data pribadi atau sebagai sistem kerja utama.

| Format | Kegunaan |
| --- | --- |
| ISO AMD64 | DVD virtual komputer Intel atau AMD 64 bit. Gunakan mode BIOS untuk mengikuti pengujian QEMU. |
| ISO ARM64 | Mesin virtual AArch64 dengan perangkat grafis VirtIO dan perangkat tegar UEFI. |
| OVA | Mesin virtual AMD64 berisi salinan media langsung dalam cakram VMDK. |
| IMG.XZ Pi 5 | Citra khusus Raspberry Pi 5. Citra ini memakai partisi sistem yang dapat ditulis. |
| DEB | Komponen desktop untuk Debian 13 sesuai arsitektur yang tertera. Tidak mengatur sesi masuk, layanan sistem atau pemuat awal. |
| TSV | Daftar nama dan versi paket biner beserta paket sumbernya, dipisahkan oleh tab. |

## Komponen desktop

Paket DEB dan pratinjau menyertakan delapan program pendamping. Kompositor menjalankannya sesuai kebutuhan. Perakitan dilakukan melalui [daftar program dan dependensi](perkakas/pendamping.sh).

| Nama internal | Kegunaan |
| --- | --- |
| `maild` | Kalender lokal, surat, kontak dan pengingat |
| `vault` | Penyimpanan kata sandi |
| `fetch` | Permintaan data untuk fitur daring |
| `doc` | Pembacaan dokumen dan arsip |
| `media` | Pemrosesan gambar, audio dan video |
| `stream` | Pemutaran aliran media jaringan |
| `clean` | Analisis berkas untuk Pembersih |
| `oauthcb` | Penerimaan balasan masuk akun OAuth |

Kehadiran program tidak menjamin setiap perangkat, penyedia akun atau layanan jaringan didukung. Gunakan profil percobaan tanpa data penting.

## Memeriksa unduhan

Unduh berkas media dan daftar SHA256SUMS untuk arsitektur yang sama. Jalankan perintah berikut di folder unduhan. Ganti akhiran sesuai arsitektur yang dipilih.

```bash
sha256sum --ignore-missing -c SHA256SUMS-amd64
```

Pastikan baris dengan **nama berkas pilihan Anda** berakhir dengan OK. Jangan gunakan berkas dengan nilai berbeda. Daftar ini berguna untuk mendeteksi unduhan rusak. Rilis belum memiliki tanda tangan digital.

## Mencoba di mesin virtual

Siapkan 2 inti prosesor dan sedikitnya 3 GiB memori. Anda dapat menggunakan mesin kosong tanpa menghubungkan disk komputer induk. Contoh menjalankan ISO AMD64 di Linux dengan QEMU berikut tidak meneruskan jaringan atau disk komputer ke sistem tamu.

```bash
qemu-system-x86_64 -m 3072 -smp 2 -vga virtio -nic none -boot d \
  -cdrom ArtemisOS-0.3.0-beta-amd64.iso
```

Untuk OVA, gunakan menu impor mesin virtual pada aplikasi virtualisasi. Tinjau alokasi sumber daya dan nonaktifkan integrasi folder bersama selama uji coba. Untuk ARM64, gunakan QEMU AArch64 dengan mesin virt, UEFI, kartu virtio-gpu-pci dan papan ketik USB. Konfigurasi pengujian tersedia di [skrip boot](media/boot.py).

Pilih Selat Senja pada menu awal. Sesi membuka akun lokal **pengguna** secara otomatis. Coba ikon peluncur, menu Bantuan, Berkas dan pengatur waktu. ISO dan OVA memakai lapisan perubahan sementara. Tutup pekerjaan sebelum mematikan mesin virtual. Citra Raspberry Pi dapat menyimpan perubahan, maka gunakan kartu uji kosong dan simpan salinan data sebelumnya secara terpisah.

## Cakupan dan kendala

- Edisi langsung memakai perenderan prosesor dan akses layar KMS. Jika layar kosong, periksa jenis perangkat grafis virtual dan dukungan KMS.
- Sesi minimal ini menjalankan kompositor secara langsung. Pengelolaan pengguna, suara, perangkat tambahan, aplikasi terisolasi, jaringan, layanan administratif, pemasangan permanen dan pembaruan sistem belum divalidasi sebagai satu distribusi lengkap.
- Sebagian teks, identitas dan perilaku komponen hulu tetap mengikuti versi mesin. Pengaturan tampilan dan perubahan profil sesi uji dapat hilang setelah dimulai ulang.
- Catat arsitektur, ukuran memori, perangkat grafis, versi peranti virtualisasi dan langkah terakhir bila melaporkan kegagalan. Hindari membagikan informasi pribadi.

## Membangun ulang

Alur [Media langsung](.github/workflows/media.yml) berjalan secara manual dari GitHub Actions. Pilih cabang utama dan satu sasaran. Alur membaca sumber dari [mesin](mesin) dalam klona yang sama, membangun tema, mengompilasi kompositor, mengemas DEB dan menyiapkan sistem Debian 13 di dalam kontainer sementara.

Gunakan pelaksana sekali pakai untuk kompilasi media. Kontainer memakai hak istimewa untuk memasang sistem berkas sementara. Jalankan hanya dari sumber yang telah diperiksa. Paket Debian mengikuti repositori saat perakitan sehingga hasil berbeda waktu dapat memiliki versi berbeda. Periksa TSV untuk mengetahui versi yang digunakan.

Uji QEMU menyimpan gambar layar dan memeriksa keberadaan warna latar. Pada ISO AMD64, pengujian juga membuka pencarian dengan Super + Spasi, menjalankan Terminal, mengetik `fastfetch` dan menyimpan hasil untuk pemeriksaan visual. Uji OVA membandingkan isi VMDK dengan ISO lalu mencoba memulai cakram tersebut melalui QEMU. Pemeriksaan citra Pi memeriksa komponen awal, sistem berkas dan tabel partisi. Verifikasi pada perangkat fisik tetap diperlukan.

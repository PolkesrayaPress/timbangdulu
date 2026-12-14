# TIMBANG DULU 2.7.0

**Periksa biaya pinjaman dengan hasil usaha Anda**

TIMBANG DULU membantu pengguna membaca biaya satu atau dua tawaran pinjaman, menelusuri asal angka perhitungan, dan memperkirakan waktu pembayaran. Angka contoh adalah simulasi. Aplikasi tidak menawarkan pinjaman atau menentukan kelayakan kredit.

Dikembangkan oleh **Deddy Eko Heryanto, S.T.**

Paket ini memuat plugin WordPress **2.7.0**, tema WordPress **1.3.1**, aplikasi PWA, dan HTML satu berkas untuk penggunaan offline.

## Isi aplikasi

| Bagian | Fungsi |
| --- | --- |
| Mode cepat | Periksa biaya satu tawaran atau bandingkan dua tawaran. Biaya ditampilkan sebagai nilai jual kotor hasil usaha yang setara. |
| Analisis Lanjutan | Catat perkiraan uang masuk, biaya, dan jadwal pembayaran bulanan atau bertanggal hingga 12 bulan. |
| Profil usaha | Sawit memiliki dua pilihan harga contoh dari kelompok dan periode berbeda. Padi, karet, dan nelayan mempunyai rujukan tanpa harga bawaan. |
| Lembar Terang | Lihat rumus, angka yang dipakai, asal harga contoh, keterbatasan hasil, dan lembar yang dapat dicetak. |
| Periksa tawaran | Baca petunjuk dokumen dan catat pertanyaan untuk penyedia. Aplikasi tidak memeriksa izin penyedia secara otomatis. |
| Draf pengguna | Simpan isian atas pilihan pengguna di browser; unduh dan buka draf JSON untuk berpindah perangkat. |
| Penggunaan offline | Pasang PWA setelah berkasnya termuat lewat HTTPS, atau buka HTML satu berkas tanpa WordPress. |
| WordPress | Plugin menyediakan shortcode `[timbang_dulu]` dan `[timbang_dulu_lab]`; tema menyediakan beranda proyek. |

Panduan orang awam tersedia di aplikasi. Asal dan batas angka contoh dijelaskan dalam [daftar sumber harga](docs/DAFTAR_SUMBER_HARGA_2_7_0.md).

## Cara kerja

- Perhitungan berlangsung di browser dengan HTML, CSS, dan JavaScript. WordPress menyediakan halaman dan unduhan HTML offline.
- Draf tersimpan pada browser perangkat setelah pengguna memilih tombol simpan. Berkas draf JSON memuat angka tawaran dan perlu disimpan secara pribadi.
- Harga tidak diperbarui otomatis. Contoh sawit Rp3.428/kg berasal dari penetapan mitra swadaya Kalimantan Tengah, 16–30 September 2026. Contoh Rp3.085/kg dilaporkan untuk petani swadaya, 5–11 Oktober 2026. Keduanya berbeda kelompok dan periode.
- Tautan sumber dan rujukan OJK membutuhkan internet. Aplikasi tidak meminta NIK, PIN, OTP, atau nomor rekening.
- PWA menyimpan aset setelah kunjungan online berhasil. Halaman shortcode WordPress tidak otomatis tersedia offline. HTML satu berkas dapat dibuka langsung tanpa server.

## Struktur repositori

| Lokasi | Isi |
| --- | --- |
| `wordpress/wp-content/plugins/timbang-dulu/` | Plugin, PWA di `app/`, HTML satu berkas di `offline/` |
| `wordpress/wp-content/themes/timbang-dulu-theme/` | Tema WordPress |
| `docs/` | Instalasi, sumber harga, laporan pemeriksaan, dan baseline |
| `tools/build_packages.py` | Pembuat ulang ZIP plugin dan tema |

## Mengunggah ke GitHub

1. Buat repositori GitHub, misalnya `timbang-dulu`.
2. Ekstrak paket repositori. Unggah **seluruh isi folder `timbang-dulu-github/`** ke akar cabang `main`. Pastikan folder `wordpress`, `docs`, `tools`, serta `README.md` ikut terunggah.
3. Tentukan visibilitas repositori sebelum mengunggah. Jangan masukkan data pengguna, kredensial WordPress, `wp-config.php`, atau materi tanya jawab juri.

Repositori GitHub menyimpan kode. Pengunggahan ini tidak memasang plugin atau tema WordPress.

### Menampilkan aplikasi melalui GitHub Pages (opsional)

GitHub Pages dapat menayangkan HTML, CSS, dan JavaScript aplikasi di `wordpress/wp-content/plugins/timbang-dulu/app/`. GitHub Pages tidak menjalankan PHP, sehingga shortcode, tema WordPress, dan endpoint unduhan plugin tidak berfungsi di sana.

1. Di repositori, buka **Settings > Pages**. Pilih **Deploy from a branch**, cabang `main`, folder `/ (root)`, lalu simpan. Lihat [panduan resmi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. Setelah publikasi berhasil, buka alamat dengan pola `https://NAMA-AKUN.github.io/NAMA-REPOSITORI/wordpress/wp-content/plugins/timbang-dulu/app/`. Ganti nama akun dan repositori dengan milik Anda, lalu periksa alamat nyata di halaman Pages.
3. Buka aplikasi saat online sebelum menguji PWA dan mode offline pada perangkat target. Halaman Pages tersedia untuk publik walaupun repositorinya privat pada paket akun yang mendukung. Lihat [penjelasan HTTPS dan visibilitas Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

Alamat tersebut merupakan pola untuk repositori proyek. Publikasi dan fungsi PWA pada alamat GitHub Pages belum diuji dalam paket ini.

## Memasang di WordPress

Syarat pada header sumber: **WordPress 6.0+** dan **PHP 7.4+**. Dari akar repositori jalankan:

```bash
python3 tools/build_packages.py
```

Perintah membuat `dist/timbang-dulu-wordpress-2.7.0.zip` dan `dist/timbang-dulu-theme-1.3.1.zip`. Unggah plugin di dasbor WordPress dan buat halaman dengan `[timbang_dulu]`. Tema dapat dipasang bila beranda TIMBANG DULU diperlukan; plugin tetap bisa digunakan pada tema lain.

Jika plugin TIMBANG DULU LAB lama aktif, uji draf dan shortcode lama sebelum menonaktifkannya. Ikuti [panduan instalasi dan pemulihan](docs/INSTALL.md).

## Jangan unggah

- `wp-config.php`, `.env`, kata sandi, kunci API, atau kode akses.
- Draf JSON dan catatan angka pinjaman pengguna.
- Materi tanya jawab juri, dokumen internal, dan arsip lama tanpa peninjauan hak serta privasi.

## Dokumen lain

| File | Isi |
| --- | --- |
| [INSTALL.md](docs/INSTALL.md) | Instalasi WordPress, pemeriksaan perangkat, pemulihan |
| [TEST_REPORT.md](docs/TEST_REPORT.md) | Pemeriksaan yang dijalankan dan yang belum dijalankan |
| [DAFTAR_SUMBER_HARGA_2_7_0.md](docs/DAFTAR_SUMBER_HARGA_2_7_0.md) | Asal dan batas harga contoh |
| [PANDUAN_PEMBARUAN_2_7_0.md](docs/PANDUAN_PEMBARUAN_2_7_0.md) | Rincian versi produk 2.7.0 |
| [SOURCE_BASELINE.json](docs/SOURCE_BASELINE.json) | Hash setiap berkas produk dari ZIP sumber |
| [CHANGELOG.md](CHANGELOG.md) | Catatan konversi repositori |
| [TIMBANG_DULU_PROJECT_STATE.md](TIMBANG_DULU_PROJECT_STATE.md) | Keputusan, scope, dan pekerjaan tersisa |

## Mengubah aplikasi

Ubah berkas sumber di folder plugin atau tema. Sesudahnya sinkronkan versi pada header dan aset PWA, jalankan ulang pemeriksaan, lalu buat ZIP baru dengan `python3 tools/build_packages.py`. HTML offline merupakan berkas tersendiri. Perubahan pada `app/` tidak otomatis mengubah HTML tersebut; cocokkan kembali fitur dan versinya sebelum distribusi.

## Lisensi dan batas penggunaan

Header plugin dan tema asal menyatakan **GPLv2 atau versi lebih baru**. Salinan teks GPLv2 tersedia dalam [LICENSE](LICENSE). Hak atas bahan presentasi di luar kode belum dinilai untuk repositori ini.

TIMBANG DULU adalah alat bantu literasi keuangan. Hasilnya tidak menjamin harga panen, nilai uang yang diterima, kemampuan membayar, atau legalitas penyedia pinjaman. Gunakan angka transaksi dan dokumen tawaran yang benar, serta periksa penyedia melalui kanal resmi sebelum memutuskan.


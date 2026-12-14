# Instalasi dan pemulihan

## Persiapan

- Cadangkan basis data, folder plugin dan tema yang aktif, serta berkas tema yang pernah disunting langsung.
- Periksa versi WordPress dan PHP terhadap syarat pada header sumber: WordPress 6.0+ dan PHP 7.4+.
- Uji pembaruan pada salinan atau staging. Pastikan URL dan HTTPS tersedia untuk pengujian PWA.

## Membangun dan memasang

Jalankan `python3 tools/build_packages.py` dari akar repositori. Hasilnya `dist/timbang-dulu-wordpress-2.7.0.zip` dan `dist/timbang-dulu-theme-1.3.1.zip`.

Di dasbor WordPress, unggah ZIP plugin melalui **Plugin > Tambah Plugin > Unggah Plugin**. Perbarui plugin yang ada jika ditawarkan. Jika beranda proyek dibutuhkan, unggah ZIP tema melalui **Tampilan > Tema > Tambah Baru > Unggah Tema**, lalu aktifkan tema setelah memeriksa dampaknya pada situs uji. Plugin tetap dapat digunakan bersama tema lain melalui shortcode `[timbang_dulu]`.

Jika plugin TIMBANG DULU LAB lama masih aktif, uji plugin baru dan draf lama lebih dahulu. Sesudah itu nonaktifkan plugin lama agar shortcode `[timbang_dulu_lab]` memakai mode lanjutan dari plugin gabungan. Jangan menghapus data atau ikon PWA lama sebelum memeriksa kebutuhan pengguna.

## Pemeriksaan setelah pemasangan

1. Buka **Pengaturan > TIMBANG DULU** dan periksa indikator HTML aplikasi, manifest, service worker, HTML offline, serta HTTPS.
2. Buka halaman shortcode dan aplikasi mandiri. Periksa pilihan satu atau dua tawaran, mode cepat dan lanjutan, Lembar Terang, serta rujukan harga.
3. Uji harga contoh Rp3.428/kg dan Rp3.085/kg. Pada biaya Rp1.200.000, hasil pembulatan kira-kira 350 kg dan 389 kg; setelah harga diubah ke Rp3.000/kg, hasilnya 400 kg. Angka adalah fixture perhitungan, bukan harga saat ini.
4. Simpan dan buka draf uji di browser, lalu uji cetak dan ekspor/impor JSON dengan data rekaan.
5. Buka aplikasi mandiri saat online pada HTTPS, lalu periksa pemasangan dan buka ulang offline. HTML satu file dapat diuji dengan membuka berkas lokal saat koneksi diputus.
6. Periksa log PHP dan tampilan desktop maupun ponsel. Jangan menganggap pemeriksaan lokal dalam repositori sebagai uji situs.

## Pemulihan

Jika fungsi penting gagal, hentikan pembaruan dan pulihkan folder plugin/tema dari cadangan versi sebelumnya. Pulihkan basis data hanya bila perubahan data benar-benar terjadi dan cadangan yang sesuai tersedia. Periksa draf lokal di perangkat sebelum membersihkan cache atau menghapus aplikasi PWA lama. Berkas HTML offline lama harus diganti secara manual pada setiap perangkat.


=== TIMBANG DULU ===
Tags: literasi-keuangan, inklusi-keuangan, kalkulator, petani, pwa
Requires at least: 6.0
Requires PHP: 7.4
Stable tag: 2.7.0
License: GPLv2 or later

TIMBANG DULU 2.7.0 membantu memeriksa biaya satu tawaran atau membandingkan dua tawaran pinjaman dengan hasil usaha. Plugin menyediakan aplikasi PWA dan unduhan HTML satu file untuk penggunaan tanpa internet. Dua contoh harga sawit yang dibedakan menurut kelompok dan periode, rujukan untuk padi, karet, serta nelayan, dan sumber angka pada Lembar Terang membantu pengguna membaca hasil. Aplikasi ini bukan pemberi pinjaman atau penilai kelayakan kredit.

== Pemasangan dan pembaruan ==
1. Simpan salinan plugin yang saat ini terpasang sebelum memperbarui.
2. Di Dasbor WordPress, buka Plugin > Tambah Plugin > Unggah Plugin. Pilih ZIP dengan folder akar timbang-dulu dan perbarui plugin TIMBANG DULU yang sudah ada.
3. Halaman dengan [timbang_dulu] tetap membuka mode cepat. Mode Analisis Lanjutan tersedia dari tombol di dalam aplikasi.
4. Jika plugin TIMBANG DULU LAB lama masih aktif, uji aplikasi baru lebih dahulu. Setelah itu nonaktifkan plugin LAB lama agar [timbang_dulu_lab] membuka mode lanjutan dari plugin gabungan. Jangan hapus plugin lama sebelum draf dan ikon PWA lama diperiksa.
5. Buka Pengaturan > TIMBANG DULU untuk tautan kedua mode, unduhan HTML offline, dan pemeriksaan versi paket. Gunakan tema 1.3.1 untuk rujukan harga pada beranda.

== Dua mode, satu perhitungan ==
* Mode cepat: tampilan ringkas dengan profil sawit sebagai awal; pemeriksaan satu tawaran atau perbandingan dua tawaran dan Lembar Terang. Profil usaha lain dapat dipilih bila pengguna membutuhkannya, dengan penanda prototipe.
* Analisis Lanjutan: profil sawit, padi, karet, dan nelayan; uji jadwal hasil dan pembayaran per bulan atau tanggal, hingga 12 bulan.
* Angka yang diubah dihitung ulang langsung pada kedua mode. Harga dan nilai jual awal merupakan contoh, bukan harga terkini.
* Pilihan Coba contoh mempertahankan penanda simulasi, termasuk bila angkanya diubah. Pilihan Pakai angka saya mengosongkan harga dan rincian tawaran agar angka contoh tidak tercampur, lalu memulai dari satu tawaran.
* Bagian Dari mana hasil ini? menunjukkan rumus dan angka yang membentuk biaya serta satuan setara untuk setiap tawaran.
* Tautan POJK 22/2023 membuka halaman regulasi resmi OJK saat tersedia koneksi internet. Tautan ini tidak menunjukkan dukungan atau pengesahan OJK.
* Penjaga perbandingan menandai perbedaan pokok, tenor, atau pola bayar.
* Panduan menunjukkan tempat mencari angka dalam dokumen tawaran. Centang biaya dan jadwal menghasilkan catatan yang perlu dipastikan, tanpa mengubah rumus.
* Draf, termasuk isian yang belum lengkap, disimpan hanya setelah tombol Simpan di browser ditekan dan tetap berada di browser perangkat tersebut. Hasil tidak ditampilkan sampai angka lengkap dan valid.
* Draf dapat diunduh sebagai berkas JSON dan dibuka pada perangkat lain. Pembukaan berkas meminta persetujuan sebelum mengganti isian yang tampil dan tidak otomatis menimpa draf browser.
* Draf dari versi utama atau LAB lama dapat diimpor secara eksplisit pada browser dan domain yang sama. Impor tidak menghapus draf lama atau otomatis menyimpan draf baru.
* Lembar Terang dapat dicetak atau disimpan sebagai PDF dari browser.
* Aplikasi mandiri dapat dipasang sebagai PWA melalui HTTPS pada browser yang mendukung, dan dibuka offline setelah kunjungan online pertama berhasil memasang berkas aplikasi.

== Batas penggunaan ==
* Berkas HTML offline adalah salinan aplikasi dari versi plugin yang sama. Simpan dan buka langsung di browser modern; tautan sumber dan kanal OJK hanya tersedia saat online. Isian browser PWA tidak otomatis ikut ke berkas offline. Pindahkan lewat berkas isian JSON bila perlu.
* Profil padi, karet, dan nelayan masih prototipe dan belum divalidasi bersama pengguna lapangan.
* Harga TBS sawit Rp3.428/kg pada contoh awal adalah pembulatan penetapan mitra swadaya Kalteng, 100% tenera, 16–30 September 2026; InfoSAWIT mengutip berita acara. Contoh pembanding Rp3.085/kg untuk petani swadaya Kalteng, 5–11 Oktober 2026, dikutip SawitSetara dari pemeringkatan APKASINDO. Dokumen ranking asli belum diperiksa terpisah. Keduanya bukan harga transaksi pengguna atau harga hari ini.
* Contoh sawit berbeda kelompok dan periode. Selisih harga keduanya tidak membuktikan harga naik atau turun. Padi, karet, dan nelayan memiliki tautan pembanding resmi, tetapi tanpa harga contoh otomatis.
* Jadwal kas adalah simulasi berdasarkan angka yang dimasukkan pengguna; tidak membuktikan kemampuan bayar sesungguhnya.
* Tidak ada sambungan harga langsung, daftar produk bank, pengajuan kredit, pemeriksaan izin otomatis, atau integrasi rekening.
* Plugin tidak meminta NIK, PIN, OTP, atau nomor rekening. Draf tidak dikirim ke server WordPress.
* Berkas draf unduhan memuat angka tawaran. Simpan secara pribadi dan periksa pengaturan sinkronisasi berkas pada perangkat Anda.
* Halaman WordPress yang berisi shortcode tidak otomatis dapat dibuka offline. Untuk offline, gunakan alamat aplikasi mandiri dari Pengaturan > TIMBANG DULU.
* PWA LAB lama memiliki ikon dan identitas sendiri. Ikon itu tidak otomatis berubah menjadi PWA gabungan. Setelah memeriksa draf, pasang aplikasi gabungan dari alamat utamanya dan hapus ikon LAB lama secara manual bila tidak diperlukan.

== Changelog ==
= 2.7.0 =
Membedakan contoh penetapan mitra swadaya dan laporan harga petani swadaya Kalteng; menampilkan pilihan contoh dan asal angka pada Lembar Terang. Menambah rujukan padi, karet, dan nelayan pada aplikasi, termasuk versi HTML offline, serta tautan sumber pada tema. Isian harga pengguna dan rumus tetap bekerja tanpa internet.

= 2.6.0 =
Unduhan HTML offline satu file langsung dari WordPress; pemeriksaan versi dan berkas di admin; sumber dan tanggal angka contoh terlihat di dekat nilai jual; bantuan singkat untuk satu tawaran, cicilan berubah, dan cetak. Perhitungan serta format draf tidak diubah.

= 2.5.0 =
Ringkasan hasil dalam bahasa sederhana; cicilan yang berbeda tiap bulan dan pelunasan akhir tambahan; pertanyaan dokumen yang menyesuaikan centang pengguna; kalender bayar sederhana pada Analisis Lanjutan; pilihan teks besar yang tersimpan di perangkat. Draf 2.4.0 tetap dapat dibuka.

= 2.4.0 =
Pengguna dapat memeriksa satu tawaran tanpa mengisi tawaran B, memasukkan cicilan tetap per bulan agar total dihitung otomatis, serta mengosongkan simulasi harga turun. Lembar cetak dan Analisis Lanjutan mengikuti tawaran yang aktif. Draf dan berkas isian versi sebelumnya tetap dapat dibuka.

= 2.2.0 =
Pilihan sumber angka contoh atau isian pribadi, penjelasan perhitungan per tawaran, penanda simulasi pada Lembar Terang, dan tautan POJK 22/2023. Status pilihan ikut disimpan dalam draf dan berkas ekspor baru; draf versi lama tetap dapat dibuka.

= 2.1.3 =
Merapikan posisi kolom Lama (bulan) dan Cara membayar agar label serta isian sejajar pada kedua tawaran. Perhitungan dan penyimpanan tidak berubah.

= 2.1.2 =
Memperjelas judul, petunjuk pengisian, istilah biaya dan pembayaran, pesan simpanan, serta penjelasan batas hasil. Teks kini mencakup sawit, padi, karet, dan nelayan. Rumus dan penyimpanan data tidak diubah.

= 2.1.1 =
Memperbaiki tombol Mode cepat dan Analisis lanjutan saat halaman lama bertemu berkas program baru setelah pembaruan. Berkas tampilan dan program diberi penanda versi agar cache PWA lama tidak dipakai untuk versi baru. Jika program gagal dimuat, aplikasi menampilkan pesan bahwa perhitungan belum siap.

= 2.1.0 =
Panduan menyalin angka tawaran dari dokumen, catatan biaya dan jadwal yang belum dipastikan, penanda kesalahan isian, serta ekspor/impor berkas draf JSON antarperangkat. Impor berkas memerlukan persetujuan sebelum mengganti isian; draf browser tidak diubah otomatis.

= 2.0.1 =
Memberi jalur alternatif Kontak OJK 157 ketika FIND tidak tersedia, tanpa mengubah perhitungan.

= 2.0.0 =
Satu plugin/PWA dengan mode cepat dan Analisis Lanjutan, mesin hitung bersama, kompatibilitas shortcode LAB setelah plugin lama dinonaktifkan, serta impor draf lama atas pilihan pengguna.

= 1.2.0 =
Tombol pemasangan, petunjuk iPhone, pemberitahuan pembaruan, dan cache offline terbatas pada berkas aplikasi.

# TIMBANG DULU: pembaruan sumber harga

Paket ini berisi plugin **2.7.0**, tema **1.3.1**, dan satu HTML offline dari kode aplikasi yang sama. Paket dibuat untuk pemasangan manual di WordPress; berkas lokal ini belum mengubah situs Anda.

## Perubahan

1. Profil sawit kini diberi nama **Sawit** agar tidak menyamakan petani swadaya dengan mitra swadaya.
2. Dalam **Coba contoh**, tersedia dua tombol harga Kalimantan Tengah: penetapan mitra swadaya Rp3.428/kg (September 2026, InfoSAWIT) dan angka petani swadaya Rp3.085/kg (5–11 Oktober 2026, SawitSetara mengutip APKASINDO). Kategori dan periode dijelaskan di bawah kolom harga.
3. Memilih contoh lain langsung menghitung ulang seluruh hasil. Mengubah harga secara manual menghilangkan label sumber contoh agar angka pengguna tidak salah diatribusikan ke laporan.
4. **Lembar Terang** mencatat asal harga yang dipakai, termasuk keterbatasan dokumen APKASINDO asli.
5. Profil padi, karet, dan nelayan memuat rujukan yang sesuai tanpa harga bawaan. Tema WordPress menampilkan sumber yang sama. Perhitungan dapat dilakukan offline; tautan sumber memerlukan internet.

Rincian sumber dan batas pemakaiannya terdapat dalam `DAFTAR_SUMBER_HARGA_2_7_0.md`.

## Cara memasang

1. Simpan salinan ZIP plugin dan tema yang sedang aktif. Jika pernah mengubah tema langsung di WordPress, simpan pula berkas perubahan tersebut.
2. Di **Plugin → Tambah Plugin → Unggah Plugin**, pilih `timbang-dulu-wordpress-2.7.0.zip` dan ganti plugin TIMBANG DULU yang lama.
3. Di **Tampilan → Tema → Tambah Baru → Unggah Tema**, pilih `timbang-dulu-theme-1.3.1.zip` dan ganti tema lama.
4. Buka **Pengaturan → TIMBANG DULU**. Periksa versi aplikasi, manifest PWA, service worker, dan HTML offline.
5. Buka aplikasi saat online. Jika PWA menawarkan **Muat versi baru**, gunakan setelah menyimpan atau mencetak isian. Periksa angka awal 350 kg, pilih contoh petani swadaya dan periksa hasilnya menjadi sekitar 389 kg. Ubah harga menjadi Rp3.000 dan periksa hasilnya menjadi 400 kg.
6. Unduh HTML offline yang baru, putuskan koneksi, lalu uji kedua tombol contoh dan perubahan angka. Berkas HTML lama yang sudah Anda simpan tidak memperbarui dirinya sendiri.

## Batas verifikasi

Pemeriksaan lokal mencakup pilihan harga, perhitungan, sumber pada Lembar Terang, profil komoditas, tampilan ponsel, PWA offline, HTML satu file, dan keutuhan ZIP. Pemeriksaan ini belum membuktikan pemasangan pada situs WordPress Anda atau pembaruan PWA pada setiap ponsel. Dokumen ranking APKASINDO asli belum tersedia; sumber yang ditampilkan untuk Rp3.085/kg adalah artikel SawitSetara.

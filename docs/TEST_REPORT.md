# Laporan pemeriksaan konversi

Tanggal: 14 Desember 2026. Lingkungan lokal: Python 3.12.16, Node.js 24.24.0, Git 2.56.1. Kandidat: direktori repositori dalam paket pengiriman; sumber terkunci pada `SOURCE_BASELINE.json` SHA-256 `714d37d7463f95a50c71a126b5db6442a463810666df17963e8ee4fe67a3f0eb`. Nilai hash mengidentifikasi berkas, bukan membuktikan asal tepercaya atau fungsi aplikasi.

| ID | Kriteria | Metode dan hasil aktual | Status |
| --- | --- | --- | --- |
| AC-01 | Semua berkas plugin dan tema cocok dengan dua ZIP sumber | Perbandingan SHA-256 tiap berkas, 27 dari 27 sama. HTML offline pada plugin juga sama byte demi byte dengan berkas tersendiri. | PASS |
| AC-02 | ZIP instalasi yang dibangun memiliki root tepat dan isi identik | `python3 tools/build_packages.py`; kedua ZIP memiliki daftar anggota dan byte tiap anggota sama dengan ZIP asal; `ZipFile.testzip()` tanpa kesalahan. | PASS |
| AC-03 | JavaScript yang ada dapat diparse | `node --check` untuk `app.js`, `pwa.js`, `sw.js`, dan `embed.js`; semua keluar dengan kode 0. | PASS |
| AC-04 | Kode dan dokumen yang dipilih tidak menunjukkan pola kredensial umum | Pencarian regex lokal untuk private key, pola password/API key dan dua bentuk token; tidak ada kecocokan. Pemeriksaan ini terbatas, bukan audit keamanan. | STATIC |
| AC-07 | README hasil revisi menunjuk berkas yang tersedia | Sepuluh tautan lokal pada `README.md` diperiksa terhadap berkas repositori; semuanya tersedia. Pemeriksaan teks juga tidak menemukan em dash. | PASS |
| AC-05 | PHP dapat diparse dan plugin/tema dapat diaktifkan | PHP CLI dan instalasi WordPress tidak tersedia pada lingkungan uji ini. | NOT_RUN |
| AC-06 | Perhitungan, PWA offline, dan tampilan berfungsi pada situs uji/perangkat akhir | Tidak tersedia situs WordPress dan perangkat target pada batch konversi. | NOT_RUN |

Hash ZIP instalasi yang dibangun: plugin `3d3ea9aaef8efbee2f05e12c0021c7d540281a42ee22ec9b412d0aaeafd03893`, tema `ee7bde08e4d4bd5c4af7f8fc3c4391fcda6784f2c3756e2995e813c72c2058b1`. Hash berbeda dari ZIP asal karena kemasan ZIP dibuat ulang; daftar anggota dan isi anggota sama. ZIP ini adalah hasil lokal di `dist/` dan tidak dilacak dalam repositori.

Pemeriksaan instalasi, draf, domain keuangan dan perangkat akhir tetap diperlukan sebelum menyatakan rilis stabil atau menggunakan versi ini di produksi. Klaim uji dari dokumen paket presentasi tidak dipromosikan menjadi PASS pada kandidat repositori ini.


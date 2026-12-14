# Checkpoint proyek TIMBANG DULU

Tanggal: 14 Desember 2026. Pekerjaan: menyusun repositori GitHub dari paket produk yang disediakan, tanpa mengubah kode aplikasi. Status: **kandidat repositori siap diunggah**, bukan verifikasi runtime WordPress atau izin deployment.

Pembaruan dokumentasi: README ditata menurut pola README SANTAP 6.10.0 yang dibaca dari paket sumber milik pengguna. Jalur GitHub Pages dan WordPress dijelaskan terpisah. File produk dan baseline tetap sama; perilaku situs nyata masih perlu diuji.

## Baseline

| Sumber | Versi | SHA-256 |
| --- | --- | --- |
| `timbang-dulu-wordpress-2.7.0.zip` | Plugin 2.7.0 | `5f619144741e02313aba309e740b0b29e4f48b0c9da6dbea302e8d605419b094` |
| `timbang-dulu-theme-1.3.1.zip` | Tema 1.3.1 | `988b5de8f86add495eca1509e0e2e925554cdc9677d00ae4f0209b956c8c54eb` |
| `TIMBANG_DULU_2_7_0_Offline_Satu_File.html` | Offline 2.7.0 | `dcd94ac3cf127e331eb134ded7145f80d5db769a8d1d40514cd6155f7cd9114f` |

Ketiga berkas tersebut juga muncul dengan byte identik dalam paket presentasi `TIMBANG_DULU_FINAL_FII_2026_LENGKAP_SIAP_PRESENTASI(1).zip` SHA-256 `371dc4bd93012d5b6ce82622c749d9d3322833d01654bcac08317260a55eaf29`. Inventaris arsip diperiksa sebelum ekstraksi, CRC lolos. Daftar hash per berkas ada di `docs/SOURCE_BASELINE.json`.

## Kontrak batch

- AC-01: kode plugin, tema dan HTML offline sama byte dengan baseline.
- AC-02: sumber dapat dibangun kembali menjadi ZIP instalasi WordPress yang anggotanya sama dengan baseline.
- AC-03: skrip JS yang disalin dapat diparse.
- AC-04: hindari materi tanya jawab privat, arsip lama, kredensial, dan dokumen aturan lomba.
- AC-05/06: PHP, pemasangan WordPress, perilaku browser dan validasi domain dicatat apa adanya jika belum diuji.

Scope perubahan: struktur repositori, dokumen proyek, lisensi kode sesuai metadata asal dan alat pembangun paket. File produk hanya dipindah, tanpa patch. Keputusan penataan: plugin dan tema di `wordpress/wp-content/`; HTML offline tetap pada path asli di dalam plugin agar endpoint unduh WordPress tidak rusak. Paket presentasi dan tanya jawab juri tidak termasuk. Keputusan ini dapat dibalik dengan menambah folder dokumentasi terpisah sesudah memeriksa hak dan privasinya.

## Bukti, risiko, langkah lanjut

Lihat `docs/TEST_REPORT.md`. Pemeriksaan byte, kemasan dan sintaks JS PASS; pencarian pola rahasia STATIC. PHP lint, aktivasi, uji browser/PWA dan validasi harga/domain NOT_RUN. Tidak ada perubahan data atau situs. Risiko utama adalah perbedaan perilaku pada WordPress/PHP sebenarnya dan materi domain yang belum ditelaah otoritas terkait. Selanjutnya unggah folder sebagai repositori pilihan pemilik, lalu jalankan uji staging dari `docs/INSTALL.md`. Jika uji gagal, pulihkan ZIP plugin/tema asal yang telah dicadangkan dan draf perangkat pengguna.


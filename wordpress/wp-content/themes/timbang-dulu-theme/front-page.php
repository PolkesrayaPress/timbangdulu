<?php get_header(); ?>
<main id="konten" class="site-main">
  <section class="hero site-width" aria-labelledby="hero-title">
    <p class="hero-kicker">Untuk sawit, padi, karet, dan nelayan</p>
    <h1 id="hero-title">Periksa biaya pinjaman dengan ukuran hasil usaha Anda.</h1>
    <p class="hero-lead">Lihat biaya satu atau dua tawaran dalam kilogram hasil panen atau setara perjalanan melaut. Jika perlu, periksa juga waktu uang masuk dan jadwal pembayaran.</p>
    <p class="hero-note">Angka awal sawit hanya contoh historis, bukan harga hari ini. Gunakan nilai jual dan rincian tawaran Anda sendiri.</p>
    <?php if (function_exists('timbang_dulu_app_url')) : ?><p class="hero-install"><a href="<?php echo esc_url(timbang_dulu_app_url()); ?>">Buka aplikasi untuk dipasang di ponsel</a></p><?php endif; ?>
  </section>
  <?php if (function_exists('timbang_dulu_app_url') && function_exists('timbang_dulu_offline_url')) : ?>
  <section class="choose-path site-width" aria-labelledby="choose-path-title">
    <h2 id="choose-path-title">Pilih cara yang sesuai</h2>
    <div class="path-grid">
      <a class="path-card" href="#aplikasi"><span>01 · DI HALAMAN INI</span><strong>Bandingkan sekarang</strong><small>Isi satu atau dua tawaran dan lihat biaya dalam satuan hasil usaha.</small></a>
      <a class="path-card" href="<?php echo esc_url(timbang_dulu_app_url('lab')); ?>"><span>02 · LEBIH RINCI</span><strong>Periksa jadwal</strong><small>Lihat perkiraan waktu uang masuk dan pembayaran pada Analisis Lanjutan.</small></a>
      <a class="path-card" href="<?php echo esc_url(timbang_dulu_offline_url()); ?>"><span>03 · TANPA INTERNET</span><strong>Unduh satu berkas HTML</strong><small>Salin ke perangkat lain dan buka langsung di browser. Tautan sumber perlu internet.</small></a>
    </div>
  </section>
  <?php endif; ?>
  <section id="aplikasi" class="app-wrap site-width" aria-label="Aplikasi pembanding">
    <div class="app-frame">
      <?php if (shortcode_exists('timbang_dulu')) : ?>
        <?php echo do_shortcode('[timbang_dulu]'); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Shortcode output escapes its own URLs. ?>
      <?php else : ?>
        <div class="app-missing"><h2>Aplikasi belum tersedia</h2><p>Pengelola situs perlu mengaktifkan plugin TIMBANG DULU agar alat perbandingan tampil di sini.</p></div>
      <?php endif; ?>
    </div>
  </section>
  <section id="cara-kerja" class="info-section" aria-labelledby="cara-title"><div class="site-width">
    <h2 id="cara-title" class="section-heading">Cara memakai TIMBANG DULU</h2>
    <p class="section-lead">Mulai dari satu tawaran atau bandingkan dua tawaran. Jika perlu, buka Analisis Lanjutan untuk melihat perkiraan uang masuk dan waktu pembayaran. Hasilnya adalah bahan bertanya, bukan keputusan otomatis.</p>
    <div class="info-grid">
      <article class="info-card"><span class="num">1</span><h3>Pilih usaha dan isi nilai jual</h3><p>Pilih sawit, padi, karet, atau nelayan. Masukkan harga per kilogram atau nilai jual per perjalanan yang benar-benar Anda terima.</p></article>
      <article class="info-card"><span class="num">2</span><h3>Salin satu atau dua tawaran</h3><p>Isi uang yang diterima, semua pembayaran, biaya lain, lama pinjaman, dan cara membayar dari dokumen tawaran.</p></article>
      <article class="info-card"><span class="num">3</span><h3>Lihat hasil dan jadwal</h3><p>Bandingkan biayanya di Mode cepat. Buka Analisis Lanjutan untuk memeriksa jadwal, lalu cetak Lembar Terang sebagai catatan.</p></article>
    </div>
  </div></section>
  <?php if (function_exists('timbang_dulu_help_url')) : ?>
  <section class="help-paths" aria-labelledby="help-paths-title"><div class="site-width">
    <h2 id="help-paths-title" class="section-heading">Mulai dari kebutuhan Anda</h2>
    <p class="section-lead">Pilih petunjuk singkat. Angka contoh di aplikasi bukan rincian tawaran Anda.</p>
    <div class="info-grid">
      <article class="info-card"><h3>Saya punya satu tawaran</h3><p>Periksa biaya tanpa harus mencari tawaran pembanding.</p><a href="<?php echo esc_url(timbang_dulu_help_url('one')); ?>">Buka petunjuk satu tawaran</a></article>
      <article class="info-card"><h3>Cicilan berubah tiap bulan</h3><p>Salin pembayaran tiap bulan dari jadwal tertulis.</p><a href="<?php echo esc_url(timbang_dulu_help_url('variable')); ?>">Buka petunjuk cicilan</a></article>
      <article class="info-card"><h3>Saya ingin mencetak hasil</h3><p>Periksa angka lebih dulu, lalu cetak Lembar Terang.</p><a href="<?php echo esc_url(timbang_dulu_help_url('print')); ?>">Buka petunjuk cetak</a></article>
    </div>
  </div></section>
  <?php endif; ?>
  <section id="sumber" class="sources site-width" aria-labelledby="sumber-title">
    <h2 id="sumber-title">Sumber data dan hal yang perlu diketahui</h2>
    <ul>
      <li><a href="https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/Hasil-SNLIK-Tahun-2026.aspx" target="_blank" rel="noopener noreferrer">Hasil SNLIK 2026 dari OJK, LPS, dan BPS</a> menjelaskan kondisi literasi dan akses keuangan di Indonesia. Angkanya bukan hasil survei pengguna TIMBANG DULU atau petani Kalimantan Tengah.</li>
      <li><strong>Sawit.</strong> <a href="https://kalimantan.infosawit.com/2026/10/09/harga-tbs-sawit-kalteng-turun-pelemahan-cpo-dan-kernel-tekan-pendapatan-pekebun/" target="_blank" rel="noopener noreferrer">InfoSAWIT</a> melaporkan penetapan harga mitra swadaya Kalteng, buah 100% tenera, Rp3.428,13/kg untuk 16–30 September 2026; aplikasi memakai contoh Rp3.428/kg. <a href="https://www.sawitsetara.co/artikel/Harga%20TBS/harga-tbs-sawit-nasional-5-11-oktober-2026-rata-rata-plasma-rp3-527-per-kg" target="_blank" rel="noopener noreferrer">SawitSetara</a> mengutip pemeringkatan APKASINDO dengan angka petani swadaya Kalteng Rp3.085/kg untuk 5–11 Oktober 2026. Dokumen ranking asli belum diperiksa terpisah. Kedua contoh berbeda kelompok dan periode; selisihnya tidak menunjukkan perubahan harga. Lihat juga <a href="https://sipasbun.ditjenbun.pertanian.go.id/harga-tbs/report-provinsi" target="_blank" rel="noopener noreferrer">laporan penetapan TBS SIPASBUN</a>.</li>
      <li><strong>Padi.</strong> Bandingkan harga gabah menurut mutu dan lokasi melalui <a href="https://panelharga.badanpangan.go.id/" target="_blank" rel="noopener noreferrer">Panel Harga Pangan Bapanas</a> jika datanya tersedia. <a href="https://badanpangan.go.id/blog/post/pemerintah-rilis-inpres-nomor-4-tahun-2026-perkokoh-baluwarti-cadangan-beras-pemerintah" target="_blank" rel="noopener noreferrer">HPP GKP Rp6.500/kg</a> adalah acuan kebijakan pembelian pemerintah, bukan harga jual setiap petani.</li>
      <li><strong>Karet.</strong> <a href="https://sipasbun.ditjenbun.pertanian.go.id/harga-karet/report" target="_blank" rel="noopener noreferrer">Laporan harga karet UPPB SIPASBUN</a> dapat menjadi pembanding dengan memperhatikan bentuk bokar, kadar karet kering, dan wilayah.</li>
      <li><strong>Nelayan.</strong> <a href="https://pipp.kkp.go.id/" target="_blank" rel="noopener noreferrer">PIPP KKP</a> menyediakan harga rata-rata menurut jenis ikan dan pelabuhan. Aplikasi memerlukan nilai jual seluruh tangkapan per perjalanan, bukan satu harga ikan per kilogram.</li>
      <li><strong>Untuk semua profil:</strong> utamakan harga pada nota penjualan Anda. Angka rujukan bukan harga langsung dan aplikasi tidak memperbaruinya secara otomatis.</li>
      <li><a href="https://ojk.go.id/id/regulasi/Pages/Pelindungan-Konsumen-dan-Masyarakat-di-Sektor-Jasa-Keuangan.aspx" target="_blank" rel="noopener noreferrer">POJK 22/2023 tentang Pelindungan Konsumen dan Masyarakat di Sektor Jasa Keuangan</a> adalah bacaan mengenai hak atas informasi produk keuangan. Tautan ini tidak berarti OJK mengesahkan TIMBANG DULU.</li>
      <li>Untuk menanyakan status penyedia, coba <a href="https://find.ojk.go.id/Home" target="_blank" rel="noopener noreferrer">FIND OJK</a> saat online. Jika situsnya tidak terbuka, hubungi <a href="https://ojk.go.id/id/berita-dan-kegiatan/publikasi/Pages/Jadwal-Operasional-Kontak-157.aspx" target="_blank" rel="noopener noreferrer">Kontak OJK 157</a> melalui <a href="tel:157">telepon 157</a>.</li>
    </ul>
    <p class="boundary">Kilogram atau perjalanan yang tampil menunjukkan nilai jual <strong>kotor</strong> yang setara dengan biaya pinjaman, bukan laba atau jumlah hasil yang harus diserahkan. Alat ini tidak menawarkan pinjaman, menilai kelayakan kredit, atau mewakili OJK.</p>
  </section>
</main>
<?php get_footer(); ?>

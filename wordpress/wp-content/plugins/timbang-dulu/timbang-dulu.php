<?php
/**
 * Plugin Name: TIMBANG DULU
 * Description: Periksa biaya dan jadwal satu atau dua tawaran pinjaman dengan hasil usaha Anda.
 * Version: 2.7.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: Deddy Eko Heryanto
 * License: GPL-2.0-or-later
 * Text Domain: timbang-dulu
 */

if (!defined('ABSPATH')) {
    exit;
}

define('TIMBANG_DULU_VERSION', '2.7.0');

function timbang_dulu_offline_path() {
    return plugin_dir_path(__FILE__) . 'offline/TIMBANG_DULU_2_7_0_Offline_Satu_File.html';
}

function timbang_dulu_offline_url() {
    return admin_url('admin-post.php?action=timbang_dulu_download_offline');
}

function timbang_dulu_help_url($topic) {
    $allowed = array('one', 'variable', 'print');
    return add_query_arg('help', in_array($topic, $allowed, true) ? $topic : 'one', timbang_dulu_app_url());
}

function timbang_dulu_download_offline() {
    $file = timbang_dulu_offline_path();
    if (!is_readable($file)) {
        wp_die('Berkas offline belum tersedia. Hubungi pengelola situs.', 'TIMBANG DULU', array('response' => 503));
    }
    nocache_headers();
    header('Content-Type: text/html; charset=UTF-8');
    header('X-Content-Type-Options: nosniff');
    header('Content-Disposition: attachment; filename="' . basename($file) . '"');
    header('Content-Length: ' . filesize($file));
    readfile($file); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_read_readfile -- Public, bundled, fixed-path download.
    exit;
}
add_action('admin_post_timbang_dulu_download_offline', 'timbang_dulu_download_offline');
add_action('admin_post_nopriv_timbang_dulu_download_offline', 'timbang_dulu_download_offline');

function timbang_dulu_app_url($mode = 'cepat') {
    $url = add_query_arg('tdv', TIMBANG_DULU_VERSION, plugins_url('app/index.html', __FILE__));
    return $mode === 'lab' ? add_query_arg('mode', 'lab', $url) : $url;
}

function timbang_dulu_render($mode) {
    $app_url = timbang_dulu_app_url($mode);
    $embed_url = add_query_arg('embed', '1', $app_url);
    wp_enqueue_script(
        'timbang-dulu-embed',
        plugins_url('assets/embed.js', __FILE__),
        array(),
        TIMBANG_DULU_VERSION,
        true
    );

    $title = $mode === 'lab' ? 'TIMBANG DULU Analisis Lanjutan' : 'Aplikasi TIMBANG DULU';
    return '<div class="timbang-dulu-embed" style="max-width:1200px;margin:0 auto">'
        . '<iframe class="timbang-dulu-frame" src="' . esc_url($embed_url) . '" title="' . esc_attr($title) . '" loading="lazy" style="display:block;width:100%;height:1800px;border:0;overflow:hidden" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
        . '<p style="font-size:14px;margin:12px 0">Untuk memasang PWA, <a href="' . esc_url($app_url) . '" target="_blank" rel="noopener noreferrer">buka aplikasi mandiri</a>. Untuk memakai satu berkas tanpa internet, <a href="' . esc_url(timbang_dulu_offline_url()) . '">unduh HTML offline</a>.</p>'
        . '</div>';
}

function timbang_dulu_shortcode() {
    return timbang_dulu_render('cepat');
}
add_shortcode('timbang_dulu', 'timbang_dulu_shortcode');

function timbang_dulu_merged_lab_shortcode() {
    return timbang_dulu_render('lab');
}

// WordPress permits one callback per shortcode. The old LAB plugin should be
// deactivated after testing, then this compatibility shortcode takes over.
add_action('init', function () {
    if (!shortcode_exists('timbang_dulu_lab')) {
        add_shortcode('timbang_dulu_lab', 'timbang_dulu_merged_lab_shortcode');
    }
}, 99);

function timbang_dulu_plugin_links($links) {
    array_unshift($links, '<a href="' . esc_url(admin_url('options-general.php?page=timbang-dulu')) . '">Petunjuk</a>');
    return $links;
}
add_filter('plugin_action_links_' . plugin_basename(__FILE__), 'timbang_dulu_plugin_links');

function timbang_dulu_admin_menu() {
    add_options_page('TIMBANG DULU', 'TIMBANG DULU', 'manage_options', 'timbang-dulu', 'timbang_dulu_admin_page');
}
add_action('admin_menu', 'timbang_dulu_admin_menu');

function timbang_dulu_admin_page() {
    if (!current_user_can('manage_options')) {
        return;
    }
    $quick_url = timbang_dulu_app_url();
    $lab_url = timbang_dulu_app_url('lab');
    $theme = wp_get_theme();
    $theme_version = $theme->get_stylesheet() === 'timbang-dulu-theme' ? $theme->get('Version') : '';
    $offline = timbang_dulu_offline_path();
    $manifest = plugin_dir_path(__FILE__) . 'app/manifest.json';
    $service_worker = plugin_dir_path(__FILE__) . 'app/sw.js';
    $app_html = plugin_dir_path(__FILE__) . 'app/index.html';
    $manifest_data = is_readable($manifest) ? json_decode(file_get_contents($manifest), true) : null;
    $manifest_ok = is_array($manifest_data) && isset($manifest_data['start_url']) && strpos($manifest_data['start_url'], 'tdv=' . TIMBANG_DULU_VERSION) !== false;
    $worker_ok = is_readable($service_worker) && strpos(file_get_contents($service_worker), "const VERSION = '" . TIMBANG_DULU_VERSION . "'") !== false;
    $app_ok = is_readable($app_html) && strpos(file_get_contents($app_html), 'app.js?tdv=' . TIMBANG_DULU_VERSION) !== false;
    $offline_ok = is_readable($offline) && strpos(file_get_contents($offline), 'Versi ' . TIMBANG_DULU_VERSION . ' · Satu file offline') !== false;
    echo '<div class="wrap"><h1>TIMBANG DULU ' . esc_html(TIMBANG_DULU_VERSION) . '</h1>';
    echo '<p>Satu plugin dan satu aplikasi yang bisa dipasang di ponsel. Mode cepat memeriksa satu atau dua tawaran; Analisis Lanjutan menambahkan jadwal uang masuk serta pembayaran.</p>';
    echo '<p>Shortcode halaman utama: <code>[timbang_dulu]</code>. Shortcode halaman LAB lama: <code>[timbang_dulu_lab]</code> setelah plugin TIMBANG DULU LAB lama dinonaktifkan.</p>';
    echo '<p><a class="button button-primary" href="' . esc_url($quick_url) . '" target="_blank" rel="noopener noreferrer">Buka mode cepat</a> ';
    echo '<a class="button" href="' . esc_url($lab_url) . '" target="_blank" rel="noopener noreferrer">Buka Analisis Lanjutan</a></p>';
    echo '<p><a class="button" href="' . esc_url(timbang_dulu_offline_url()) . '">Unduh HTML offline</a> <span>Berkas ini dapat disalin ke perangkat lain dan dibuka tanpa internet. Tautan ke sumber tetap memerlukan internet.</span></p>';
    echo '<h2>Pemeriksaan paket</h2><table class="widefat striped" style="max-width:850px"><thead><tr><th>Bagian</th><th>Status</th><th>Catatan</th></tr></thead><tbody>';
    $checks = array(
        array('Tema aktif', $theme_version !== '', $theme_version !== '' ? 'Versi ' . $theme_version : 'Tema TIMBANG DULU tidak aktif; shortcode tetap dapat dipakai pada tema lain.'),
        array('Versi tema', $theme_version !== '' && version_compare($theme_version, '1.3.1', '>='), $theme_version !== '' ? 'Rujukan harga per komoditas lengkap mulai 1.3.1.' : 'Pasang atau aktifkan tema TIMBANG DULU 1.3.1 untuk rujukan harga per komoditas pada beranda.'),
        array('HTML aplikasi', $app_ok, 'Penanda berkas aplikasi harus sama dengan versi plugin.'),
        array('Manifest PWA', $manifest_ok, 'Alamat mulai harus menunjuk versi plugin saat ini.'),
        array('Service worker', $worker_ok, 'Nomor versi cache harus sesuai.'),
        array('HTML offline', $offline_ok, $offline_ok ? 'Versi ' . TIMBANG_DULU_VERSION . '; SHA-256: ' . hash_file('sha256', $offline) : 'Berkas hilang atau nomor versinya berbeda.'),
        array('HTTPS', is_ssl(), 'Pemasangan PWA perlu diuji pada browser dan perangkat pengguna. Pemeriksaan server ini tidak membuktikan PWA sudah terpasang.'),
        array('Shortcode utama', shortcode_exists('timbang_dulu'), '[timbang_dulu]'),
    );
    foreach ($checks as $check) {
        echo '<tr><td>' . esc_html($check[0]) . '</td><td><strong>' . esc_html($check[1] ? 'Sesuai' : 'Perlu diperiksa') . '</strong></td><td>' . esc_html($check[2]) . '</td></tr>';
    }
    echo '</tbody></table>';
    echo '<p>Status HTTPS mengikuti permintaan halaman admin saat ini. Uji pemasangan dan pembukaan offline pada browser ponsel tetap diperlukan.</p>';
    if (in_array('timbang-dulu-lab/timbang-dulu-lab.php', (array) get_option('active_plugins', array()), true)) {
        echo '<div class="notice notice-warning inline"><p>Plugin LAB lama masih aktif. Uji plugin gabungan, lalu nonaktifkan LAB lama agar shortcode LAB memakai aplikasi gabungan. Jangan hapus plugin lama sampai draf dan ikon PWA lama diperiksa.</p></div>';
    }
    echo '<p>Draf lama dapat diimpor pada perangkat dan browser yang sama. Impor dilakukan hanya jika pengguna memilih tombolnya; draf lama tidak dihapus otomatis. Berkas draf baru dapat diunduh dan dibuka pada perangkat lain. Tidak ada isian yang dikirim ke server WordPress.</p>';
    echo '<p>Angka awal sawit adalah contoh penetapan mitra swadaya September 2026. Contoh pembanding petani swadaya Oktober 2026 berasal dari laporan SawitSetara yang mengutip APKASINDO; dokumen ranking asli belum diperiksa. Keduanya bukan harga yang pasti diterima pengguna. Profil padi, karet, dan nelayan belum diuji bersama pengguna lapangan. Aplikasi tidak memberi pinjaman atau menilai kelayakan kredit.</p>';
    echo '</div>';
}

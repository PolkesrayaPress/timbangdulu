<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="screen-reader-text" href="#konten">Lewati ke konten</a>
<header class="site-header">
  <div class="site-width header-inner">
    <a class="site-brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="TIMBANG DULU, beranda">
      <?php if (has_custom_logo()) : $logo_id = get_theme_mod('custom_logo'); echo wp_get_attachment_image($logo_id, 'thumbnail', false, array('class' => 'custom-logo', 'alt' => '')); else : ?><span class="brand-icon" aria-hidden="true">◉</span><?php endif; ?>
      <span><?php echo esc_html(get_bloginfo('name') ?: 'TIMBANG DULU'); ?></span>
    </a>
    <nav class="primary-nav" aria-label="Menu utama">
      <?php wp_nav_menu(array('theme_location' => 'primary', 'container' => false, 'fallback_cb' => 'timbang_dulu_theme_fallback_menu', 'depth' => 1)); ?>
    </nav>
    <details class="mobile-nav"><summary>Menu</summary><nav class="mobile-menu" aria-label="Menu ponsel"><a href="<?php echo esc_url(home_url('/#aplikasi')); ?>">Aplikasi</a><a href="<?php echo esc_url(home_url('/#cara-kerja')); ?>">Cara kerja</a><a href="<?php echo esc_url(home_url('/#sumber')); ?>">Sumber</a></nav></details>
  </div>
</header>

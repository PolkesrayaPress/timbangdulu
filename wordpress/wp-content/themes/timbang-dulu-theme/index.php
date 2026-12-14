<?php get_header(); ?>
<main id="konten" class="site-main content-wrap"><div class="site-width">
  <h1><?php echo esc_html(is_home() ? 'Artikel' : get_bloginfo('name')); ?></h1>
  <?php if (have_posts()) : ?><div class="post-list">
    <?php while (have_posts()) : the_post(); ?><article <?php post_class('post-card'); ?>><h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 32)); ?></p></article><?php endwhile; ?>
  </div><nav class="pagination" aria-label="Halaman artikel"><?php the_posts_pagination(); ?></nav>
  <?php else : ?><p>Belum ada artikel.</p><?php endif; ?>
</div></main>
<?php get_footer(); ?>

<?php get_header(); ?>
<main id="konten" class="site-main content-wrap"><div class="site-width">
  <h1>Hasil pencarian: <?php echo esc_html(get_search_query()); ?></h1><?php get_search_form(); ?>
  <?php if (have_posts()) : ?><div class="post-list">
    <?php while (have_posts()) : the_post(); ?><article <?php post_class('post-card'); ?>><h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 32)); ?></p></article><?php endwhile; ?>
  </div><nav class="pagination" aria-label="Halaman hasil pencarian"><?php the_posts_pagination(); ?></nav>
  <?php else : ?><p>Tidak ada hasil. Coba kata lain.</p><?php endif; ?>
</div></main>
<?php get_footer(); ?>

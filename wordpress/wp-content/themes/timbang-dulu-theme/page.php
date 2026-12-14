<?php get_header(); ?>
<main id="konten" class="site-main content-wrap"><div class="site-width">
  <?php while (have_posts()) : the_post(); ?>
    <article <?php post_class('content-card'); ?>><h1><?php the_title(); ?></h1><div class="entry-content"><?php the_content(); wp_link_pages(); ?></div></article>
  <?php endwhile; ?>
</div></main>
<?php get_footer(); ?>

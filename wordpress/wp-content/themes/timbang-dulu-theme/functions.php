<?php
if (!defined('ABSPATH')) {
    exit;
}

function timbang_dulu_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('custom-logo', array('height' => 120, 'width' => 120, 'flex-height' => true, 'flex-width' => true));
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script'));
    add_theme_support('responsive-embeds');
    add_theme_support('wp-block-styles');
    register_nav_menus(array('primary' => __('Menu utama', 'timbang-dulu-theme')));
}
add_action('after_setup_theme', 'timbang_dulu_theme_setup');

function timbang_dulu_theme_assets() {
    wp_enqueue_style('timbang-dulu-theme', get_stylesheet_uri(), array(), wp_get_theme()->get('Version'));
}
add_action('wp_enqueue_scripts', 'timbang_dulu_theme_assets');

function timbang_dulu_theme_fallback_menu() {
    echo '<ul>';
    echo '<li><a href="' . esc_url(home_url('/#aplikasi')) . '">Aplikasi</a></li>';
    echo '<li><a href="' . esc_url(home_url('/#cara-kerja')) . '">Cara kerja</a></li>';
    echo '<li><a href="' . esc_url(home_url('/#sumber')) . '">Sumber</a></li>';
    echo '</ul>';
}

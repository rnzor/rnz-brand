<?php
/**
 * RNZ Brand - WordPress Integration
 *
 * This file provides WordPress shortcodes and functions for using RNZ brand assets.
 *
 * @package RNZ\Brand
 * @version 1.0.0
 */

/**
 * Get RNZ logo SVG content
 *
 * @param string $variant Logo variant: 'black', 'white', 'current'.
 * @return string SVG content.
 */
function get_rnz_logo( $variant = 'black' ) {
    $base_path = plugin_dir_path( __FILE__ ) . 'brand/logo/';
    $file      = $base_path . "rnz-{$variant}.svg";

    if ( ! file_exists( $file ) ) {
        return '';
    }

    return file_get_contents( $file );
}

/**
 * Get RNZ subbrand SVG content
 *
 * @param string $name    Subbrand name: 'ai', 'commerce', 'infra', 'labs', 'web'.
 * @param string $variant Logo variant: 'black', 'white', 'current'.
 * @return string SVG content.
 */
function get_rnz_subbrand( $name, $variant = 'black' ) {
    $base_path = plugin_dir_path( __FILE__ ) . 'brand/subbrands/';
    $file      = $base_path . "rnz-{$name}.svg";

    if ( ! file_exists( $file ) ) {
        return '';
    }

    return file_get_contents( $file );
}

/**
 * Get RNZ badge SVG content
 *
 * @return string SVG content.
 */
function get_rnz_badge() {
    $file = plugin_dir_path( __FILE__ ) . 'brand/badge/powered-by-rnz.svg';

    if ( ! file_exists( $file ) ) {
        return '';
    }

    return file_get_contents( $file );
}

/**
 * RNZ Logo Shortcode
 *
 * Usage: [rnz_logo variant="black" width="150" height="auto"]
 *
 * @param array $atts Shortcode attributes.
 * @return string SVG HTML.
 */
function rnz_logo_shortcode( $atts ) {
    $atts = shortcode_atts(
        array(
            'variant' => 'black',
            'width'   => 'auto',
            'height'  => 'auto',
            'class'   => '',
            'alt'     => 'RNZ Logo',
        ),
        $atts,
        'rnz_logo'
    );

    $svg = get_rnz_logo( $atts['variant'] );

    if ( empty( $svg ) ) {
        return '';
    }

    $style = sprintf( 'width: %s; height: %s;', esc_attr( $atts['width'] ), esc_attr( $atts['height'] ) );

    return sprintf(
        '<span class="rnz-logo %s" style="%s" role="img" aria-label="%s">%s</span>',
        esc_attr( $atts['class'] ),
        $style,
        esc_attr( $atts['alt'] ),
        $svg
    );
}
add_shortcode( 'rnz_logo', 'rnz_logo_shortcode' );

/**
 * RNZ Subbrand Shortcode
 *
 * Usage: [rnz_subbrand name="labs" variant="black"]
 *
 * @param array $atts Shortcode attributes.
 * @return string SVG HTML.
 */
function rnz_subbrand_shortcode( $atts ) {
    $atts = shortcode_atts(
        array(
            'name'    => 'labs',
            'variant' => 'black',
            'width'   => 'auto',
            'height'  => 'auto',
            'class'   => '',
            'alt'     => '',
        ),
        $atts,
        'rnz_subbrand'
    );

    $allowed_subbrands = array( 'ai', 'commerce', 'infra', 'labs', 'web' );

    if ( ! in_array( $atts['name'], $allowed_subbrands, true ) ) {
        return '';
    }

    $svg = get_rnz_subbrand( $atts['name'], $atts['variant'] );

    if ( empty( $svg ) ) {
        return '';
    }

    $alt = $atts['alt'] ?: sprintf( 'RNZ %s', ucfirst( $atts['name'] ) );
    $style = sprintf( 'width: %s; height: %s;', esc_attr( $atts['width'] ), esc_attr( $atts['height'] ) );

    return sprintf(
        '<span class="rnz-subbrand rnz-subbrand-%s %s" style="%s" role="img" aria-label="%s">%s</span>',
        esc_attr( $atts['name'] ),
        esc_attr( $atts['class'] ),
        $style,
        esc_attr( $alt ),
        $svg
    );
}
add_shortcode( 'rnz_subbrand', 'rnz_subbrand_shortcode' );

/**
 * RNZ Badge Shortcode
 *
 * Usage: [rnz_badge width="200"]
 *
 * @param array $atts Shortcode attributes.
 * @return string SVG HTML.
 */
function rnz_badge_shortcode( $atts ) {
    $atts = shortcode_atts(
        array(
            'width'  => 'auto',
            'height' => 'auto',
            'class'  => '',
            'alt'    => 'Powered by RNZ',
        ),
        $atts,
        'rnz_badge'
    );

    $svg = get_rnz_badge();

    if ( empty( $svg ) ) {
        return '';
    }

    $style = sprintf( 'width: %s; height: %s;', esc_attr( $atts['width'] ), esc_attr( $atts['height'] ) );

    return sprintf(
        '<span class="rnz-badge %s" style="%s" role="img" aria-label="%s">%s</span>',
        esc_attr( $atts['class'] ),
        $style,
        esc_attr( $atts['alt'] ),
        $svg
    );
}
add_shortcode( 'rnz_badge', 'rnz_badge_shortcode' );

/**
 * Enqueue RNZ Brand styles
 */
function rnz_brand_enqueue_styles() {
    wp_register_style(
        'rnz-brand',
        plugin_dir_url( __FILE__ ) . 'css/rnz-brand.css',
        array(),
        '1.0.0'
    );
    wp_enqueue_style( 'rnz-brand' );
}
add_action( 'wp_enqueue_scripts', 'rnz_brand_enqueue_styles' );

/**
 * Register WordPress Block (Gutenberg)
 */
function rnz_register_blocks() {
    if ( ! function_exists( 'register_block_type' ) ) {
        return;
    }

    register_block_type( __DIR__ . '/blocks/rnz-logo' );
    register_block_type( __DIR__ . '/blocks/rnz-badge' );
}
add_action( 'init', 'rnz_register_blocks' );

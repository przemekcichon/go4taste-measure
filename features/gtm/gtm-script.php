<?php
/**
 * Google Tag Manager container, optionally served from a first-party URL.
 *
 * @package Go4Taste_Measure
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function g4t_measure_print_gtm(): void {
    if ( ! g4t_measure_platform_enabled( 'gtm' ) ) {
        return;
    }

    $container_id = g4t_measure_gtm_id();

    if ( '' === $container_id ) {
        return;
    }

    wp_print_script_tag(
        array(
            'id'    => 'g4t-measure-gtm-js',
            'src'   => g4t_measure_gtm_server_url() . '/gtm.js?id=' . $container_id,
            'async' => true,
        )
    );

    $js = "window.dataLayer = window.dataLayer || [];\n"
        . "function gtag(){dataLayer.push(arguments);}\n"
        . "gtag('js', new Date());\n";

    wp_print_inline_script_tag( $js, array( 'id' => 'g4t-measure-gtm' ) );
}

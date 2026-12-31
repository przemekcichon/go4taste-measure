<?php
/**
 * Google Tag Manager feature entrypoint.
 *
 * @package Go4Taste_Measure
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

require_once __DIR__ . '/gtm-script.php';

function g4t_bootstrap_measure_gtm_feature(): void {
    // Below the Consent Mode default (-1). Same priority as Cookiebot (0), so this
    // feature must be loaded after it: consent and Cookiebot come before GTM.
    add_action( 'wp_head', 'g4t_measure_print_gtm', 0 );
}

g4t_bootstrap_measure_gtm_feature();

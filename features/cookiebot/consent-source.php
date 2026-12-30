<?php
/**
 * dataLayer flag telling GTM that the page loads Cookiebot itself.
 *
 * @package Go4Taste_Measure
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Printed only when the page provides both uc.js and the dialog modifications,
 * because GTM uses this one flag to block both of its tags.
 */
function g4t_measure_print_consent_source(): void {
    if ( ! g4t_measure_platform_enabled( 'cookiebot' ) || '' === g4t_measure_cookiebot_cbid() ) {
        return;
    }

    if ( ! g4t_measure_platform_enabled( 'cookiebot-modifications' ) ) {
        return;
    }

    $js = "window.dataLayer = window.dataLayer || [];\n"
        . "window.dataLayer.push({ consent_source: 'page' });\n";

    wp_print_inline_script_tag( $js, array( 'id' => 'g4t-measure-consent-source' ) );
}

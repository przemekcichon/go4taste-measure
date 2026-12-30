<?php
/**
 * Inline listeners that adjust the content of the Cookiebot dialog.
 *
 * The JS is an exact copy of the one in the PrestaShop theme
 * (themes/atremtheme/templates/_partials/cookiebot.tpl). Change both together.
 *
 * @package Go4Taste_Measure
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function g4t_measure_print_cookiebot_modifications(): void {
    if ( ! g4t_measure_platform_enabled( 'cookiebot-modifications' ) ) {
        return;
    }

    $js = file_get_contents( __DIR__ . '/cookiebot-modifications.js' );

    if ( false === $js ) {
        return;
    }

    wp_print_inline_script_tag( $js, array( 'id' => 'g4t-measure-cookiebot-modifications' ) );
}

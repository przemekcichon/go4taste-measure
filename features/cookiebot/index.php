<?php
/**
 * Cookiebot feature entrypoint.
 *
 * @package Go4Taste_Measure
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

require_once __DIR__ . '/consent-source.php';
require_once __DIR__ . '/cookiebot-modifications.php';
require_once __DIR__ . '/cookiebot-script.php';

function g4t_bootstrap_measure_cookiebot_feature(): void {
    // Before the Consent Mode default (-1), so it is the first dataLayer entry.
    add_action( 'wp_head', 'g4t_measure_print_consent_source', -2 );

    // Right after the Consent Mode default (-1), before wp_robots (1) and gtm4wp (>= 1).
    // Same priority, so registration order matters: uc.js is async and the
    // CookiebotOnDialogInit listener must already be in place when it runs.
    add_action( 'wp_head', 'g4t_measure_print_cookiebot_modifications', 0 );
    add_action( 'wp_head', 'g4t_measure_print_cookiebot', 0 );
}

g4t_bootstrap_measure_cookiebot_feature();

# Go4Taste Measure

WordPress plugin for the go4taste.pl WordPress sites (`/przepisy` and `/blog`)
that outputs measurement and consent tags early in `<head>`.

Platforms are enabled with constants in `wp-config.php`. There is no admin
panel. Without `G4T_MEASURE_PLATFORMS` the plugin outputs nothing.

## Configuration (`wp-config.php`)

Only `G4T_MEASURE_PLATFORMS` is required. Platform `cookiebot` also needs
`G4T_MEASURE_COOKIEBOT_CBID`, platform `gtm` needs `G4T_MEASURE_GTM_ID`.
Everything else is optional. A missing constant, or one with an invalid type or
value, falls back to the default.

| constant | type | default (missing or invalid) | meaning |
|---|---|---|---|
| `G4T_MEASURE_PLATFORMS` | `array` | nothing is printed | enabled platforms: `'consent-mode'`, `'cookiebot'`, `'cookiebot-modifications'`, `'gtm'` |
| `G4T_MEASURE_CONSENT_DEFAULTS` | `array` | all 7 keys `'denied'` | overrides for `ad_personalization`, `ad_storage`, `ad_user_data`, `analytics_storage`, `functionality_storage`, `personalization_storage`, `security_storage` → `'granted'` / `'denied'`; unknown keys are ignored |
| `G4T_MEASURE_CONSENT_WAIT_FOR_UPDATE` | `int` (ms, ≥ 0) | no `wait_for_update` key in `consent default` | how long tags wait for a consent update |
| `G4T_MEASURE_ADS_DATA_REDACTION` | `bool` | `true` | `gtag('set', 'ads_data_redaction', …)` |
| `G4T_MEASURE_URL_PASSTHROUGH` | `bool` | `false` | `gtag('set', 'url_passthrough', …)` |
| `G4T_MEASURE_COOKIEBOT_CBID` | `string` (`[A-Za-z0-9-]`) | platform `cookiebot` prints nothing | Cookiebot `data-cbid` |
| `G4T_MEASURE_COOKIEBOT_BLOCKING_MODE` | `string` | `'manual'` | `data-blockingmode`: `'manual'` or `'auto'` |
| `G4T_MEASURE_COOKIEBOT_ASYNC` | `bool` | `true` | `async` attribute on the Cookiebot script |
| `G4T_MEASURE_GTM_ID` | `string` (`GTM-…`) | platform `gtm` prints nothing | Google Tag Manager container ID |
| `G4T_MEASURE_GTM_SERVER_URL` | `string` (domain and path, `https://` optional) | `'https://www.googletagmanager.com'` | domain and path that `gtm.js` is loaded from |

Example with every platform enabled:

```php
define( 'G4T_MEASURE_PLATFORMS', array( 'consent-mode', 'cookiebot', 'cookiebot-modifications', 'gtm' ) );
define( 'G4T_MEASURE_COOKIEBOT_CBID', 'c03b21af-d095-4884-b122-6f5f7c9baf76' );
define( 'G4T_MEASURE_COOKIEBOT_BLOCKING_MODE', 'manual' );
define( 'G4T_MEASURE_GTM_ID', 'GTM-PQ2MQC2' );
define( 'G4T_MEASURE_GTM_SERVER_URL', 'https://go4taste.pl/pomiar' );
```

All optional constants (values shown are examples, not defaults):

```php
define( 'G4T_MEASURE_CONSENT_DEFAULTS', array(
    'functionality_storage' => 'granted',
    'security_storage'      => 'granted',
) );
define( 'G4T_MEASURE_CONSENT_WAIT_FOR_UPDATE', 500 );
define( 'G4T_MEASURE_ADS_DATA_REDACTION', true );
define( 'G4T_MEASURE_URL_PASSTHROUGH', false );
define( 'G4T_MEASURE_COOKIEBOT_ASYNC', true );
```

All blocks are printed on `wp_head` before gtm4wp, in this order: consent
source (priority `-2`), Consent Mode default (`-1`), Cookiebot modifications
(`0`), Cookiebot `uc.js` (`0`), Google Tag Manager (`0`).

## Cookiebot modifications

Platform `cookiebot-modifications` prints an inline script
(`g4t-measure-cookiebot-modifications`) that adjusts the cookie tables,
providers and cards in the Cookiebot dialog. It is off unless listed in
`G4T_MEASURE_PLATFORMS`.

- The code in `features/cookiebot/cookiebot-modifications.js` is an exact copy
  of the one in the PrestaShop theme
  (`themes/atremtheme/templates/_partials/cookiebot.tpl`). Change both together.
- The GTM tag "Cookiebot Modifications" must not run on the same pages,
  otherwise the changes are applied twice. See "Consent source" below.

## Consent source

When both `cookiebot` (with a valid CBID) and `cookiebot-modifications` are
enabled, the plugin pushes `{ consent_source: 'page' }` as the first `dataLayer`
entry (script id `g4t-measure-consent-source`). With only one of them enabled
nothing is pushed, because the flag blocks both GTM tags. A site with only
`cookiebot` must keep the GTM Cookiebot tag off another way (e.g. by URL path).

In GTM, add a Data Layer Variable `consent_source` and a Custom Event trigger
(event name `.*`, regex matching) with the condition `consent_source` equals
`page`. Use it as an exception on the "Cookiebot CMP" and "Cookiebot
Modifications" tags.

## Google Tag Manager

Platform `gtm` loads the container from
`{G4T_MEASURE_GTM_SERVER_URL}/gtm.js?id={G4T_MEASURE_GTM_ID}` and starts it with
`gtag('js', new Date())`.

- `gtm` does not turn on `consent-mode`. Enable both, unless something else sets
  the consent default before the container starts.
- Turn off any other snippet that loads the same container (gtm4wp, theme),
  otherwise it loads twice.
- The container starts before anything gtm4wp or the theme pushes to
  `dataLayer`. Check tags that read such values on page load.

## Script delay plugins

If an optimizer delays JavaScript (e.g. Seraphinite Accelerator on `/blog`),
exclude the scripts with these ids: `g4t-measure-consent-source`,
`g4t-measure-consent-default`,
`g4t-measure-cookiebot-modifications` and `Cookiebot`. Platform `gtm` uses
`g4t-measure-gtm-js` and `g4t-measure-gtm`: exclude both to load the container
right away, or neither to keep it delayed.

## Issues

Issues and decisions live in
[`przemekcichon/go4taste-przepisy-meta`](https://github.com/przemekcichon/go4taste-przepisy-meta/issues)
(label `repo:measure`).

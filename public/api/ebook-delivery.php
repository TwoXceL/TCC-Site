<?php
declare(strict_types=1);

/**
 * Stripe Checkout Session verifier & digital book delivery endpoint.
 *
 * Security model:
 * - Zero simulated fallbacks: fails loudly with HTTP 400 / 403 / 502 / 503 if
 *   session_id is missing/invalid, Stripe secret key is unconfigured, or payment_status !== 'paid'.
 * - Reads STRIPE_SECRET_KEY from environment or a server-only PHP config file outside public_html
 *   (e.g. /home/u756357356/domains/theconsciouscollective.ca/stripe-config.php returning ['stripe_secret_key' => 'rk_live_...']).
 */

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: private, no-store, no-cache, must-revalidate');

function respond_json(int $status, array $payload): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * @return array{stripe_secret_key: string, stripe_payment_link_id: string}
 */
function load_stripe_config(): array {
    $secretKey = '';
    $paymentLinkId = '';

    $envKey = getenv('STRIPE_SECRET_KEY');
    if (is_string($envKey) && trim($envKey) !== '') {
        $secretKey = trim($envKey);
    }
    $envPlink = getenv('STRIPE_PAYMENT_LINK_ID');
    if (is_string($envPlink) && trim($envPlink) !== '') {
        $paymentLinkId = trim($envPlink);
    }

    $candidateFiles = [
        dirname(__DIR__, 2) . '/stripe-config.php',
        dirname(__DIR__, 3) . '/.tcc-stripe-config.php',
        '/home/u756357356/domains/theconsciouscollective.ca/stripe-config.php',
        '/home/u756357356/.tcc-stripe-config.php',
    ];

    foreach ($candidateFiles as $file) {
        if (is_file($file) && is_readable($file)) {
            $cfg = include $file;
            if (is_array($cfg)) {
                if ($secretKey === '' && !empty($cfg['stripe_secret_key']) && is_string($cfg['stripe_secret_key'])) {
                    $secretKey = trim($cfg['stripe_secret_key']);
                }
                if ($paymentLinkId === '' && !empty($cfg['stripe_payment_link_id']) && is_string($cfg['stripe_payment_link_id'])) {
                    $paymentLinkId = trim($cfg['stripe_payment_link_id']);
                }
            }
            if ($secretKey === '' && defined('STRIPE_SECRET_KEY') && is_string(STRIPE_SECRET_KEY) && trim(STRIPE_SECRET_KEY) !== '') {
                $secretKey = trim(STRIPE_SECRET_KEY);
            }
        }
    }

    return [
        'stripe_secret_key' => $secretKey,
        'stripe_payment_link_id' => $paymentLinkId,
    ];
}

$action = isset($_GET['action']) && is_string($_GET['action']) ? $_GET['action'] : 'verify';
$sessionId = isset($_GET['session_id']) && is_string($_GET['session_id']) ? trim($_GET['session_id']) : '';

if ($sessionId === '' || !preg_match('/^cs_(live|test)_[A-Za-z0-9]{16,128}$/', $sessionId)) {
    respond_json(400, [
        'verified' => false,
        'code' => 'INVALID_SESSION_ID',
        'error' => 'A valid Stripe checkout session ID is required to verify your purchase.',
    ]);
}

$stripeConfig = load_stripe_config();
$stripeKey = $stripeConfig['stripe_secret_key'];
$expectedPaymentLinkId = $stripeConfig['stripe_payment_link_id'];
if ($stripeKey === '') {
    respond_json(503, [
        'verified' => false,
        'code' => 'STRIPE_KEY_MISSING',
        'error' => 'Digital delivery verification is not yet configured on the server. Please email hello@theconsciouscollective.ca with your Stripe receipt for immediate delivery.',
    ]);
}

if (!function_exists('curl_init')) {
    respond_json(503, [
        'verified' => false,
        'code' => 'CURL_UNAVAILABLE',
        'error' => 'Server HTTP client is unavailable.',
    ]);
}

$stripeEndpoint = 'https://api.stripe.com/v1/checkout/sessions/' . rawurlencode($sessionId);
$ch = curl_init($stripeEndpoint);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_CONNECTTIMEOUT => 6,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $stripeKey,
        'Accept: application/json',
    ],
]);

$rawBody = curl_exec($ch);
$curlErr = curl_error($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($rawBody === false || $httpCode === 0) {
    if ($curlErr !== '') {
        error_log('ebook-delivery Stripe cURL error: ' . $curlErr);
    }
    respond_json(502, [
        'verified' => false,
        'code' => 'STRIPE_UPSTREAM_ERROR',
        'error' => 'Unable to reach Stripe to verify your checkout session. Please refresh in a moment.',
    ]);
}

$session = json_decode($rawBody, true);
if (!is_array($session)) {
    respond_json(502, [
        'verified' => false,
        'code' => 'STRIPE_INVALID_RESPONSE',
        'error' => 'Received an unexpected response while verifying your payment.',
    ]);
}

if ($httpCode === 404) {
    respond_json(403, [
        'verified' => false,
        'code' => 'SESSION_NOT_FOUND',
        'error' => 'This checkout session could not be found.',
    ]);
}

if ($httpCode < 200 || $httpCode >= 300) {
    respond_json(502, [
        'verified' => false,
        'code' => 'STRIPE_API_ERROR',
        'error' => 'Stripe returned an error while verifying your checkout session.',
    ]);
}

if (($session['payment_status'] ?? '') !== 'paid') {
    respond_json(403, [
        'verified' => false,
        'code' => 'PAYMENT_NOT_COMPLETED',
        'error' => 'Payment has not been completed for this checkout session yet.',
    ]);
}

if ($expectedPaymentLinkId !== '' && ($session['payment_link'] ?? '') !== $expectedPaymentLinkId) {
    respond_json(403, [
        'verified' => false,
        'code' => 'INVALID_PRODUCT_SESSION',
        'error' => 'This checkout session does not match The Patterns We Love By digital edition.',
    ]);
}

$catalog = [
    'ebook' => [
        'id' => 'ebook',
        'title' => 'The Patterns We Love By (Digital Edition)',
        'description' => 'Universally formatted EPUB for Apple Books, Kobo, Google Play Books, and Kindle.',
        'format' => 'EPUB',
        'mime' => 'application/epub+zip',
        'filename' => 'The-Patterns-We-Love-By-Sheri-Rae.epub',
        'disk_path' => dirname(__DIR__) . '/protected-downloads/The_Patterns_We_Love_By_Formatted.epub',
    ],
    'workbook' => [
        'id' => 'workbook',
        'title' => 'Companion Reflection Workbook (88 Pages)',
        'description' => 'Printable and fillable PDF companion guide matching all eight chapters.',
        'format' => 'PDF',
        'mime' => 'application/pdf',
        'filename' => 'The-Patterns-We-Love-By-Companion-Workbook.pdf',
        'disk_path' => dirname(__DIR__) . '/protected-downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf',
    ],
];

if ($action === 'verify') {
    $availableFiles = [];
    foreach ($catalog as $item) {
        if (is_file($item['disk_path']) && is_readable($item['disk_path'])) {
            $availableFiles[] = [
                'id' => $item['id'],
                'title' => $item['title'],
                'description' => $item['description'],
                'format' => $item['format'],
                'filename' => $item['filename'],
                'size_bytes' => filesize($item['disk_path']),
                'download_url' => '/api/ebook-delivery.php?action=download&file=' . rawurlencode($item['id']) . '&session_id=' . rawurlencode($sessionId),
            ];
        }
    }

    if (count($availableFiles) < count($catalog)) {
        respond_json(503, [
            'verified' => false,
            'code' => 'FILES_MISSING',
            'error' => 'One or more digital book files are temporarily unavailable on the server.',
        ]);
    }

    $customerDetails = isset($session['customer_details']) && is_array($session['customer_details'])
        ? $session['customer_details']
        : [];

    $firstName = null;
    if (isset($customerDetails['name']) && is_string($customerDetails['name']) && trim($customerDetails['name']) !== '') {
        $parts = preg_split('/\s+/', trim($customerDetails['name']));
        $firstName = is_array($parts) && isset($parts[0]) ? $parts[0] : null;
    }

    respond_json(200, [
        'verified' => true,
        'customer_name' => $firstName,
        'files' => $availableFiles,
    ]);
}

if ($action === 'download') {
    $fileKey = isset($_GET['file']) && is_string($_GET['file']) ? $_GET['file'] : 'ebook';
    if (!isset($catalog[$fileKey])) {
        respond_json(400, [
            'verified' => false,
            'code' => 'UNKNOWN_FILE',
            'error' => 'Requested file does not exist.',
        ]);
    }

    $target = $catalog[$fileKey];
    if (!is_file($target['disk_path']) || !is_readable($target['disk_path'])) {
        respond_json(503, [
            'verified' => false,
            'code' => 'FILE_UNAVAILABLE',
            'error' => 'Requested digital file is unavailable on the server.',
        ]);
    }

    $size = filesize($target['disk_path']);
    if (ob_get_level() > 0) {
        ob_end_clean();
    }

    http_response_code(200);
    header('Content-Type: ' . $target['mime']);
    header('Content-Disposition: attachment; filename="' . $target['filename'] . '"');
    if ($size !== false) {
        header('Content-Length: ' . (string) $size);
    }
    readfile($target['disk_path']);
    exit;
}

respond_json(400, [
    'verified' => false,
    'code' => 'INVALID_ACTION',
    'error' => 'Unsupported action.',
]);

<?php
/**
 * DYNAMIC ENTRYPOINT UNTUK HESTIA-CP (NGINX + PHP-FPM)
 * Memastikan WhatsApp, Facebook, dan Telegram Crawler mendapatkan Absolute URL untuk Thumbnail
 */

// Deteksi protokol dan host secara dinamis
$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443);
$protocol = $isHttps ? 'https://' : 'http://';
$host = isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : 'localhost';

$scriptDir = isset($_SERVER['SCRIPT_NAME']) ? dirname($_SERVER['SCRIPT_NAME']) : '';
if ($scriptDir === '/' || $scriptDir === '\\' || $scriptDir === '.') {
    $scriptDir = '';
}
$baseUrl = rtrim($protocol . $host . $scriptDir, '/');
$absoluteThumbnailUrl = $baseUrl . '/thumbnail.jpg';

// Baca file index.html
$htmlFile = __DIR__ . '/index.html';
if (file_exists($htmlFile)) {
    $htmlContent = file_get_contents($htmlFile);

    // Ganti tag og:image dan link rel="image_src" dengan absolute URL
    $htmlContent = str_replace(
        'content="thumbnail.jpg"',
        'content="' . htmlspecialchars($absoluteThumbnailUrl, ENT_QUOTES, 'UTF-8') . '"',
        $htmlContent
    );
    $htmlContent = str_replace(
        'href="thumbnail.jpg"',
        'href="' . htmlspecialchars($absoluteThumbnailUrl, ENT_QUOTES, 'UTF-8') . '"',
        $htmlContent
    );

    // Kirim header dan konten HTML
    header('Content-Type: text/html; charset=UTF-8');
    echo $htmlContent;
} else {
    header('HTTP/1.1 404 Not Found');
    echo 'File index.html tidak ditemukan.';
}
?>

<?php
/**
 * API PENGAMBILAN DAFTAR VIDEO TIKTOK KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dir = __DIR__ . '/file';
$jsonFilePath = $dir . '/videos.json';

$videos = [];

if (file_exists($jsonFilePath)) {
    $content = file_get_contents($jsonFilePath);
    $decoded = json_decode($content, true);
    if (is_array($decoded)) {
        $videos = $decoded;
    }
}

// Filter berdasarkan kelas jika ada parameter ?kelas=8A
$filterKelas = isset($_GET['kelas']) ? trim($_GET['kelas']) : '';
if (!empty($filterKelas) && strtolower($filterKelas) !== 'all' && strtolower($filterKelas) !== 'semua') {
    $videos = array_values(array_filter($videos, function($v) use ($filterKelas) {
        return isset($v['kelas']) && strcasecmp(trim($v['kelas']), $filterKelas) === 0;
    }));
}

echo json_encode([
    'status' => 'success',
    'total' => count($videos),
    'data' => $videos
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
?>

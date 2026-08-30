<?php
/**
 * API PENGUMPULAN VIDEO TIKTOK KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 * Disimpan ke file/videos.json dan file/videos.txt (HestiaCP / Apache / Nginx PHP-FPM)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'status' => 'error',
        'message' => 'Hanya menerima request POST'
    ]);
    exit;
}

// Ambil input JSON atau Form POST
$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

if (!$data) {
    $data = $_POST;
}

$nama = isset($data['nama']) ? trim(strip_tags($data['nama'])) : '';
$kelas = isset($data['kelas']) ? trim(strip_tags($data['kelas'])) : '';
$kelompok = isset($data['kelompok']) ? trim(strip_tags($data['kelompok'])) : '';
$judul = isset($data['judul']) ? trim(strip_tags($data['judul'])) : '';
$linkTikTok = isset($data['link_tiktok']) ? trim(strip_tags($data['link_tiktok'])) : '';
$deskripsi = isset($data['deskripsi']) ? trim(strip_tags($data['deskripsi'])) : '';

// Validasi Kelengkapan Data
if (empty($nama) || empty($kelas) || empty($kelompok) || empty($judul) || empty($linkTikTok)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Nama, Kelas, Kelompok, Judul Video, dan Link TikTok wajib diisi lengkap.'
    ]);
    exit;
}

// Validasi URL TikTok
if (!filter_var($linkTikTok, FILTER_VALIDATE_URL) || (!str_contains($linkTikTok, 'tiktok.com') && !str_contains($linkTikTok, 'vt.tiktok.com'))) {
    // Beri toleransi jika URL valid secara umum
    if (!filter_var($linkTikTok, FILTER_VALIDATE_URL)) {
        echo json_encode([
            'status' => 'error',
            'message' => 'Format URL link TikTok tidak valid. Pastikan menyertakan https://'
        ]);
        exit;
    }
}

date_default_timezone_set('Asia/Jakarta');
$waktu = date('Y-m-d H:i:s');
$id = 'vid_' . time() . '_' . substr(md5(uniqid(rand(), true)), 0, 6);

$newVideo = [
    'id' => $id,
    'nama' => $nama,
    'kelas' => $kelas,
    'kelompok' => $kelompok,
    'judul' => $judul,
    'link_tiktok' => $linkTikTok,
    'deskripsi' => $deskripsi,
    'waktu' => $waktu
];

$dir = __DIR__ . '/file';
if (!is_dir($dir)) {
    mkdir($dir, 0755, true);
}

$jsonFilePath = $dir . '/videos.json';
$videos = [];
if (file_exists($jsonFilePath)) {
    $existingContent = file_get_contents($jsonFilePath);
    $decoded = json_decode($existingContent, true);
    if (is_array($decoded)) {
        $videos = $decoded;
    }
}

// Tambahkan di awal daftar (terbaru di atas)
array_unshift($videos, $newVideo);

// Simpan JSON dengan file locking
$jsonSaved = file_put_contents(
    $jsonFilePath,
    json_encode($videos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    LOCK_EX
);

// Simpan log teks cadangan
$logLine = sprintf(
    "[%s] | ID: %s | Kelas: %-5s | Kelompok: %-12s | Nama: %-30s | Judul: %-40s | Link: %s\n",
    $waktu,
    $id,
    $kelas,
    $kelompok,
    $nama,
    $judul,
    $linkTikTok
);
$txtFilePath = $dir . '/videos.txt';
@file_put_contents($txtFilePath, $logLine, FILE_APPEND | LOCK_EX);

if ($jsonSaved !== false) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Video TikTok berhasil diunggah ke galeri karya!',
        'data' => $newVideo
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Gagal menyimpan ke file/videos.json. Periksa izin permission folder file/'
    ]);
}
?>

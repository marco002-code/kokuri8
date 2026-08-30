<?php
/**
 * API PENCATAT SKOR PRETEST KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 * Disimpan ke file/score.txt (HestiaCP / Apache / Nginx PHP-FPM)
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
$skor = isset($data['skor']) ? intval($data['skor']) : 0;
$benar = isset($data['benar']) ? intval($data['benar']) : 0;
$salah = isset($data['salah']) ? intval($data['salah']) : 0;
$totalSoal = isset($data['total_soal']) ? intval($data['total_soal']) : 20;

if (empty($nama) || empty($kelas)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Nama dan kelas wajib diisi'
    ]);
    exit;
}

// Format baris log
date_default_timezone_set('Asia/Jakarta');
$waktu = date('Y-m-d H:i:s');
$logLine = sprintf(
    "[%s] | Nama: %-35s | Kelas: %-5s | Skor: %3d/100 | Benar: %2d | Salah: %2d\n",
    $waktu,
    $nama,
    $kelas,
    $skor,
    $benar,
    $salah
);

// Simpan ke file/score.txt
$dir = __DIR__ . '/file';
if (!is_dir($dir)) {
    mkdir($dir, 0755, true);
}

$scoreFilePath = $dir . '/score.txt';
$result = file_put_contents($scoreFilePath, $logLine, FILE_APPEND | LOCK_EX);

if ($result !== false) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Skor berhasil dicatat ke file/score.txt',
        'data' => [
            'nama' => $nama,
            'kelas' => $kelas,
            'skor' => $skor,
            'waktu' => $waktu
        ]
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Gagal menulis ke file/score.txt. Periksa permission direktori file/.'
    ]);
}
?>

<?php
/**
 * REKAP NILAI PRETEST KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 * Hestia-CP (Nginx + PHP-FPM)
 */

$scoreFile = __DIR__ . '/file/score.txt';
$lines = file_exists($scoreFile) ? file($scoreFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) : [];

// Filter baris data yang bukan komentar
$records = [];
foreach ($lines as $line) {
    $line = trim($line);
    if (empty($line) || str_starts_with($line, '#') || str_starts_with($line, '=')) {
        continue;
    }
    
    // Parse format: [2026-08-25 20:50:00] | Nama: AHMAD FAADHIL ALKARIM | Kelas: 8A | Skor: 90/100 | Benar: 18 | Salah: 2
    if (preg_match('/\[(.*?)\]\s*\|\s*Nama:\s*(.*?)\s*\|\s*Kelas:\s*(.*?)\s*\|\s*Skor:\s*(.*?)\/100\s*\|\s*Benar:\s*(\d+)\s*\|\s*Salah:\s*(\d+)/', $line, $matches)) {
        $records[] = [
            'waktu' => trim($matches[1]),
            'nama' => trim($matches[2]),
            'kelas' => trim($matches[3]),
            'skor' => intval(trim($matches[4])),
            'benar' => intval(trim($matches[5])),
            'salah' => intval(trim($matches[6]))
        ];
    }
}

// Fitur Download CSV
if (isset($_GET['download']) && $_GET['download'] === 'csv') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename=rekap_skor_kokurikuler_kelas8_' . date('Ymd_His') . '.csv');
    $output = fopen('php://output', 'w');
    fputcsv($output, ['No', 'Waktu Pengiriman', 'Nama Siswa', 'Kelas', 'Skor', 'Benar', 'Salah']);
    foreach ($records as $i => $r) {
        fputcsv($output, [$i + 1, $r['waktu'], $r['nama'], $r['kelas'], $r['skor'], $r['benar'], $r['salah']]);
    }
    fclose($output);
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rekap Skor Pretest Kokurikuler Kelas 8 | SMP Muhammadiyah 1 Yogyakarta</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #064e3b;
      --primary-light: #f0fdf4;
      --accent: #d97706;
      --dark: #0f172a;
      --gray: #64748b;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: #f8fafc;
      color: var(--dark);
      padding: 2rem 1rem;
    }
    .container {
      max-width: 1080px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 16px;
      padding: 2.5rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
      border: 1px solid var(--border);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid var(--border);
      flex-wrap: wrap;
      gap: 1rem;
    }
    .header h2 {
      font-family: 'Outfit', sans-serif;
      color: var(--primary);
      font-size: 1.6rem;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: var(--primary);
      color: #fff;
      padding: 0.65rem 1.25rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.9rem;
      transition: opacity 0.2s;
    }
    .btn:hover { opacity: 0.9; }
    .btn-secondary {
      background: #fff;
      color: var(--dark);
      border: 1px solid var(--border);
    }
    .stats-bar {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-bottom: 2rem;
    }
    @media (max-width: 768px) {
      .stats-bar { grid-template-columns: repeat(2, 1fr); }
    }
    .stat-card {
      background: var(--primary-light);
      padding: 1.25rem;
      border-radius: 12px;
      border: 1px solid rgba(6, 78, 59, 0.15);
    }
    .stat-card h4 { font-size: 1.6rem; color: var(--primary); font-family: 'Outfit'; }
    .stat-card p { font-size: 0.85rem; color: var(--gray); font-weight: 600; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
      margin-top: 1rem;
    }
    th {
      background: var(--primary);
      color: #fff;
      text-align: left;
      padding: 0.85rem 1rem;
      font-weight: 700;
    }
    th:first-child { border-top-left-radius: 8px; }
    th:last-child { border-top-right-radius: 8px; }
    td {
      padding: 0.85rem 1rem;
      border-bottom: 1px solid var(--border);
      color: #334155;
    }
    tr:hover td { background: #f1f5f9; }
    .badge {
      display: inline-block;
      padding: 0.25rem 0.6rem;
      border-radius: 9999px;
      font-weight: 700;
      font-size: 0.78rem;
    }
    .badge-score { background: #d1fae5; color: #065f46; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <h2>Rekap Data Nilai Pretest Kokurikuler</h2>
        <p style="color: var(--gray); font-size: 0.9rem; margin-top: 0.25rem;">
          SMP Muhammadiyah 1 Yogyakarta • Modul Kelas VIII (TP 2026/2027)
        </p>
      </div>
      <div style="display: flex; gap: 0.75rem;">
        <a href="index.html" class="btn btn-secondary">⬅️ Kembali ke Web</a>
        <a href="view_scores.php?download=csv" class="btn">📥 Unduh Excel / CSV</a>
      </div>
    </div>

    <?php
      $total = count($records);
      $avgScore = $total > 0 ? round(array_sum(array_column($records, 'skor')) / $total, 1) : 0;
      $maxScore = $total > 0 ? max(array_column($records, 'skor')) : 0;
    ?>

    <div class="stats-bar">
      <div class="stat-card">
        <h4><?= $total ?></h4>
        <p>Total Siswa Mengerjakan</p>
      </div>
      <div class="stat-card">
        <h4><?= $avgScore ?></h4>
        <p>Rata-rata Nilai</p>
      </div>
      <div class="stat-card">
        <h4><?= $maxScore ?></h4>
        <p>Nilai Tertinggi</p>
      </div>
      <div class="stat-card" style="background: #fffbeb; border-color: rgba(217, 119, 6, 0.2);">
        <h4 style="color: var(--accent);"><?= date('H:i') ?> WIB</h4>
        <p>Status Terkini</p>
      </div>
    </div>

    <div style="overflow-x: auto;">
      <table>
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th>Waktu Submit</th>
            <th>Nama Siswa</th>
            <th>Kelas</th>
            <th>Skor</th>
            <th>Benar</th>
            <th>Salah</th>
          </tr>
        </thead>
        <tbody>
          <?php if (empty($records)): ?>
            <tr>
              <td colspan="7" style="text-align: center; color: var(--gray); padding: 2rem;">
                Belum ada data nilai yang masuk.
              </td>
            </tr>
          <?php else: ?>
            <?php foreach (array_reverse($records) as $idx => $row): ?>
              <tr>
                <td><?= $idx + 1 ?></td>
                <td style="font-size: 0.85rem; color: var(--gray);"><?= htmlspecialchars($row['waktu']) ?></td>
                <td><strong><?= htmlspecialchars($row['nama']) ?></strong></td>
                <td><span class="badge" style="background: #e0e7ff; color: #3730a3;"><?= htmlspecialchars($row['kelas']) ?></span></td>
                <td><span class="badge badge-score"><?= $row['skor'] ?> / 100</span></td>
                <td style="color: #059669; font-weight: 700;"><?= $row['benar'] ?></td>
                <td style="color: #dc2626;"><?= $row['salah'] ?></td>
              </tr>
            <?php endforeach; ?>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>

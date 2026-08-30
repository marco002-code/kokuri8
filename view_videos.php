<?php
/**
 * REKAP PENGUMPULAN VIDEO TIKTOK KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 * Hestia-CP (Nginx + PHP-FPM)
 */

$jsonFile = __DIR__ . '/file/videos.json';
$videos = [];
$message = '';
$messageType = '';

// Baca data JSON yang ada
if (file_exists($jsonFile)) {
    $content = file_get_contents($jsonFile);
    $decoded = json_decode($content, true);
    if (is_array($decoded)) {
        $videos = $decoded;
    }
}

// Handler Hapus Video Terproteksi Token
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'delete') {
    $targetId = isset($_POST['id']) ? trim($_POST['id']) : '';
    $inputToken = isset($_POST['token']) ? trim($_POST['token']) : '';
    
    // Validasi token otorisasi: "muhijunior" atau "2026"
    $validTokens = ['muhijunior', '2026'];
    
    if (in_array(strtolower($inputToken), $validTokens, true)) {
        $initialCount = count($videos);
        $deletedTitle = '';
        
        $videos = array_values(array_filter($videos, function($v) use ($targetId, &$deletedTitle) {
            if (isset($v['id']) && $v['id'] === $targetId) {
                $deletedTitle = $v['judul'] ?? 'Video TikTok';
                return false;
            }
            return true;
        }));
        
        if (count($videos) < $initialCount) {
            file_put_contents(
                $jsonFile,
                json_encode($videos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                LOCK_EX
            );
            $message = "✅ Video \"<strong>" . htmlspecialchars($deletedTitle) . "</strong>\" berhasil dihapus dari galeri & rekap.";
            $messageType = "success";
        } else {
            $message = "⚠️ Data video dengan ID tersebut tidak ditemukan.";
            $messageType = "error";
        }
    } else {
        $message = "❌ Token otorisasi salah! Silakan masukkan token otorisasi guru/admin yang benar.";
        $messageType = "error";
    }
}

// Fitur Download CSV
if (isset($_GET['download']) && $_GET['download'] === 'csv') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename=rekap_video_tiktok_kokurikuler_kelas8_' . date('Ymd_His') . '.csv');
    $output = fopen('php://output', 'w');
    fputcsv($output, ['No', 'ID Video', 'Waktu Kirim', 'Kelas', 'Kelompok', 'Nama Pengirim/Tim', 'Judul Video/Karya', 'Link TikTok', 'Deskripsi']);
    foreach ($videos as $i => $v) {
        fputcsv($output, [
            $i + 1,
            isset($v['id']) ? $v['id'] : '',
            isset($v['waktu']) ? $v['waktu'] : '',
            isset($v['kelas']) ? $v['kelas'] : '',
            isset($v['kelompok']) ? $v['kelompok'] : '',
            isset($v['nama']) ? $v['nama'] : '',
            isset($v['judul']) ? $v['judul'] : '',
            isset($v['link_tiktok']) ? $v['link_tiktok'] : '',
            isset($v['deskripsi']) ? $v['deskripsi'] : ''
        ]);
    }
    fclose($output);
    exit;
}

// Hitung Statistik
$totalVideos = count($videos);
$kelasCounts = [];
foreach ($videos as $v) {
    $k = isset($v['kelas']) ? $v['kelas'] : 'Lainnya';
    $kelasCounts[$k] = ($kelasCounts[$k] ?? 0) + 1;
}
$topKelas = !empty($kelasCounts) ? array_keys($kelasCounts, max($kelasCounts))[0] : '-';
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rekap Pengumpulan Video TikTok Kokurikuler Kelas 8 | SMP Muhammadiyah 1 Yogyakarta</title>
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #064e3b;
      --primary-light: #f0fdf4;
      --accent: #d97706;
      --tiktok: #fe2c55;
      --danger: #dc2626;
      --danger-light: #fee2e2;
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
      max-width: 1240px;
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
      border: none;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    .btn:hover { opacity: 0.9; }
    .btn-secondary {
      background: #fff;
      color: var(--dark);
      border: 1px solid var(--border);
    }
    .btn-tiktok {
      background: #0f172a;
      color: #fff;
      font-size: 0.8rem;
      padding: 0.4rem 0.75rem;
      border-radius: 6px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      transition: background 0.2s;
    }
    .btn-tiktok:hover {
      background: #fe2c55;
    }
    .btn-delete {
      background: var(--danger-light);
      color: var(--danger);
      font-size: 0.8rem;
      padding: 0.4rem 0.75rem;
      border-radius: 6px;
      border: 1px solid rgba(220, 38, 38, 0.2);
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      transition: all 0.2s;
    }
    .btn-delete:hover {
      background: var(--danger);
      color: #ffffff;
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
    
    .alert-banner {
      padding: 1rem 1.25rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
      font-size: 0.92rem;
      line-height: 1.5;
    }
    .alert-success {
      background: #dcfce7;
      color: #15803d;
      border: 1px solid #86efac;
    }
    .alert-error {
      background: #fee2e2;
      color: #b91c1c;
      border: 1px solid #fca5a5;
    }

    .filter-bar {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
      align-items: center;
    }
    .search-input {
      flex: 1;
      min-width: 250px;
      padding: 0.65rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      font-size: 0.9rem;
      font-family: inherit;
    }
    .search-input:focus {
      outline: none;
      border-color: var(--primary);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
      margin-top: 0.5rem;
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
      vertical-align: top;
    }
    tr:hover td { background: #f8fafc; }
    .badge {
      display: inline-block;
      padding: 0.25rem 0.6rem;
      border-radius: 9999px;
      font-weight: 700;
      font-size: 0.78rem;
    }
    .badge-class { background: #e0e7ff; color: #3730a3; }
    .badge-group { background: #fef3c7; color: #92400e; }
    
    .action-cell {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      align-items: stretch;
      min-width: 135px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <h2>Rekap Pengumpulan Video TikTok Scrapbook</h2>
        <p style="color: var(--gray); font-size: 0.9rem; margin-top: 0.25rem;">
          SMP Muhammadiyah 1 Yogyakarta • Projek Kokurikuler Kelas VIII (TP 2026/2027)
        </p>
      </div>
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
        <a href="index.html#galeri" class="btn btn-secondary">⬅️ Galeri Web</a>
        <a href="view_videos.php?download=csv" class="btn">📥 Unduh Excel / CSV</a>
      </div>
    </div>

    <?php if (!empty($message)): ?>
      <div class="alert-banner alert-<?= $messageType ?>">
        <?= $message ?>
      </div>
    <?php endif; ?>

    <div class="stats-bar">
      <div class="stat-card">
        <h4><?= $totalVideos ?></h4>
        <p>Total Video Terkumpul</p>
      </div>
      <div class="stat-card">
        <h4><?= count($kelasCounts) ?> / 8</h4>
        <p>Kelas yang Berpartisipasi</p>
      </div>
      <div class="stat-card">
        <h4><?= $topKelas ?></h4>
        <p>Kelas Teraktif</p>
      </div>
      <div class="stat-card" style="background: #fffbeb; border-color: rgba(217, 119, 6, 0.2);">
        <h4 style="color: var(--accent);"><?= date('H:i') ?> WIB</h4>
        <p>Pembaruan Terkini</p>
      </div>
    </div>

    <div class="filter-bar">
      <input type="text" id="tableSearch" class="search-input" placeholder="🔍 Cari berdasarkan nama siswa, kelompok, kelas, atau judul karya..." onkeyup="filterTable()">
    </div>

    <div style="overflow-x: auto;">
      <table id="videosTable">
        <thead>
          <tr>
            <th style="width: 45px;">No</th>
            <th style="width: 140px;">Waktu Kirim</th>
            <th style="width: 85px;">Kelas</th>
            <th style="width: 110px;">Kelompok</th>
            <th>Nama Pengirim / Tim</th>
            <th>Judul & Deskripsi Video</th>
            <th style="width: 145px; text-align: center;">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <?php if (empty($videos)): ?>
            <tr>
              <td colspan="7" style="text-align: center; color: var(--gray); padding: 2.5rem;">
                Belum ada video TikTok yang dikumpulkan.
              </td>
            </tr>
          <?php else: ?>
            <?php foreach ($videos as $idx => $row): ?>
              <tr>
                <td><?= $idx + 1 ?></td>
                <td style="font-size: 0.85rem; color: var(--gray);"><?= htmlspecialchars($row['waktu'] ?? '-') ?></td>
                <td><span class="badge badge-class"><?= htmlspecialchars($row['kelas'] ?? '-') ?></span></td>
                <td><span class="badge badge-group"><?= htmlspecialchars($row['kelompok'] ?? '-') ?></span></td>
                <td><strong><?= htmlspecialchars($row['nama'] ?? '-') ?></strong></td>
                <td>
                  <strong style="color: var(--primary); display: block; margin-bottom: 0.25rem;">
                    <?= htmlspecialchars($row['judul'] ?? '-') ?>
                  </strong>
                  <p style="font-size: 0.85rem; color: #64748b; line-height: 1.4;">
                    <?= htmlspecialchars($row['deskripsi'] ?? '-') ?>
                  </p>
                </td>
                <td>
                  <div class="action-cell">
                    <?php if (!empty($row['link_tiktok'])): ?>
                      <a href="<?= htmlspecialchars($row['link_tiktok']) ?>" target="_blank" rel="noopener noreferrer" class="btn-tiktok">
                        <span>▶️ Tonton</span>
                      </a>
                    <?php endif; ?>
                    
                    <button type="button" class="btn-delete" onclick="confirmDeleteVideo('<?= htmlspecialchars($row['id'] ?? '', ENT_QUOTES) ?>', '<?= htmlspecialchars(addslashes($row['judul'] ?? 'Video ini'), ENT_QUOTES) ?>')">
                      <span>🗑️ Hapus</span>
                    </button>
                  </div>
                </td>
              </tr>
            <?php endforeach; ?>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Form Tersembunyi untuk Hapus Video -->
  <form id="deleteForm" method="POST" action="view_videos.php" style="display: none;">
    <input type="hidden" name="action" value="delete">
    <input type="hidden" name="id" id="deleteId" value="">
    <input type="hidden" name="token" id="deleteToken" value="">
  </form>

  <script>
    function filterTable() {
      const input = document.getElementById('tableSearch');
      const filter = input.value.toLowerCase();
      const table = document.getElementById('videosTable');
      const trs = table.getElementsByTagName('tr');

      for (let i = 1; i < trs.length; i++) {
        const text = trs[i].textContent || trs[i].innerText;
        if (text.toLowerCase().indexOf(filter) > -1) {
          trs[i].style.display = '';
        } else {
          trs[i].style.display = 'none';
        }
      }
    }

    function confirmDeleteVideo(id, title) {
      if (!id) {
        alert('ID video tidak valid.');
        return;
      }

      const token = prompt('🔐 Otorisasi Guru & Admin\n\nMasukkan Token Keamanan untuk menghapus video:\n"' + title + '"');
      
      if (token === null) {
        // Pengguna membatalkan prompt
        return;
      }

      if (token.trim() === '') {
        alert('⚠️ Token tidak boleh kosong.');
        return;
      }

      // Set input dan submit form
      document.getElementById('deleteId').value = id;
      document.getElementById('deleteToken').value = token.trim();
      document.getElementById('deleteForm').submit();
    }
  </script>
</body>
</html>

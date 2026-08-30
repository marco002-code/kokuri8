/**
 * LOGIKA INTERAKTIF APLIKASI WEB KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA
 * Standalone Client-Side Application (HestiaCP Ready)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderDimensiProfil();
  renderKemitraanMapel();
  renderTemaAdab();
  initScheduleTabs();
  initPretestQuiz();
  initLkpdTabs();
  initKelompokSection();
  initTikTokGallery();
  initTikTokUploadModal();
  renderRubrikPenilaian();
  initBackToTop();
});

/* ==========================================================================
   1. NAVBAR & NAVIGATION INTERACTIONS
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileToggle.innerHTML = isOpen 
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
      });
    });
  }
}

/* ==========================================================================
   2. RENDER DIMENSI PROFIL & KEMITRAAN
   ========================================================================== */
function renderDimensiProfil() {
  const container = document.getElementById('dimensi-container');
  if (!container) return;

  const iconMap = {
    'mosque': `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4"/><path d="m5 10 7-6 7 6v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>`,
    'user-check': `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
    'users': `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  };

  container.innerHTML = APP_DATA.dimensiProfil.map(dim => `
    <div class="card-profil">
      <div class="card-profil-icon">
        ${iconMap[dim.icon] || ''}
      </div>
      <h3>${dim.title}</h3>
      <p>${dim.desc}</p>
      <div class="card-profil-target">
        <strong>Fokus Capaian:</strong> ${dim.target}
      </div>
    </div>
  `).join('');
}

function renderKemitraanMapel() {
  const container = document.getElementById('kemitraan-container');
  if (!container) return;

  container.innerHTML = APP_DATA.kemitraanMapel.map(mapel => `
    <div class="card-mapel ${mapel.color}">
      <span class="peran">${mapel.peran}</span>
      <h4>${mapel.mapel}</h4>
      <p>${mapel.desc}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   3. RENDER 8 TEMA NILAI ADAB
   ========================================================================== */
function renderTemaAdab() {
  const container = document.getElementById('tema-container');
  if (!container) return;

  const iconMap = {
    'utensils': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 11v11"/><path d="M5 2v10a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V2"/><path d="M8 15v7"/></svg>`,
    'door-closed': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/></svg>`,
    'building-2': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>`,
    'users': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    'moon': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    'message-square-heart': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M14.5 8a1.5 1.5 0 0 0-2.12 0L12 8.38l-.38-.38a1.5 1.5 0 0 0-2.12 2.12l.38.38L12 12.62l2.12-2.12.38-.38a1.5 1.5 0 0 0 0-2.12z"/></svg>`,
    'heart-handshake': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    'sprout': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`
  };

  container.innerHTML = APP_DATA.temaAdab.map(t => `
    <div class="card-tema">
      <div class="card-tema-top">
        <div class="card-tema-icon">
          ${iconMap[t.icon] || ''}
        </div>
        <span class="badge-tag badge-gold">Adab Terpuji</span>
      </div>
      <h4>${t.title}</h4>
      <div class="arabic-sub text-arabic">${t.arabic}</div>
      <p class="ringkasan">${t.ringkasan}</p>
      
      <div class="card-tema-box">
        <span>Dalil / Landasan:</span>
        <p>${t.dalil}</p>
      </div>

      <div class="card-tema-box" style="margin-top: 0.5rem; background: var(--primary-50); border-color: rgba(5, 150, 105, 0.2);">
        <span style="color: var(--primary-700);">Ide Konten Scrapbook:</span>
        <p>${t.ideScrapbook}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   4. JADWAL KEGIATAN TABS (DAY-1, DAY-2, DAY-3) & TEACHER SCHEDULE
   ========================================================================== */
function initScheduleTabs() {
  const tabs = document.querySelectorAll('.schedule-tabs-container .tab-btn');
  const panes = document.querySelectorAll('.schedule-tab-content .tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetDay = tab.dataset.day;

      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const activePane = document.getElementById(`schedule-${targetDay}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  renderDay1();
  renderDay2();
  renderDay3();
}

function renderDay1() {
  const container = document.getElementById('schedule-day1');
  if (!container) return;
  const day = APP_DATA.jadwalKegiatan.day1;

  container.innerHTML = `
    <div class="day-header-card">
      <div>
        <span class="badge-tag badge-gold" style="margin-bottom: 0.5rem;">${day.hari} • ${day.tanggal}</span>
        <h3>${day.fokus}</h3>
        <p>${day.deskripsi}</p>
      </div>
      <div>
        <span class="badge-tag badge-emerald" style="background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3);">
          Alokasi: Pembekalan & Desain Naskah
        </span>
      </div>
    </div>

    <div class="section-subtitle" style="margin-bottom: 1.25rem; font-weight: 700; font-size: 1.2rem; color: var(--primary-900);">
      📅 Rundown Kegiatan Hari ke-1 (Rabu, 26 Agustus 2026)
    </div>

    <div class="rundown-timeline">
      ${day.rundown.map(r => `
        <div class="rundown-item ${r.kegiatan.includes('ISTIRAHAT') || r.kegiatan.includes('ISHOMA') ? 'break' : ''}">
          <div class="rundown-time">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${r.jam}
          </div>
          <div class="rundown-content">
            <h4>${r.kegiatan}</h4>
            <p>${r.keterangan}</p>
            ${r.materi && r.materi.length > 0 ? `
              <div class="materi-links-row">
                ${r.materi.map(m => {
                  if (m.action) {
                    return `
                      <a href="#lkpd" onclick="switchLkpdTab('${m.action}'); return false;" class="btn-materi-pill lkpd">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                        <span>${m.nama}</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
                      </a>
                    `;
                  }
                  return `
                    <a href="${encodeURI(m.file)}" target="_blank" rel="noopener noreferrer" class="btn-materi-pill ${m.type}">
                      ${m.type === 'pptx' ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="14" x="3" y="3" rx="2"/><path d="M7 21h10"/><path d="M12 17v4"/></svg>` : ''}
                      ${m.type === 'pdf' ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` : ''}
                      ${m.type === 'video' ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>` : ''}
                      ${m.type === 'form' ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>` : ''}
                      <span>${m.nama}</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                    </a>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
          <div>
            ${r.kegiatan.includes('Pretest') ? '<a href="#pretest" class="badge-tag badge-emerald" style="text-decoration:none;">Pretest Online ➔</a>' : ''}
            ${r.kegiatan.includes('Post Test') ? '<a href="https://forms.gle/QGYYuj4cRxBbAnFf8" target="_blank" rel="noopener noreferrer" class="badge-tag badge-gold" style="text-decoration:none;">Post-Test Form ➔</a>' : ''}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="teacher-table-wrapper">
      <h4>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        Jadwal Guru Pengampu Kokurikuler Hari ke-1 (Kelas VIII A - VIII H)
      </h4>
      <table class="custom-table">
        <thead>
          <tr>
            <th>Jam Pelajaran</th>
            <th>VIII A</th>
            <th>VIII B</th>
            <th>VIII C</th>
            <th>VIII D</th>
            <th>VIII E</th>
            <th>VIII F</th>
            <th>VIII G</th>
            <th>VIII H</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(day.pengampu).map(([jam, kelas]) => `
            <tr>
              <td class="jam-cell">${jam}</td>
              <td>${kelas['8A']}</td>
              <td>${kelas['8B']}</td>
              <td>${kelas['8C']}</td>
              <td>${kelas['8D']}</td>
              <td>${kelas['8E']}</td>
              <td>${kelas['8F']}</td>
              <td>${kelas['8G']}</td>
              <td>${kelas['8H']}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--neutral-600); font-style: italic;">
        * Koordinator Pengumpulan Post Test: Kelas 8A-8C (Bu Ana) | Kelas 8D-8F (Bu Izzah) | Kelas 8G-8H (Bu Lisa)
      </div>
    </div>
  `;
}

function renderDay2() {
  const container = document.getElementById('schedule-day2');
  if (!container) return;
  const day = APP_DATA.jadwalKegiatan.day2;

  container.innerHTML = `
    <div class="day-header-card" style="background: linear-gradient(135deg, #1e3a8a, #0f172a);">
      <div>
        <span class="badge-tag badge-gold" style="margin-bottom: 0.5rem;">${day.hari} • ${day.tanggal}</span>
        <h3>${day.fokus}</h3>
        <p>${day.deskripsi}</p>
      </div>
      <div>
        <span class="badge-tag badge-emerald" style="background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3);">
          Alokasi: Produksi & Video TikTok
        </span>
      </div>
    </div>

    <div class="section-subtitle" style="margin-bottom: 1.25rem; font-weight: 700; font-size: 1.2rem; color: var(--primary-900);">
      📅 Rundown Kegiatan Hari ke-2 (Kamis, 27 Agustus 2026)
    </div>

    <div class="rundown-timeline">
      ${day.rundown.map(r => `
        <div class="rundown-item ${r.kegiatan.includes('ISTIRAHAT') || r.kegiatan.includes('ISHOMA') ? 'break' : ''}">
          <div class="rundown-time">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${r.jam}
          </div>
          <div class="rundown-content">
            <h4>${r.kegiatan}</h4>
            <p>${r.keterangan}</p>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="tiktok-box">
      <div>
        <h4>📱 Format Publikasi Konten TikTok (30 - 60 Detik)</h4>
        <p style="color: rgba(255,255,255,0.8); font-size: 0.88rem;">Dokumentasikan proses pembuatan, kolaborasi tim, dan pesan adab Islam pada karya scrapbook kelompokmu.</p>
      </div>
      <div class="tiktok-tags">
        ${day.tiktokHashtags.map(tag => `<span class="hashtag-pill">${tag}</span>`).join('')}
      </div>
    </div>

    <div class="teacher-table-wrapper" style="margin-top: 2rem;">
      <h4>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        Jadwal Guru Pengampu Kokurikuler Hari ke-2 (Kelas VIII A - VIII H)
      </h4>
      <table class="custom-table">
        <thead>
          <tr>
            <th>Jam Pelajaran</th>
            <th>VIII A</th>
            <th>VIII B</th>
            <th>VIII C</th>
            <th>VIII D</th>
            <th>VIII E</th>
            <th>VIII F</th>
            <th>VIII G</th>
            <th>VIII H</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(day.pengampu).map(([jam, kelas]) => `
            <tr>
              <td class="jam-cell">${jam}</td>
              <td>${kelas['8A']}</td>
              <td>${kelas['8B']}</td>
              <td>${kelas['8C']}</td>
              <td>${kelas['8D']}</td>
              <td>${kelas['8E']}</td>
              <td>${kelas['8F']}</td>
              <td>${kelas['8G']}</td>
              <td>${kelas['8H']}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderDay3() {
  const container = document.getElementById('schedule-day3');
  if (!container) return;
  const day = APP_DATA.jadwalKegiatan.day3;

  container.innerHTML = `
    <div class="day-header-card" style="background: linear-gradient(135deg, #065f46, #064e3b);">
      <div>
        <span class="badge-tag badge-gold" style="margin-bottom: 0.5rem;">${day.hari} • ${day.tanggal}</span>
        <h3>${day.fokus}</h3>
        <p>${day.deskripsi}</p>
      </div>
      <div>
        <span class="badge-tag badge-emerald" style="background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3);">
          Gelar Karya & Mini Gallery Walk
        </span>
      </div>
    </div>

    <div class="section-subtitle" style="margin-bottom: 1.25rem; font-weight: 700; font-size: 1.2rem; color: var(--primary-900);">
      🎉 Puncak Unjuk Karya (Senin, 31 Agustus 2026)
    </div>

    <div class="rundown-timeline">
      ${day.rundown.map(r => `
        <div class="rundown-item">
          <div class="rundown-time" style="color: var(--accent-gold-dark);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${r.jam}
          </div>
          <div class="rundown-content">
            <h4>${r.kegiatan}</h4>
            <p>${r.keterangan}</p>
          </div>
          <div>
            <span class="badge-tag badge-gold">Expo Muhijunior</span>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="card-profil" style="margin-top: 2rem; background: #ffffff; border-left: 5px solid var(--accent-gold);">
      <h3>Ketentuan Gelar Karya & Mini Gallery Walk</h3>
      <p style="margin-top: 0.5rem;">
        1. Setiap kelompok menata karya scrapbook di meja pameran yang telah disiapkan di selasar/aula sekolah.<br>
        2. Menyiapkan perangkat untuk memutar video dokumentasi TikTok berdurasi 30-60 detik.<br>
        3. Dua anggota kelompok bertugas sebagai presenter penjaga stan, sementara anggota lainnya melakukan kunjungan apresiasi (gallery walk) ke stan kelompok lain.<br>
        4. Pengunjung dan guru memberikan apresiasi berdasarkan rubrik keimanan, kemandirian, dan kreativitas visual.
      </p>
    </div>
  `;
}

/* ==========================================================================
   5. INTERACTIVE PRETEST / POSTTEST QUIZ (WITH IDENTITY GATE & SCORE RECORDING)
   ========================================================================== */
function initPretestQuiz() {
  const quizForm = document.getElementById('quiz-form');
  const questionsList = document.getElementById('quiz-questions-list');
  const progressBar = document.getElementById('quiz-progress');
  const resultBox = document.getElementById('quiz-result');
  const answeredBadge = document.getElementById('answered-counter');

  if (!questionsList || !quizForm) return;

  const totalQuestions = APP_DATA.soalPretest.length;
  let currentQuestionIndex = 0;
  let studentData = {
    nama: '',
    kelas: ''
  };

  // 1. Initial State: Render Identity Gate Card
  renderIdentityGate();

  function renderIdentityGate() {
    if (progressBar) progressBar.style.width = '0%';
    if (answeredBadge) answeredBadge.textContent = 'Menunggu Input Data';
    if (resultBox) resultBox.classList.remove('show');

    questionsList.innerHTML = `
      <div class="quiz-identity-card" id="identity-gate-card">
        <h4>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Identitas Peserta Pretest
        </h4>
        <p>Sebelum membuka lembar soal kuis, silakan masukkan Nama Lengkap dan pilih Kelas Anda. Hasil pretest akan otomatis direkam ke dalam database nilai.</p>

        <div class="identity-form-grid">
          <div class="form-group">
            <label for="input-student-name">Nama Lengkap Siswa *</label>
            <input type="text" id="input-student-name" class="form-control" placeholder="Contoh: AHMAD FAADHIL ALKARIM" required autocomplete="name">
          </div>

          <div class="form-group">
            <label for="input-student-class">Kelas *</label>
            <select id="input-student-class" class="form-control" required>
              <option value="" disabled selected>-- Pilih Kelas --</option>
              <option value="8A">Kelas VIII A</option>
              <option value="8B">Kelas VIII B</option>
              <option value="8C">Kelas VIII C</option>
              <option value="8D">Kelas VIII D</option>
              <option value="8E">Kelas VIII E</option>
              <option value="8F">Kelas VIII F</option>
              <option value="8G">Kelas VIII G</option>
              <option value="8H">Kelas VIII H</option>
            </select>
          </div>
        </div>

        <div style="display: flex; justify-content: flex-end;">
          <button type="button" class="btn-primary" id="btn-start-quiz" style="padding: 0.75rem 1.75rem; font-size: 0.96rem;">
            Mulai Mengerjakan Pretest
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-start-quiz')?.addEventListener('click', handleStartQuiz);
    document.getElementById('input-student-name')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleStartQuiz();
      }
    });
  }

  function handleStartQuiz() {
    const nameInput = document.getElementById('input-student-name');
    const classInput = document.getElementById('input-student-class');

    const nama = nameInput ? nameInput.value.trim().toUpperCase() : '';
    const kelas = classInput ? classInput.value : '';

    if (!nama) {
      alert('Mohon masukkan Nama Lengkap Anda terlebih dahulu.');
      nameInput?.focus();
      return;
    }

    if (!kelas) {
      alert('Mohon pilih Kelas Anda.');
      classInput?.focus();
      return;
    }

    studentData.nama = nama;
    studentData.kelas = kelas;

    // Render paginated question view
    renderPaginatedQuestions();
  }

  function renderPaginatedQuestions() {
    currentQuestionIndex = 0;
    if (answeredBadge) answeredBadge.textContent = `0 / ${totalQuestions} Terjawab`;

    questionsList.innerHTML = `
      <!-- Participant Header Bar -->
      <div class="participant-badge-bar">
        <div class="participant-info">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>${studentData.nama}</span>
          <span class="badge-tag badge-gold">Kelas ${studentData.kelas}</span>
        </div>
        <button type="button" class="btn-secondary" id="btn-change-identity" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;">
          Ganti Nama/Kelas
        </button>
      </div>

      <!-- Top Number Navigator (1 - 20) -->
      <div class="quiz-nav-grid-wrapper">
        <div class="quiz-nav-grid-header">
          <span style="font-size: 0.88rem; font-weight: 700; color: var(--neutral-700);">Daftar Nomor Soal:</span>
          <span style="font-size: 0.8rem; color: var(--neutral-500);">(Klik nomor untuk lompat ke soal)</span>
        </div>
        <div class="quiz-nav-grid" id="quiz-number-chips">
          ${APP_DATA.soalPretest.map((q, idx) => `
            <button type="button" class="quiz-nav-chip ${idx === 0 ? 'active' : ''}" data-step="${idx}">
              ${idx + 1}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Questions Container (One per page) -->
      <div class="quiz-steps-wrapper">
        ${APP_DATA.soalPretest.map((q, idx) => `
          <div class="quiz-question-step ${idx === 0 ? 'active' : ''}" id="q-step-${idx}">
            <div class="question-number-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span>Soal Nomor ${idx + 1} dari ${totalQuestions}</span>
            </div>
            <div class="question-text">${q.pertanyaan}</div>
            <div class="options-grid">
              ${q.opsi.map(opt => `
                <label class="option-label" data-qid="${q.id}">
                  <input type="radio" name="soal_${q.id}" value="${opt.key}">
                  <span class="option-key">${opt.key}.</span>
                  <span class="option-text">${opt.text}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Pagination Controls (Back - Next - Submit) -->
      <div class="quiz-pagination-controls">
        <div class="left-group">
          <button type="button" class="btn-secondary" id="btn-quiz-prev" style="padding: 0.65rem 1.25rem; font-size: 0.92rem;" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            Sebelumnya
          </button>
        </div>

        <div class="center-group">
          <span id="quiz-step-indicator" style="font-weight: 700; color: var(--primary-900); font-size: 0.92rem;">
            Halaman 1 / ${totalQuestions}
          </span>
        </div>

        <div class="right-group">
          <button type="button" class="btn-primary" id="btn-quiz-next" style="padding: 0.65rem 1.4rem; font-size: 0.92rem;">
            Selanjutnya
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <button type="submit" class="btn-primary" id="btn-submit-quiz" style="display: none; background: linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark)); padding: 0.65rem 1.4rem; font-size: 0.92rem;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            Kirim & Simpan Skor
          </button>
        </div>
      </div>
    `;

    // DOM Controls
    const prevBtn = document.getElementById('btn-quiz-prev');
    const nextBtn = document.getElementById('btn-quiz-next');
    const submitBtn = document.getElementById('btn-submit-quiz');
    const stepIndicator = document.getElementById('quiz-step-indicator');
    const navChips = document.querySelectorAll('.quiz-nav-chip');
    const questionSteps = document.querySelectorAll('.quiz-question-step');

    document.getElementById('btn-change-identity')?.addEventListener('click', () => {
      if (confirm('Kembali ke form identitas? Jawaban yang belum dikirim akan direset.')) {
        renderIdentityGate();
      }
    });

    function goToStep(index) {
      if (index < 0 || index >= totalQuestions) return;
      currentQuestionIndex = index;

      questionSteps.forEach((step, idx) => {
        step.classList.toggle('active', idx === currentQuestionIndex);
      });

      navChips.forEach((chip, idx) => {
        chip.classList.toggle('active', idx === currentQuestionIndex);
      });

      if (prevBtn) prevBtn.disabled = (currentQuestionIndex === 0);
      
      if (currentQuestionIndex === totalQuestions - 1) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'inline-flex';
      } else {
        if (nextBtn) nextBtn.style.display = 'inline-flex';
        if (submitBtn) submitBtn.style.display = 'none';
      }

      if (stepIndicator) {
        stepIndicator.textContent = `Halaman ${currentQuestionIndex + 1} / ${totalQuestions}`;
      }
    }

    prevBtn?.addEventListener('click', () => {
      if (currentQuestionIndex > 0) goToStep(currentQuestionIndex - 1);
    });

    nextBtn?.addEventListener('click', () => {
      if (currentQuestionIndex < totalQuestions - 1) goToStep(currentQuestionIndex + 1);
    });

    navChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const step = parseInt(chip.dataset.step, 10);
        goToStep(step);
      });
    });
  }

  // Option selection handler
  quizForm.addEventListener('change', (e) => {
    if (e.target.type === 'radio') {
      const qid = parseInt(e.target.name.replace('soal_', ''), 10);
      const qIdx = qid - 1;

      const parentStep = document.getElementById(`q-step-${qIdx}`);
      if (parentStep) {
        parentStep.querySelectorAll('.option-label').forEach(lbl => lbl.classList.remove('selected'));
        const activeLabel = e.target.closest('.option-label');
        if (activeLabel) activeLabel.classList.add('selected');
      }

      const targetChip = document.querySelector(`.quiz-nav-chip[data-step="${qIdx}"]`);
      if (targetChip) targetChip.classList.add('answered');

      const answeredCount = quizForm.querySelectorAll('input[type="radio"]:checked').length;
      const pct = (answeredCount / totalQuestions) * 100;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (answeredBadge) answeredBadge.textContent = `${answeredCount} / ${totalQuestions} Terjawab`;
    }
  });

  // Handle Form Submit & Record to Database/File (score.txt)
  quizForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    let correctCount = 0;
    let wrongCount = 0;

    APP_DATA.soalPretest.forEach(q => {
      const selected = quizForm.querySelector(`input[name="soal_${q.id}"]:checked`);
      if (selected && selected.value === q.kunci) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const finalScore = Math.round((correctCount / totalQuestions) * 100);

    let predikat = "";
    let pesan = "";

    if (finalScore >= 90) {
      predikat = "Mumtaz (Istimewa)";
      pesan = "Masya Allah! Pemahaman adab-adab Islam dan materi kokurikuler Anda sangat mendalam dan luar biasa!";
    } else if (finalScore >= 75) {
      predikat = "Jayyid Jiddan (Sangat Baik)";
      pesan = "Alhamdulillah! Penguasaan materi adab dan konsep kokurikuler Anda sudah sangat baik.";
    } else if (finalScore >= 60) {
      predikat = "Jayyid (Baik)";
      pesan = "Bagus! Anda telah memahami konsep dasar adab, silakan tingkatkan lagi saat kegiatan berlangsung.";
    } else {
      predikat = "Maqbul (Cukup)";
      pesan = "Tetap semangat belajar! Manfaatkan materi modul dan bimbingan guru pengampu untuk memperdalam adab Islam.";
    }

    // Save record to backend/file (save_score.php -> file/score.txt)
    const payload = {
      nama: studentData.nama,
      kelas: studentData.kelas,
      skor: finalScore,
      benar: correctCount,
      salah: wrongCount,
      total_soal: totalQuestions
    };

    // Client-side local backup
    try {
      const history = JSON.parse(localStorage.getItem('kokuri8_scores') || '[]');
      history.push({ ...payload, waktu: new Date().toISOString() });
      localStorage.setItem('kokuri8_scores', JSON.stringify(history));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }

    // Send to save_score.php
    let saveStatusText = 'Menyimpan hasil ke database...';
    try {
      const resp = await fetch('save_score.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        saveStatusText = '✅ Hasil pretest berhasil dicatat di file/score.txt';
      } else {
        saveStatusText = 'ℹ️ Skor berhasil dihitung dan dicatat di sesi lokal.';
      }
    } catch (err) {
      saveStatusText = 'ℹ️ Skor berhasil dihitung dan dicatat di sesi lokal.';
    }

    // Render result box (Score Only - No Answer Keys Revealed)
    if (resultBox) {
      resultBox.innerHTML = `
        <div style="margin-bottom: 1rem;">
          <span class="badge-tag badge-emerald" style="background: rgba(255,255,255,0.2); color: #fff; border-color: rgba(255,255,255,0.3);">
            👤 ${studentData.nama} • Kelas ${studentData.kelas}
          </span>
        </div>

        <div class="result-score-circle">
          <span class="number">${finalScore}</span>
          <span class="label">SKOR ANDA</span>
        </div>
        <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--white);">${predikat}</h3>
        <p style="color: rgba(255,255,255,0.85); max-width: 600px; margin: 0 auto 1.25rem; font-size: 1rem;">
          ${pesan}
        </p>

        <div style="background: rgba(255,255,255,0.12); padding: 0.75rem 1.25rem; border-radius: var(--radius-md); max-width: 500px; margin: 0 auto 1.5rem; font-size: 0.88rem; color: #a7f3d0;">
          ${saveStatusText}
        </div>

        <div class="result-details">
          <div class="result-detail-item">
            <h5 style="color: #34d399;">${correctCount}</h5>
            <p>Jawaban Benar</p>
          </div>
          <div class="result-detail-item">
            <h5 style="color: #f87171;">${wrongCount}</h5>
            <p>Jawaban Kurang Tepat</p>
          </div>
          <div class="result-detail-item">
            <h5 style="color: #fbbf24;">${totalQuestions}</h5>
            <p>Total Soal</p>
          </div>
        </div>

        <button type="button" class="btn-secondary" id="btn-retest" style="border-radius: var(--radius-full); padding: 0.75rem 2rem;">
          🔄 Ulangi Pretest / Ganti Peserta
        </button>
      `;

      resultBox.classList.add('show');
      resultBox.scrollIntoView({ behavior: 'smooth' });

      // Retake listener
      document.getElementById('btn-retest')?.addEventListener('click', () => {
        quizForm.reset();
        renderIdentityGate();
        quizForm.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });
}

/* ==========================================================================
   6. LKPD VIEWER & PRINTABLE TEMPLATES
   ========================================================================== */
window.switchLkpdTab = function(targetLkpd) {
  const lkpdButtons = document.querySelectorAll('.lkpd-nav-btn');
  const lkpdContents = document.querySelectorAll('.lkpd-tab-pane');

  lkpdButtons.forEach(b => {
    if (b.dataset.lkpd === targetLkpd) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  lkpdContents.forEach(c => {
    if (c.id === `content-${targetLkpd}`) {
      c.classList.add('active');
    } else {
      c.classList.remove('active');
    }
  });

  const section = document.getElementById('lkpd');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

function initLkpdTabs() {
  const lkpdButtons = document.querySelectorAll('.lkpd-nav-btn');
  const lkpdContents = document.querySelectorAll('.lkpd-tab-pane');

  lkpdButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLkpd = btn.dataset.lkpd;
      window.switchLkpdTab(targetLkpd);
    });
  });

  renderLkpd1();
  renderLkpd2();
  renderLkpd3();
}

function renderLkpd1() {
  const pane = document.getElementById('content-lkpd1');
  if (!pane) return;
  const data = APP_DATA.lkpdData.lkpd1;

  pane.innerHTML = `
    <div class="lkpd-card">
      <div class="lkpd-header">
        <div>
          <span class="badge-tag badge-emerald" style="margin-bottom: 0.5rem;">${data.kode} • ${data.mapel}</span>
          <h3>${data.judul}</h3>
          <p style="color: var(--neutral-600); font-size: 0.9rem;">Alokasi Waktu: ${data.alokasi}</p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 1.05rem; margin-bottom: 0.5rem; color: var(--primary-900);">Petunjuk Pengerjaan:</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.92rem; color: var(--neutral-700); line-height: 1.6;">
          ${data.panduan.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>

      <div class="lkpd-study-case">
        <h4>📖 Narasi Kasus Keseharian di Lingkungan Sekolah:</h4>
        <p>"${data.studiKasus}"</p>
      </div>

      <h4 style="font-size: 1.05rem; margin-bottom: 0.75rem; color: var(--primary-900);">Tabel Identifikasi & Solusi Adab:</h4>
      <table class="table-lkpd">
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th style="width: 45%;">Perilaku yang Kurang Sesuai Adab</th>
            <th>Solusi & Adab yang Seharusnya Ditunjukkan</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align: center;">1</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
          <tr>
            <td style="text-align: center;">2</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
          <tr>
            <td style="text-align: center;">3</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
          <tr>
            <td style="text-align: center;">4</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
          <tr>
            <td style="text-align: center;">5</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
          <tr>
            <td style="text-align: center;">6</td>
            <td style="min-height: 45px;"></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderLkpd2() {
  const pane = document.getElementById('content-lkpd2');
  if (!pane) return;
  const data = APP_DATA.lkpdData.lkpd2;

  pane.innerHTML = `
    <div class="lkpd-card">
      <div class="lkpd-header">
        <div>
          <span class="badge-tag badge-emerald" style="margin-bottom: 0.5rem;">${data.kode} • ${data.mapel}</span>
          <h3>${data.judul}</h3>
          <p style="color: var(--neutral-600); font-size: 0.9rem;">Alokasi Waktu: ${data.alokasi}</p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 1.05rem; margin-bottom: 0.5rem; color: var(--primary-900);">Petunjuk & Instruksi:</h4>
        <p style="font-size: 0.92rem; color: var(--neutral-700); line-height: 1.6;">${data.instruksi}</p>
      </div>

      <h4 style="font-size: 1.05rem; margin-bottom: 0.75rem; color: var(--primary-900);">Struktur Babak Naskah Cerpen Scrapbook:</h4>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem; margin-bottom: 1.5rem;">
        ${data.strukturCerita.map((st, idx) => `
          <div style="background: var(--neutral-50); border: 1.5px solid var(--neutral-200); border-radius: var(--radius-md); padding: 1.25rem;">
            <span class="badge-tag badge-gold" style="margin-bottom: 0.5rem;">Babak ${idx + 1}: ${st.babak}</span>
            <p style="font-size: 0.88rem; color: var(--neutral-700);">${st.desc}</p>
          </div>
        `).join('')}
      </div>

      <div class="card-profil-target" style="border-left-color: var(--primary-700);">
        <strong>💡 Tips Literasi:</strong> Untuk naskah cerita utuh, silakan disiapkan dalam bentuk teks hasil cetak (print) atau tulisan kaligrafi/lettering yang rapi sehingga siap digunting dan ditempelkan pada media scrapbook hari ke-2.
      </div>
    </div>
  `;
}

function renderLkpd3() {
  const pane = document.getElementById('content-lkpd3');
  if (!pane) return;
  const data = APP_DATA.lkpdData.lkpd3;

  pane.innerHTML = `
    <div class="lkpd-card">
      <div class="lkpd-header">
        <div>
          <span class="badge-tag badge-emerald" style="margin-bottom: 0.5rem;">${data.kode} • ${data.mapel}</span>
          <h3>${data.judul}</h3>
          <p style="color: var(--neutral-600); font-size: 0.9rem;">Alokasi Waktu: ${data.alokasi}</p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 1.05rem; margin-bottom: 0.5rem; color: var(--primary-900);">5 Ketentuan Ilustrasi & Visual Scrapbook:</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.92rem; color: var(--neutral-700); line-height: 1.6;">
          ${data.ketentuanVisual.map(kv => `<li>${kv}</li>`).join('')}
        </ul>
      </div>

      <h4 style="font-size: 1.05rem; margin-bottom: 0.75rem; color: var(--primary-900);">Rencana Perlengkapan & Pembagian Peran Kelompok:</h4>
      <table class="table-lkpd">
        <thead>
          <tr>
            <th style="width: 30%;">Aspek Persiapan</th>
            <th>Rincian Tugas & Perlengkapan</th>
          </tr>
        </thead>
        <tbody>
          ${data.tabelKebutuhan.map(tb => `
            <tr>
              <td style="font-weight: 700; color: var(--neutral-900);">${tb.nama}</td>
              <td>${tb.contoh}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

/* ==========================================================================
   7. DAFTAR KELOMPOK (KELAS 8A - 8H) WITH REAL-TIME SEARCH & CLASS FILTER
   ========================================================================== */
let activeSelectedClass = '8A';

function initKelompokSection() {
  const classPillContainer = document.getElementById('class-pills');
  const searchInput = document.getElementById('search-student');

  if (!classPillContainer) return;

  const classes = Object.keys(APP_DATA.daftarKelompok);

  // Render class buttons
  classPillContainer.innerHTML = classes.map(cls => `
    <button type="button" class="class-pill ${cls === activeSelectedClass ? 'active' : ''}" data-class="${cls}">
      Kelas ${cls}
    </button>
  `).join('');

  classPillContainer.querySelectorAll('.class-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeSelectedClass = btn.dataset.class;
      classPillContainer.querySelectorAll('.class-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderKelompokView(searchInput ? searchInput.value : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderKelompokView(e.target.value.trim().toLowerCase());
    });
  }

  renderKelompokView('');
}

function renderKelompokView(query = '') {
  const container = document.getElementById('kelompok-grid-container');
  if (!container) return;

  const dataClass = APP_DATA.daftarKelompok[activeSelectedClass];
  if (!dataClass) return;

  // Filter students if search query is typed
  let k1 = dataClass.kelompok1;
  let k2 = dataClass.kelompok2;

  if (query) {
    k1 = k1.filter(name => name.toLowerCase().includes(query));
    k2 = k2.filter(name => name.toLowerCase().includes(query));
  }

  container.innerHTML = `
    <div class="kelompok-card">
      <div class="kelompok-card-header">
        <div>
          <span class="badge-tag badge-emerald" style="margin-bottom: 0.35rem;">Kelas ${activeSelectedClass}</span>
          <h4>Kelompok 1</h4>
        </div>
        <span class="badge-tag badge-gold">${k1.length} Anggota</span>
      </div>
      <ul class="student-list">
        ${k1.length > 0 ? k1.map((name, i) => `
          <li class="student-item">
            <span class="student-no">${i + 1}</span>
            <span>${name}</span>
          </li>
        `).join('') : '<li style="color: var(--neutral-400); font-style: italic; padding: 1rem;">Tidak ada siswa yang sesuai pencarian</li>'}
      </ul>
    </div>

    <div class="kelompok-card">
      <div class="kelompok-card-header">
        <div>
          <span class="badge-tag badge-emerald" style="margin-bottom: 0.35rem;">Kelas ${activeSelectedClass}</span>
          <h4>Kelompok 2</h4>
        </div>
        <span class="badge-tag badge-gold">${k2.length} Anggota</span>
      </div>
      <ul class="student-list">
        ${k2.length > 0 ? k2.map((name, i) => `
          <li class="student-item">
            <span class="student-no">${i + 1}</span>
            <span>${name}</span>
          </li>
        `).join('') : '<li style="color: var(--neutral-400); font-style: italic; padding: 1rem;">Tidak ada siswa yang sesuai pencarian</li>'}
      </ul>
    </div>
  `;
}

/* ==========================================================================
   8. RUBRIK PENILAIAN FORMATIF (DIMENSI PROFIL LULUSAN)
   ========================================================================== */
function renderRubrikPenilaian() {
  const container = document.getElementById('rubrik-container');
  if (!container) return;

  container.innerHTML = APP_DATA.rubrikPenilaian.map(r => `
    <div class="rubrik-card">
      <span class="badge-tag badge-emerald" style="margin-bottom: 0.5rem;">Dimensi: ${r.dimensi}</span>
      <h4>${r.aspek}</h4>
      <div class="rubrik-scale-grid" style="margin-top: 1rem;">
        <div class="scale-box top">
          <h5 style="color: var(--primary-800);">Skor 4 (Sangat Baik)</h5>
          <p>${r.skala[4].replace('Sangat Baik: ', '')}</p>
        </div>
        <div class="scale-box">
          <h5 style="color: #2563eb;">Skor 3 (Baik)</h5>
          <p>${r.skala[3].replace('Baik: ', '')}</p>
        </div>
        <div class="scale-box">
          <h5 style="color: var(--accent-gold-dark);">Skor 2 (Cukup)</h5>
          <p>${r.skala[2].replace('Cukup: ', '')}</p>
        </div>
        <div class="scale-box">
          <h5 style="color: #dc2626;">Skor 1 (Kurang)</h5>
          <p>${r.skala[1].replace('Kurang: ', '')}</p>
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   9. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   10. GALERI VIDEO TIKTOK & UPLOAD KARYA SISWA
   ========================================================================== */
let allTikTokVideos = [];
let currentGalleryClass = 'all';
let currentGallerySearch = '';

async function initTikTokGallery() {
  const container = document.getElementById('tiktok-gallery-grid');
  if (!container) return;

  // Initialize with starter dataset from data.js
  allTikTokVideos = Array.isArray(APP_DATA.galeriTikTok) ? [...APP_DATA.galeriTikTok] : [];

  // Merge with localStorage if available
  try {
    const localVideos = JSON.parse(localStorage.getItem('kokuri8_videos') || '[]');
    if (Array.isArray(localVideos) && localVideos.length > 0) {
      localVideos.forEach(lv => {
        if (!allTikTokVideos.some(v => v.id === lv.id || (v.link_tiktok === lv.link_tiktok && v.nama === lv.nama))) {
          allTikTokVideos.unshift(lv);
        }
      });
    }
  } catch (e) {
    console.warn('LocalStorage videos read error:', e);
  }

  // Fetch latest from backend API (get_videos.php)
  try {
    const resp = await fetch('get_videos.php');
    if (resp.ok) {
      const result = await resp.json();
      if (result.status === 'success' && Array.isArray(result.data) && result.data.length > 0) {
        allTikTokVideos = result.data;
      }
    }
  } catch (err) {
    console.info('Menggunakan fallback data video lokal.');
  }

  // Render initial gallery
  renderFilteredTikTokGallery();

  // Setup Class Filter Pills
  const filterPills = document.querySelectorAll('#gallery-class-filters .filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentGalleryClass = pill.dataset.class || 'all';
      renderFilteredTikTokGallery();
    });
  });

  // Setup Search Input
  const searchInput = document.getElementById('gallery-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentGallerySearch = e.target.value.trim().toLowerCase();
      renderFilteredTikTokGallery();
    });
  }
}

function renderFilteredTikTokGallery() {
  const container = document.getElementById('tiktok-gallery-grid');
  if (!container) return;

  let filtered = allTikTokVideos.filter(item => {
    // Match Class
    const matchClass = (currentGalleryClass === 'all' || !currentGalleryClass) 
      ? true 
      : (item.kelas && item.kelas.toUpperCase() === currentGalleryClass.toUpperCase());

    // Match Search
    if (!matchClass) return false;
    if (!currentGallerySearch) return true;

    const query = currentGallerySearch;
    const judul = (item.judul || '').toLowerCase();
    const nama = (item.nama || '').toLowerCase();
    const kelas = (item.kelas || '').toLowerCase();
    const kelompok = (item.kelompok || '').toLowerCase();
    const deskripsi = (item.deskripsi || '').toLowerCase();

    return judul.includes(query) || nama.includes(query) || kelas.includes(query) || kelompok.includes(query) || deskripsi.includes(query);
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="tiktok-empty-state">
        <div class="empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
        </div>
        <h4>Belum Ada Video TikTok yang Ditampilkan</h4>
        <p>Belum ada karya video yang sesuai dengan filter <strong>${currentGalleryClass === 'all' ? 'Semua Kelas' : 'Kelas ' + currentGalleryClass}</strong>${currentGallerySearch ? ` atau pencarian "${escapeHtml(currentGallerySearch)}"` : ''}.</p>
        <button type="button" class="btn-primary" onclick="document.getElementById('btn-open-upload-modal').click();" style="margin-top: 1rem; padding: 0.65rem 1.35rem; display: inline-flex; align-items: center; gap: 0.5rem;">
          🚀 Jadilah yang Pertama Mengunggah!
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(v => {
    // Format timestamp nicely
    let formattedDate = v.waktu || 'Baru Saja';
    if (v.waktu && v.waktu.includes('-')) {
      const parts = v.waktu.split(' ');
      if (parts.length > 0) {
        const d = parts[0].split('-');
        if (d.length === 3) {
          const bulanIndo = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
          const mIndex = parseInt(d[1], 10);
          formattedDate = `${d[2]} ${bulanIndo[mIndex] || d[1]} ${d[0]}` + (parts[1] ? ` • ${parts[1].substring(0, 5)} WIB` : '');
        }
      }
    }

    return `
      <div class="tiktok-card" id="${v.id || ''}">
        <div class="tiktok-card-header">
          <div class="tiktok-icon-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.36a6.37 6.37 0 0 0-.85-.06A6.34 6.34 0 0 0 3.15 15.6a6.34 6.34 0 0 0 6.33 6.4 6.34 6.34 0 0 0 6.34-6.33V9.38a8.16 8.16 0 0 0 4.77 1.52V7.45a4.85 4.85 0 0 1-1-.76z"/></svg>
            <span>TikTok Showcase</span>
          </div>
          <div class="tiktok-card-play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <div class="tiktok-header-overlay">
            <span class="badge-tag badge-class-tag">${v.kelas ? 'Kelas ' + v.kelas : 'Kelas 8'}</span>
            <span class="badge-tag badge-group-tag">${v.kelompok || 'Kelompok'}</span>
          </div>
        </div>

        <div class="tiktok-card-body">
          <h4 class="tiktok-card-title">${escapeHtml(v.judul || 'Dokumentasi Karya Scrapbook')}</h4>
          
          <div class="tiktok-meta-row">
            <span class="tiktok-author" title="Pengunggah">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <strong>${escapeHtml(v.nama || 'Siswa Kokurikuler')}</strong>
            </span>
            <span class="tiktok-date" title="Waktu Kirim">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${escapeHtml(formattedDate)}
            </span>
          </div>

          <p class="tiktok-card-desc">${escapeHtml(v.deskripsi || 'Video unjuk karya scrapbook dan dokumentasi tim.')}</p>

          <div class="tiktok-card-actions">
            <a href="${escapeHtml(v.link_tiktok || '#')}" target="_blank" rel="noopener noreferrer" class="btn-tiktok-watch">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.36a6.37 6.37 0 0 0-.85-.06A6.34 6.34 0 0 0 3.15 15.6a6.34 6.34 0 0 0 6.33 6.4 6.34 6.34 0 0 0 6.34-6.33V9.38a8.16 8.16 0 0 0 4.77 1.52V7.45a4.85 4.85 0 0 1-1-.76z"/></svg>
              <span>Tonton di TikTok ↗</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function initTikTokUploadModal() {
  const modal = document.getElementById('modal-upload-tiktok');
  const btnOpen = document.getElementById('btn-open-upload-modal');
  const btnClose = document.getElementById('btn-close-upload-modal');
  const btnCancel = document.getElementById('btn-cancel-upload');
  const form = document.getElementById('form-upload-tiktok');
  const alertBox = document.getElementById('upload-status-alert');
  const btnSubmit = document.getElementById('btn-submit-upload');

  if (!modal || !btnOpen || !form) return;

  const openModal = () => {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (alertBox) {
      alertBox.style.display = 'none';
      alertBox.className = 'modal-status-alert';
    }
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  btnOpen.addEventListener('click', openModal);
  if (btnClose) btnClose.addEventListener('click', closeModal);
  if (btnCancel) btnCancel.addEventListener('click', closeModal);

  // Close when clicking outside modal dialog
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nama = (document.getElementById('input-nama-siswa')?.value || '').trim();
    const kelas = (document.getElementById('select-kelas')?.value || '').trim();
    const kelompok = (document.getElementById('select-kelompok')?.value || '').trim();
    const judul = (document.getElementById('input-judul-video')?.value || '').trim();
    const linkTikTok = (document.getElementById('input-link-tiktok')?.value || '').trim();
    const deskripsi = (document.getElementById('input-deskripsi-video')?.value || '').trim();

    if (!nama || !kelas || !kelompok || !judul || !linkTikTok || !deskripsi) {
      showAlert('Mohon lengkapi semua isian formulir yang bertanda bintang (*).', 'error');
      return;
    }

    // Basic URL check
    if (!linkTikTok.startsWith('http://') && !linkTikTok.startsWith('https://')) {
      showAlert('Tautan TikTok harus diawali dengan https:// atau http://', 'error');
      return;
    }

    // Set loading state
    setLoadingState(true);

    const payload = {
      nama,
      kelas,
      kelompok,
      judul,
      link_tiktok: linkTikTok,
      deskripsi
    };

    try {
      const resp = await fetch('save_video.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await resp.json();

      if (resp.ok && result.status === 'success') {
        showAlert('🎉 Alhamdulillah! Video TikTok karya berhasil diunggah dan langsung tayang di galeri.', 'success');
        
        // Add newly created video to local state
        const createdVideo = result.data || {
          id: 'vid_' + Date.now(),
          ...payload,
          waktu: new Date().toISOString().replace('T', ' ').substring(0, 19)
        };

        allTikTokVideos.unshift(createdVideo);

        // Save local backup
        try {
          const localVideos = JSON.parse(localStorage.getItem('kokuri8_videos') || '[]');
          localVideos.unshift(createdVideo);
          localStorage.setItem('kokuri8_videos', JSON.stringify(localVideos));
        } catch (err) {
          console.warn('LocalStorage video save error:', err);
        }

        // Re-render gallery
        renderFilteredTikTokGallery();

        // Clear form & close modal after delay
        setTimeout(() => {
          form.reset();
          closeModal();
          // Smooth scroll to gallery
          const gallerySection = document.getElementById('galeri');
          if (gallerySection) {
            gallerySection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 1600);
      } else {
        showAlert(result.message || 'Terjadi kesalahan saat menyimpan video. Silakan coba lagi.', 'error');
      }
    } catch (err) {
      // Fallback client-side save if server offline
      const clientFallbackVideo = {
        id: 'vid_' + Date.now(),
        ...payload,
        waktu: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      allTikTokVideos.unshift(clientFallbackVideo);
      try {
        const localVideos = JSON.parse(localStorage.getItem('kokuri8_videos') || '[]');
        localVideos.unshift(clientFallbackVideo);
        localStorage.setItem('kokuri8_videos', JSON.stringify(localVideos));
      } catch (e) {}
      
      renderFilteredTikTokGallery();
      showAlert('✅ Video berhasil disimpan di sesi lokal dan ditampilkan di galeri!', 'success');
      setTimeout(() => {
        form.reset();
        closeModal();
      }, 1600);
    } finally {
      setLoadingState(false);
    }
  });

  function showAlert(message, type = 'error') {
    if (!alertBox) return;
    alertBox.style.display = 'block';
    alertBox.className = `modal-status-alert alert-${type}`;
    alertBox.innerHTML = message;
  }

  function setLoadingState(isLoading) {
    if (!btnSubmit) return;
    const btnText = btnSubmit.querySelector('.btn-text');
    const btnSpinner = btnSubmit.querySelector('.btn-spinner');

    btnSubmit.disabled = isLoading;
    if (isLoading) {
      if (btnText) btnText.style.display = 'none';
      if (btnSpinner) btnSpinner.style.display = 'inline-flex';
    } else {
      if (btnText) btnText.style.display = 'inline-flex';
      if (btnSpinner) btnSpinner.style.display = 'none';
    }
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}


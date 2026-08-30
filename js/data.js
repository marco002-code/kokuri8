/**
 * DATA STATIS MODUL KOKURIKULER KELAS 8
 * SMP MUHAMMADIYAH 1 YOGYAKARTA - TP 2026/2027
 * Tema: "Nilai Keislaman dalam Kehidupan: Mengubah Nilai Kebaikan Menjadi Karya Kreatif"
 */

const APP_DATA = {
  identitas: {
    sekolah: "SMP Muhammadiyah 1 Yogyakarta",
    brand: "Muhijunior",
    tahunPelajaran: "2026/2027",
    tingkat: "Kelas VIII (Delapan)",
    tema: "Nilai Keislaman dalam Kehidupan",
    subtema: "Mengubah Nilai Kebaikan Menjadi Karya Kreatif",
    alokasiWaktu: "31 JP (3 Hari)",
    lokasi: "Lingkungan Sekolah SMP Muhammadiyah 1 Yogyakarta",
    koordinator: [
      { kelas: "Kelas 8A, 8B, 8C", koordinator: "Bu Ana" },
      { kelas: "Kelas 8D, 8E, 8F", koordinator: "Bu Izzah" },
      { kelas: "Kelas 8G, 8H", koordinator: "Bu Lisa" }
    ]
  },

  dimensiProfil: [
    {
      id: "keimanan",
      icon: "mosque",
      title: "Keimanan & Ketaqwaan",
      desc: "Menghayati nilai-nilai spiritual dan moral melalui praktik nyata adab-adab dalam Islam di kehidupan sehari-hari.",
      target: "Siswa konsisten menerapkan adab makan, beribadah, berbicara, menjaga lingkungan, dan menghormati sesama."
    },
    {
      id: "kemandirian",
      icon: "user-check",
      title: "Kemandirian",
      desc: "Bertanggung jawab atas proses eksplorasi, penelusuran data, perancangan naskah narasi secara mandiri.",
      target: "Siswa mampu berinisiatif mengumpulkan data materi adab dan mengolahnya menjadi alur narasi yang utuh."
    },
    {
      id: "kolaborasi",
      icon: "users",
      title: "Kolaborasi",
      desc: "Kemampuan bekerja sama, berkomunikasi aktif, dan berbagi peran dalam merancang dan mendekorasi scrapbook.",
      target: "Siswa saling mendukung dalam tim, membagi tugas pembuatan layout visual, naskah, dan video dokumentasi."
    }
  ],

  tujuanPembelajaran: [
    {
      no: 1,
      title: "Penerapan Adab Keseharian",
      desc: "Murid mampu menganalisis permasalahan lingkungan sekolah dan menerapkan nilai-nilai adab keseharian secara konsisten."
    },
    {
      no: 2,
      title: "Literasi Cerita Naratif",
      desc: "Murid mampu menulis naskah cerita pendek bertema adab dengan struktur yang runut (orientasi, komplikasi, resolusi, koda) serta pemilihan diksi yang komunikatif dan menyentuh."
    },
    {
      no: 3,
      title: "Karya Seni Kreatif Scrapbook",
      desc: "Murid mampu merancang, mendekorasi, dan menciptakan karya seni scrapbook bernilai estetika tinggi yang sarat pesan kebaikan dan nilai keislaman."
    }
  ],

  kemitraanMapel: [
    {
      mapel: "Pendidikan Agama Islam (PAI)",
      peran: "Sumber Materi & Pengarah Makna",
      desc: "Membimbing murid memilih nilai-nilai adab keseharian yang bersumber dari Al-Qur'an dan Hadis shahih, memastikan konten dakwah dan pesan keislaman akurat dan kontekstual.",
      color: "emerald"
    },
    {
      mapel: "Bahasa Indonesia",
      peran: "Fasilitator Literasi & Diksi",
      desc: "Membimbing teknik penulisan teks narasi/cerpen persuasif, mengoreksi struktur kalimat, tata bahasa, dan pemilihan diksi yang menyentuh pembaca.",
      color: "blue"
    },
    {
      mapel: "Seni Budaya (Seni Rupa)",
      peran: "Mentor Estetika & Visual",
      desc: "Membimbing teknik dasar seni rupa, tata letak (layouting), komposisi warna, pemilihan ornamen, dan tekstur media pembuatan scrapbook.",
      color: "amber"
    }
  ],

  temaAdab: [
    {
      id: "adab-makan",
      title: "Adab Makan & Minum",
      arabic: "آدَابُ الطَّعَامِ",
      icon: "utensils",
      ringkasan: "Mencuci tangan, membaca basmalah, makan dengan tangan kanan, mengambil yang terdekat, duduk tenang, tidak meniup hidangan panas, dan bersyukur setelah selesai.",
      dalil: "HR. Muslim: 'Wahai anak muda, sebutlah nama Allah, makanlah dengan tangan kananmu, dan makanlah makanan yang ada di dekatmu.'",
      ideScrapbook: "Ilustrasi tips makan ala Rasulullah, kartu doa sebelum & sesudah makan, serta refleksi kebiasaan makan sehat."
    },
    {
      id: "adab-toilet",
      title: "Adab Masuk & Keluar Toilet",
      arabic: "آدَابُ قَضَاءِ الْحَاجَةِ",
      icon: "door-closed",
      ringkasan: "Mendahulukan kaki kiri saat masuk dengan doa, tidak membawa lafaz Allah/Al-Qur'an, tidak berbicara di dalam, bersuci (istinja) dengan sempurna, dan keluar dengan kaki kanan serta mengucap 'Ghufroonaka'.",
      dalil: "HR. Abu Daud & Tirmidzi: 'Nabi SAW apabila keluar dari toilet membaca: Ghufroonaka (Aku memohon ampunan-Mu).'",
      ideScrapbook: "Diagram langkah adab toilet, tips menjaga kesucian (thaharah), dan komik strip kebersihan fasilitas umum sekolah."
    },
    {
      id: "adab-masjid",
      title: "Adab di Masjid",
      arabic: "آدَابُ الْمَسْجِدِ",
      icon: "building-2",
      ringkasan: "Berpakaian bersih & rapi, melangkah dengan kaki kanan sambil berdoa, melaksanakan shalat sunnah Tahiyyatul Masjid, menjaga ketenangan, mendengarkan azan, dan tidak mengotori masjid.",
      dalil: "HR. Bukhari & Muslim: 'Jika salah seorang di antara kalian masuk masjid, janganlah duduk sampai ia shalat dua rakaat.'",
      ideScrapbook: "Miniatur arsitektur masjid, panduan adab shalat berjamaah, dan ajakan memakmurkan musala sekolah."
    },
    {
      id: "adab-pergaulan",
      title: "Adab Pergaulan Islami",
      arabic: "آدَابُ الْمُعَاشَرَةِ",
      icon: "users",
      ringkasan: "Menjaga sopan santun antarteman, tolong-menolong (ta'awun) dalam kebaikan, menjaga batasan syar'i laki-laki & perempuan (ghaddul bashar), tidak berduaan (khalwat), serta menjauhi ghibah.",
      dalil: "QS. Al-Ma'idah: 2: 'Dan tolong-menolonglah kamu dalam mengerjakan kebajikan dan takwa, dan jangan tolong-menolong dalam berbuat dosa.'",
      ideScrapbook: "Pohon persahabatan Islami, quote inspiratif ukhuwah islamiyah, dan cerita teladan saling memaafkan."
    },
    {
      id: "adab-tidur",
      title: "Adab Tidur",
      arabic: "آدَابُ النَّوْمِ",
      icon: "moon",
      ringkasan: "Berwudhu sebelum tidur, membersihkan/mengibaskan tempat tidur, berbaring miring ke sisi kanan, membaca doa & surah mu'awwidzatain (Al-Ikhlas, Al-Falaq, An-Nas), dan tidak tidur tengkurap.",
      dalil: "HR. Bukhari: 'Apabila engkau hendak mendatangi tempat tidurmu, berwudhulah sebagaimana wudhumu untuk shalat, lalu berbaringlah di atas pinggang kananmu.'",
      ideScrapbook: "Kartu zikir sebelum tidur, ilustrasi postur tidur sunnah, dan tips bangun shalat Subuh tepat waktu."
    },
    {
      id: "adab-berbicara",
      title: "Adab Berbicara & Berdiskusi",
      arabic: "آدَابُ الْكَلَامِ",
      icon: "message-square-heart",
      ringkasan: "Berkata yang baik atau diam, bersikap jujur (shiddiq), tidak memotong pembicaraan orang lain secara kasar, menghindari nada tinggi dan perkataan sia-sia/menyakitkan.",
      dalil: "HR. Bukhari & Muslim: 'Barangsiapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.'",
      ideScrapbook: "Rangkuman tips komunikasi santun, quotes mutiara kata, dan komik adab bermusyawarah di kelas."
    },
    {
      id: "adab-hewan",
      title: "Adab Menyayangi Hewan",
      arabic: "الرِّفْقُ بِالْحَيَوَانِ",
      icon: "heart-handshake",
      ringkasan: "Memberi makan & minum yang layak, tidak menyiksa atau memperlakukan hewan dengan kasar, menjaga habitatnya, dan menyayangi makhluk ciptaan Allah.",
      dalil: "HR. Bukhari: 'Seorang wanita disiksa karena seekor kucing yang dikurungnya hingga mati kelaparan, maka ia masuk neraka karenanya.'",
      ideScrapbook: "Kisah inspiratif teladan kasih sayang hewan dalam sejarah Islam, foto fauna sekolah, dan tips peduli kucing sekitar."
    },
    {
      id: "adab-tumbuhan",
      title: "Adab Menyayangi Tumbuhan & Alam",
      arabic: "حِمَايَةُ الْبِيئَةِ",
      icon: "sprout",
      ringkasan: "Menjaga kelestarian lingkungan (akhlak fil bi'ah), menyiram dan merawat tanaman sekolah, tidak merusak tangkai/bunga sembarangan, serta menanam pohon sebagai sedekah.",
      dalil: "HR. Bukhari: 'Tidaklah seorang muslim menanam pohon atau menabur benih lalu dimakan burung, manusia, atau hewan melainkan itu menjadi sedekah baginya.'",
      ideScrapbook: "Herbarium kreatif daun kering daur ulang, panduan berkebun ramah lingkungan, dan slogan pelestarian bumi."
    }
  ],

  jadwalKegiatan: {
    day1: {
      hari: "Hari ke-1",
      tanggal: "Rabu, 26 Agustus 2026",
      fokus: "Pemahaman Nilai Keislaman & Pembekalan Karya",
      deskripsi: "Fondasi nilai adab Islam, pembentukan kelompok, pembekalan materi PAI, penulisan naskah narasi Bahasa Indonesia, teknik scrapbook Seni Budaya, dan pengerjaan Pretest & Post-test.",
      rundown: [
        { jam: "06.50 – 07.20", kegiatan: "Pengondisian Siswa & Penataan Kelas", keterangan: "Seluruh kelas VIII A - VIII H" },
        { 
          jam: "07.20 – 07.55", 
          kegiatan: "Pendahuluan Kokurikuler & Ice Breaking", 
          keterangan: "Mencairkan suasana dan motivasi awal pembukaan kokurikuler.",
          materi: [
            { nama: "Ice Breaking Tebak Nama", file: "file/ICE BREAKING TEBAK NAMA.pptx", type: "pptx", icon: "game" },
            { nama: "Pendahuluan Kokurikuler Kls 8", file: "file/PENDAHULUAN-KOKURIKULER KLS 8.pdf", type: "pdf", icon: "pdf" }
          ]
        },
        { jam: "07.55 – 08.30", kegiatan: "Pretest & Pembentukan Kelompok", keterangan: "Pretest 20 soal & pembagian 2 kelompok per kelas" },
        { 
          jam: "08.30 – 09.05", 
          kegiatan: "Penjelasan Kokurikuler 'Nilai Keislaman dalam Kehidupan'", 
          keterangan: "Pengantar modul, dimensi profil kelulusan, dan gambaran umum karya.",
          materi: [
            { nama: "Materi Nilai Keislaman", file: "file/nilai keislaman.pdf", type: "pdf", icon: "pdf" }
          ]
        },
        { jam: "09.05 – 09.40", kegiatan: "ISTIRAHAT", keterangan: "Break pagi" },
        { 
          jam: "09.40 – 10.15", 
          kegiatan: "PAI - Pendalaman Adab-adab dalam Islam", 
          keterangan: "Materi sumber adab keseharian berlandaskan Al-Qur'an dan Hadis.",
          materi: [
            { nama: "Materi Adab dalam Islam", file: "file/Adab dalam Islam.pdf", type: "pdf", icon: "pdf" }
          ]
        },
        { 
          jam: "10.15 – 10.50", 
          kegiatan: "PAI - Pengerjaan LKPD 1 (Studi Kasus Lingkungan)", 
          keterangan: "Analisis perilaku adab di lingkungan sekolah.",
          materi: [
            { nama: "Buka Lembar Kerja LKPD 1", action: "lkpd1", type: "lkpd", icon: "lkpd" }
          ]
        },
        { 
          jam: "10.50 – 11.25", 
          kegiatan: "Bahasa Indonesia - Membuat Cerita Narasi & LKPD 2", 
          keterangan: "Teknik penulisan cerpen (orientasi, komplikasi, resolusi, koda).",
          materi: [
            { nama: "Materi Membuat Cerita Narasi", file: "file/Materi membuat cerita narasi.pdf", type: "pdf", icon: "pdf" },
            { nama: "Buka Lembar Kerja LKPD 2", action: "lkpd2", type: "lkpd", icon: "lkpd" }
          ]
        },
        { jam: "11.25 – 12.30", kegiatan: "ISHOMA (Istirahat, Shalat Dzuhur Berjamaah, Makan)", keterangan: "Praktik langsung adab di masjid & adab makan" },
        { 
          jam: "12.30 – 13.05", 
          kegiatan: "Seni Budaya - Cara Membuat Scrapbook & LKPD 3", 
          keterangan: "Teknik visual, tata letak, komposisi warna, dan perancangan dasar.",
          materi: [
            { nama: "Menggambar Ilustrasi Seni Budaya", file: "file/Menggambar Ilustrasi - Seni Budaya Kelas 8.pdf", type: "pdf", icon: "pdf" },
            { nama: "Video Inspirasi Scrapbook", file: "file/video_inspirasi.html", type: "video", icon: "video" },
            { nama: "Buka Lembar Kerja LKPD 3", action: "lkpd3", type: "lkpd", icon: "lkpd" }
          ]
        },
        { 
          jam: "13.05 – 13.40", 
          kegiatan: "Diskusi Kelompok: Rancangan Scrapbook & Bahan", 
          keterangan: "Merumuskan ide cerita, layout visual, dan pembagian alat.",
          materi: [
            { nama: "Video Tutorial Cover & Dasar Scrapbook", file: "file/Video Tutorial Membuat Cover atau Dasar Scrapbook.mp4", type: "video", icon: "video" }
          ]
        },
        { 
          jam: "13.40 – 14.15", 
          kegiatan: "Post Test Hari ke-1 & Evaluasi Pembekalan", 
          keterangan: "Pengerjaan Post Test hari ke-1 melalui Google Form dan evaluasi pembekalan.",
          materi: [
            { nama: "Kerjakan Post-Test Hari ke-1 (Google Form)", file: "https://forms.gle/QGYYuj4cRxBbAnFf8", type: "form", icon: "form" }
          ]
        }
      ],
      pengampu: {
        "07.20 - 09.05": { "8A": "Bu Yunita", "8B": "Bu Ana", "8C": "Bu Sri", "8D": "Pak Aji", "8E": "Bu Lusi / Bu Aminah", "8F": "Bu Uul", "8G": "Pak Bekti", "8H": "Bu Dwi" },
        "09.40 - 10.50": { "8A": "Bu Lisa", "8B": "Bu Rani", "8C": "Bu Yunita", "8D": "Bu Ana", "8E": "Pak Aji", "8F": "Bu Ni Putu", "8G": "Pak Halim", "8H": "Bu Lusi" },
        "10.50 - 11.25": { "8A": "Bu Lisa", "8B": "Bu Lusi", "8C": "Bu Feri", "8D": "Bu Ana", "8E": "Pak Aji", "8F": "Bu Ni Putu", "8G": "Bu Izzah", "8H": "Bu Uul" },
        "12.30 - 13.05": { "8A": "Pak Arif", "8B": "Bu Lusi", "8C": "Bu Feri", "8D": "Bu Aminah", "8E": "Pak Bekti", "8F": "Bu Sri", "8G": "Bu Izzah", "8H": "Bu Uul" },
        "13.05 - 14.15": { "8A": "Pak Arif", "8B": "Bu Feri", "8C": "Bu Rati", "8D": "Bu Rani", "8E": "Pak Bekti", "8F": "Bu Sri / Bu Aminah", "8G": "Pak Asfandi", "8H": "Pak Halim" }
      }
    },
    day2: {
      hari: "Hari ke-2",
      tanggal: "Kamis, 27 Agustus 2026",
      fokus: "Eksplorasi Data, Produksi Karya & Dokumentasi Video",
      deskripsi: "Pencarian data mandiri, perakitan dan dekorasi scrapbook berdasarkan tema terpilih, serta pembuatan video dokumentasi proses untuk TikTok (30-60 detik).",
      rundown: [
        { jam: "06.50 – 07.20", kegiatan: "Pengondisian Siswa & Persiapan Meja Kerja", keterangan: "Cluster kelompok & Creative Corner" },
        { jam: "07.20 – 09.05", kegiatan: "Mendekorasi & Mengkreasi Bahan Scrapbook", keterangan: "Fokus pada 1 tema pilihan (Makan, Toilet, Masjid, Pergaulan, Tidur, Berbicara, Hewan, Tumbuhan)" },
        { jam: "09.05 – 09.40", kegiatan: "ISTIRAHAT", keterangan: "Break pagi" },
        { jam: "09.40 – 11.25", kegiatan: "Melanjutkan Dekorasi Scrapbook & Pengambilan Video", keterangan: "Maksimal 2 smartphone per kelompok untuk dokumentasi" },
        { jam: "11.25 – 12.30", kegiatan: "ISHOMA (Istirahat, Shalat Dzuhur Berjamaah, Makan)", keterangan: "Praktik adab keseharian" },
        { jam: "12.30 – 14.15", kegiatan: "Finalisasi Scrapbook & Upload Video TikTok", keterangan: "Durasi 30-60 detik. Scrapbook dikumpulkan di ruang guru" }
      ],
      pengampu: {
        "07.20 - 09.05": { "8A": "Bu Sri", "8B": "Bu Yunita", "8C": "Bu Ana", "8D": "Pak Asfandi", "8E": "Bu Uul", "8F": "Pak Aji", "8G": "Pak Arifin", "8H": "Pak Dwi / Pak Halim" },
        "09.40 - 10.50": { "8A": "Bu Rati", "8B": "Pak Arif", "8C": "Bu Lusi", "8D": "Bu Lisa", "8E": "Pak Asfandi", "8F": "Bu Rani", "8G": "Pak Aji", "8H": "Pak Bekti" },
        "10.50 - 11.25": { "8A": "Bu Lusi", "8B": "Pak Arif", "8C": "Bu Rani", "8D": "Bu Lisa", "8E": "Bu Izzah", "8F": "Pak Asfandi", "8G": "Pak Aji", "8H": "Pak Bekti" },
        "12.30 - 13.05": { "8A": "Bu Lusi", "8B": "Bu Ana", "8C": "Bu Rani", "8D": "Bu Sri", "8E": "Bu Izzah", "8F": "Pak Asfandi", "8G": "Bu Lisa", "8H": "Pak Arifin" },
        "13.05 - 14.15": { "8A": "Bu Feri", "8B": "Bu Ana", "8C": "Bu Rati", "8D": "Bu Sri", "8E": "Pak Halim", "8F": "Pak Arif", "8G": "Bu Lisa", "8H": "Pak Arifin" }
      },
      tiktokHashtags: [
        "#scrapbook_muhijunior",
        "#scrapbook_kelas_namakelompok",
        "#kokurikuler_muhijunior26",
        "#jejak_kebaikan_scrapbook"
      ]
    },
    day3: {
      hari: "Hari ke-3",
      tanggal: "Senin, 31 Agustus 2026",
      fokus: "Ceremony Pameran Karya (Mini Gallery Walk)",
      deskripsi: "Puncak unjuk karya kokurikuler: setiap kelompok memamerkan dan mempresentasikan karya scrapbook serta memutar video TikTok di hadapan pengunjung dan apresiator.",
      rundown: [
        { jam: "07.00 – 07.30", kegiatan: "Opening Ceremony Gelar Karya Kokurikuler", keterangan: "Sambutan Kepala Sekolah & Tim Kokurikuler" },
        { jam: "07.30 – 10.30", kegiatan: "Mini Gallery Walk & Presentasi Kelompok", keterangan: "Siswa saling mengapresiasi dan memberikan penilaian rubrik" },
        { jam: "10.30 – 11.30", kegiatan: "Awarding & Refleksi Bersama", keterangan: "Apresiasi kategori Scrapbook Terbaik & Konten Paling Inspiratif" }
      ]
    }
  },

  soalPretest: [
    {
      id: 1,
      pertanyaan: "Aisyah bersiap untuk makan siang di kantin sekolah. Sesuai dengan petunjuk Rasulullah SAW, urutan adab makan yang paling tepat sebelum dan saat menyantap makanan adalah...",
      opsi: [
        { key: "A", text: "Langsung mencicipi makanan, membaca doa setelah kenyang, dan menggunakan tangan kiri." },
        { key: "B", text: "Mencuci tangan, membaca 'Bismillah', makan menggunakan tangan kanan, serta mengambil makanan yang terdekat." },
        { key: "C", text: "Meniup makanan yang panas, membaca doa, dan memilih makanan di tengah piring terlebih dahulu." },
        { key: "D", text: "Mencuci tangan, bernapas di dalam gelas saat minum, dan menghabiskan makanan tanpa bersisa." }
      ],
      kunci: "B"
    },
    {
      id: 2,
      pertanyaan: "Ketika hendak menyucikan diri di toilet sekolah, Fahri menerapkan adab-adab Islam. Tindakan Fahri yang sesuai dengan sunnah Rasulullah SAW adalah...",
      opsi: [
        { key: "A", text: "Masuk dengan kaki kanan membaca doa, lalu keluar dengan kaki kiri membaca 'Ghufroonaka'." },
        { key: "B", text: "Masuk dengan kaki kiri membaca doa, serta tidak membawa benda yang memuat lafaz Allah atau ayat Al-Qur'an." },
        { key: "C", text: "Masuk dengan kaki kanan, berzikir dengan suara keras di dalam toilet, lalu keluar dengan kaki kanan." },
        { key: "D", text: "Masuk dengan kaki kiri, berbicara dengan teman di luar toilet, dan keluar dengan mendahulukan kaki kanan." }
      ],
      kunci: "B"
    },
    {
      id: 3,
      pertanyaan: "Danish sampai di Masjid sekolah saat azan Dzuhur telah berkumandang. Sikap dan adab yang seharusnya dilakukan Danish ketika memasuki masjid adalah...",
      opsi: [
        { key: "A", text: "Melangkah dengan kaki kanan, berdoa, dan segera melaksanakan shalat sunnah Tahiyyatul Masjid sebelum duduk." },
        { key: "B", text: "Berlari cepat agar mendapati shaf terdepan meskipun melangkahi pundak jamaah lain." },
        { key: "C", text: "Mendahulukan kaki kiri saat masuk masjid dan langsung duduk mengobrol menunggu iqamah." },
        { key: "D", text: "Melangkah dengan kaki kanan lalu langsung keluar kembali untuk berwudhu tanpa membaca doa." }
      ],
      kunci: "A"
    },
    {
      id: 4,
      pertanyaan: "Sebelum tidur malam, Rasulullah SAW mengajarkan beberapa amalan adab agar tidur kita bernilai ibadah dan dalam perlindungan Allah. Salah satu adab tersebut adalah...",
      opsi: [
        { key: "A", text: "Tidur dalam posisi tengkurap dan membiarkan lampu menyala terang." },
        { key: "B", text: "Berwudhu, membersihkan tempat tidur, dan berbaring miring ke sisi kanan." },
        { key: "C", text: "Menonton gawai hingga tertidur tanpa membaca doa atau zikir terlebih dahulu." },
        { key: "D", text: "Berbaring telentang dengan kaki diangkat lebih tinggi dari kepala." }
      ],
      kunci: "B"
    },
    {
      id: 5,
      pertanyaan: "Nayla diminta menyampaikan pendapat saat diskusi kelompok pembuatan scrapbook. Sesuai adab berbicara dalam Islam, tindakan Nayla yang mulia adalah...",
      opsi: [
        { key: "A", text: "Menggunakan kata-kata yang santun, jujur (shiddiq), dan menghindari perkataan sia-sia atau menyakiti perasaan teman." },
        { key: "B", text: "Menyela pembicaraan teman secara kasar agar gagasannya segera diterima." },
        { key: "C", text: "Membicarakan keburukan anggota kelompok lain yang tidak hadir (ghibah)." },
        { key: "D", text: "Menggunakan diksi yang rumit dan berbohong agar terlihat sangat pintar." }
      ],
      kunci: "A"
    },
    {
      id: 6,
      pertanyaan: "Di halaman sekolah, Luqman melihat seekor kucing yang tampak kelaparan dan kehausan. Sikap yang mencerminkan rasa kasih sayang terhadap hewan sesuai ajaran Islam adalah...",
      opsi: [
        { key: "A", text: "Membiarkannya karena hewan tidak memiliki perasaan." },
        { key: "B", text: "Memberinya makanan dan minuman yang bersih serta tidak menyakitinya." },
        { key: "C", text: "Menguncinya di dalam ruangan tertutup agar tidak mengganggu siswa lain." },
        { key: "D", text: "Mengusirnya dengan kasar menggunakan kayu." }
      ],
      kunci: "B"
    },
    {
      id: 7,
      pertanyaan: "Murid kelas VIII melakukan pengamatan lingkungan sekolah. Dalam ajaran Islam, memperlakukan tumbuhan sekitar dengan baik merupakan bagian dari...",
      opsi: [
        { key: "A", text: "Memetik semua bunga yang indah untuk dijadikan hiasan scrapbook secara berlebihan." },
        { key: "B", text: "Menjaga kelestarian alam (akhlak fil bi'ah) dengan menyiram, tidak merusak, dan memelihara tanaman." },
        { key: "C", text: "Menebang pohon-pohon kecil di halaman sekolah agar area bermain menjadi lebih luas." },
        { key: "D", text: "Membiarkan tanaman mengering tanpa peduli untuk menyiramnya." }
      ],
      kunci: "B"
    },
    {
      id: 8,
      pertanyaan: "Perilaku saling menghargai antarteman laki-laki dan perempuan di kelas VIII sesuai dengan adab pergaulan Islami ditunjukkan oleh...",
      opsi: [
        { key: "A", text: "Berinteraksi secara sopan, saling tolong-menolong dalam kebaikan, dan menjaga pandangan serta batasan syar'i." },
        { key: "B", text: "Bercanda secara berlebihan hingga melakukan kontak fisik yang tidak pantas." },
        { key: "C", text: "Berdua-duaan di tempat yang sepi (khalwat) saat mengerjakan tugas kelompok." },
        { key: "D", text: "Acuh tak acuh dan menolak bekerja sama dengan lawan jenis dalam tugas proyek." }
      ],
      kunci: "A"
    },
    {
      id: 9,
      pertanyaan: "Rasulullah SAW melarang kita untuk meniup makanan atau minuman yang masih panas. Dari sudut pandang adab dan kesehatan, alasan larangan tersebut adalah...",
      opsi: [
        { key: "A", text: "Meniup makanan dapat menghilangkan kandungan gizi dan rasa gurihnya." },
        { key: "B", text: "Meniup makanan menunjukkan sikap kurang sabar, kurang higienis, dan dapat memindahkan kuman atau gas CO2." },
        { key: "C", text: "Meniup makanan hukumnya haram mutlak dalam segala kondisi." },
        { key: "D", text: "Meniup makanan dapat membuat wadah atau piring menjadi cepat pecah." }
      ],
      kunci: "B"
    },
    {
      id: 10,
      pertanyaan: "Ketika sedang berdiskusi kelompok di dalam masjid sekolah dan suara azan terdengar, adab yang paling utama dilakukan adalah...",
      opsi: [
        { key: "A", text: "Terus melanjutkan diskusi dengan suara lebih keras mengalahkan suara azan." },
        { key: "B", text: "Menghentikan sementara diskusi, mendengarkan, serta menjawab lafaz azan dengan khusyuk." },
        { key: "C", text: "Pindah ke luar masjid agar tetap bisa berdiskusi santai." },
        { key: "D", text: "Canda tawa bersama teman-teman sambil menunggu muazin selesai." }
      ],
      kunci: "B"
    },
    {
      id: 11,
      pertanyaan: "Saat mencari informasi atau bahan cerita Islami untuk scrapbook, sikap jujur dan teliti (tabayyun) sangat penting supaya...",
      opsi: [
        { key: "A", text: "Ceritanya jadi sangat panjang" },
        { key: "B", text: "Informasi yang dimasukkan benar dan tidak bohong" },
        { key: "C", text: "Tidak perlu membaca buku lagi" },
        { key: "D", text: "Gambar di scrapbook jadi lebih bagus" }
      ],
      kunci: "B"
    },
    {
      id: 12,
      pertanyaan: "Agar cerita di scrapbook kamu tersusun rapi dan mudah dipahami, langkah awal yang harus dilakukan adalah...",
      opsi: [
        { key: "A", text: "Langsung menempelkan stiker dan pita" },
        { key: "B", text: "Menggunting seluruh kertas hias" },
        { key: "C", text: "Membuat rencana atau kerangka cerita terlebih dahulu" },
        { key: "D", text: "Membeli hiasan yang mahal" }
      ],
      kunci: "C"
    },
    {
      id: 13,
      pertanyaan: "Sebelum mulai menulis naskah cerita, hal pertama yang perlu kamu lakukan secara mandiri adalah...",
      opsi: [
        { key: "A", text: "Mengumpulkan dan memilih data/informasi yang sesuai dengan tema" },
        { key: "B", text: "Membeli seluruh perlengkapan dekorasi" },
        { key: "C", text: "Menggambar karakter utama" },
        { key: "D", text: "Merekam video dokumentasi" }
      ],
      kunci: "A"
    },
    {
      id: 14,
      pertanyaan: "Contoh perilaku tokoh dalam cerita yang menunjukkan sikap taat dan beradab sesuai nilai Islam adalah...",
      opsi: [
        { key: "A", text: "Suka memamerkan barang milik pribadi" },
        { key: "B", text: "Selalu berkata sopan dan berbuat baik kepada sesama" },
        { key: "C", text: "Ingin menang sendiri saat berdiskusi" },
        { key: "D", text: "Bermalas-malasan saat diberi tugas" }
      ],
      kunci: "B"
    },
    {
      id: 15,
      pertanyaan: "Bagian awal cerita yang menceritakan tentang pengenalan tokoh, tempat, dan waktu kejadian dinamakan...",
      opsi: [
        { key: "A", text: "Orientasi (Pengenalan)" },
        { key: "B", text: "Komplikasi (Masalah)" },
        { key: "C", text: "Resolusi (Penyelesaian)" },
        { key: "D", text: "Koda" }
      ],
      kunci: "A"
    },
    {
      id: 16,
      pertanyaan: "Supaya tulisan cerita di scrapbook kamu enak dibaca dan tidak membosankan, cara menempelnya yang benar adalah...",
      opsi: [
        { key: "A", text: "Menuliskan cerita yang sangat panjang sampai menutupi semua gambar" },
        { key: "B", text: "Membagi cerita menjadi potongan-potongan pendek yang pas dengan gambarnya" },
        { key: "C", text: "Menggunakan ukuran tulisan yang sangat kecil agar muat banyak" },
        { key: "D", text: "Menutupi gambar dengan tulisan teks cerita" }
      ],
      kunci: "B"
    },
    {
      id: 17,
      pertanyaan: "Dalam cerita, ada karakter yang suka menolong temannya yang sedang kesusahan. Perilaku tolong-menolong ini dalam Islam disebut...",
      opsi: [
        { key: "A", text: "Jujur" },
        { key: "B", text: "Ta'awun (Tolong-menolong)" },
        { key: "C", text: "Sabar" },
        { key: "D", text: "Amanah" }
      ],
      kunci: "B"
    },
    {
      id: 18,
      pertanyaan: "Peran utama kolaborasi antaranggota kelompok saat menyusun narasi cerita untuk scrapbook adalah...",
      opsi: [
        { key: "A", text: "Meringankan pembagian tugas dalam merangkai cerita dan ide visual" },
        { key: "B", text: "Membiarkan satu orang mengerjakan seluruh isi cerita" },
        { key: "C", text: "Memaksa ide pribadi agar digunakan oleh kelompok" },
        { key: "D", text: "Menunggu hasil kerja dari kelompok lain" }
      ],
      kunci: "A"
    },
    {
      id: 19,
      pertanyaan: "Scrapbook menggabungkan antara tulisan cerita dengan gambar dan hiasan visual. Tujuannya adalah...",
      opsi: [
        { key: "A", text: "Membuat halaman scrapbook jadi sangat tebal" },
        { key: "B", text: "Menyampaikan pesan cerita agar lebih menarik dan mudah dipahami" },
        { key: "C", text: "Menutupi tulisan yang salah" },
        { key: "D", text: "Menghabiskan waktu jam pelajaran" }
      ],
      kunci: "B"
    },
    {
      id: 20,
      pertanyaan: "Bagian akhir cerita yang berisi pesan moral atau pelajaran hidup yang bisa dipetik dinamakan...",
      opsi: [
        { key: "A", text: "Konflik" },
        { key: "B", text: "Orientasi" },
        { key: "C", text: "Koda / Pesan Akhir" },
        { key: "D", text: "Klimaks" }
      ],
      kunci: "C"
    }
  ],

  lkpdData: {
    lkpd1: {
      kode: "LKPD 1",
      mapel: "Pendidikan Agama Islam (PAI)",
      judul: "Menerapkan Adab-Adab Keislaman dalam Kehidupan Sehari-hari",
      alokasi: "2 x 45 Menit (1 Pertemuan)",
      studiKasus: "Saat jam istirahat sekolah, Ahmad dan teman-temannya terburu-buru menyantap makanan sambil berdiri dan mengobrol dengan suara keras. Setelah selesai, beberapa sisa wadah makanan dibiarkan begitu saja di area taman masjid sekolah. Tanpa disadari, beberapa tanaman kecil terinjak-injak dan ada seekor kucing kelaparan yang diusir secara kasar oleh salah satu murid.",
      panduan: [
        "Bacalah basmalah sebelum memulai aktivitas belajar kelompok.",
        "Diskusikan narasi studi kasus bersama anggota kelompok secara kooperatif.",
        "Identifikasilah minimal 6 pelanggaran adab yang terjadi dan tentukan solusi adab yang seharusnya ditunjukkan."
      ],
      kolomTabel: ["No", "Perilaku yang Kurang Sesuai Adab", "Solusi & Adab yang Seharusnya Ditunjukkan"]
    },
    lkpd2: {
      kode: "LKPD 2",
      mapel: "Bahasa Indonesia",
      judul: "Perancangan Naskah Cerita Pendek Bertema Adab",
      alokasi: "2 x 45 Menit (1 Pertemuan)",
      instruksi: "Tentukan satu fokus adab bersama kelompok, lalu susun naskah cerita pendek sederhana (1-2 paragraf per babak naratif) yang memuat orientasi tokoh, masalah/konflik adab yang dialami, penyelesaian yang mendidik, dan koda/pesan moral.",
      strukturCerita: [
        { babak: "Orientasi", desc: "Pengenalan karakter, latar tempat (sekolah/masjid/rumah), dan suasana." },
        { babak: "Komplikasi", desc: "Munculnya peristiwa pelanggaran adab atau tantangan moral yang dialami tokoh." },
        { babak: "Resolusi", desc: "Kesadaran tokoh, nasihat teman/guru, dan perbaikan sikap sesuai sunnah." },
        { babak: "Koda", desc: "Pesan hikmah dan kesimpulan nilai keislaman yang dipetik pembaca." }
      ]
    },
    lkpd3: {
      kode: "LKPD 3",
      mapel: "Seni Budaya (Seni Rupa)",
      judul: "Perancangan Visual & Pembagian Tugas Pembuatan Scrapbook",
      alokasi: "2 x 45 Menit (1 Pertemuan)",
      ketentuanVisual: [
        "Warna menarik dan harmonis",
        "Font dan tipografi bervariasi serta mudah dibaca",
        "Memilih gambar/foto pendukung cerita yang relevan (print / gambar tangan)",
        "Menghias dan menempelkan ornamen pendukung scrapbook secara proporsional",
        "Variasi penyajian scrapbook (mini booklet, pop-up, amplop rahasia, foldout)"
      ],
      tabelKebutuhan: [
        { nama: "Bahan & Alat Utama", contoh: "Buku scrapbook / kertas kraft tebal, gunting, lem kertas/double tape, spidol warna, pita/washi tape." },
        { nama: "Pembagian Peran Tim", contoh: "Penyusun Naskah Narasi, Desainer Layout & Visual, Tim Dokumentasi Video TikTok, Presenter Galeri." }
      ]
    }
  },

  daftarKelompok: {
    "8A": {
      kelompok1: [
        "ADELIA AURORA PUTRI INDRASDHI",
        "AFIFAH RIAN PUTRI",
        "AHMAD FAADHIL ALKARIM",
        "ALYA SYAKILA HABIBILLAH",
        "ARVIN FAWWAZ GARENDRA CHANDRA",
        "ASHASYIRA AISYAH KHOLIFAH",
        "AZZAM PUTRA YUNIANTO",
        "DAFFA LIONEL ANTHONY",
        "DANISH FABIAN FERDIANSYAH",
        "ENGGAR BAGAS PRASTYA",
        "FAYYAZA AQUINA KHAIRA",
        "GIGIH LAZUARDI PRIYONO",
        "KAYANA PUTRI JODESTI"
      ],
      kelompok2: [
        "LUQMAN NUR GHOLIB",
        "MUHAMMAD SADAN AQIL PRASETYA",
        "MUHAMMAD SATRIA GHIFARI HALIL",
        "MUHAMMAD YAVY PRATAMA PUTRA",
        "NAFIZA MAHIRA KUSUMA AJDA",
        "NAISYA FARY NAZRINA",
        "NAYLA PUTRI ARDIANA",
        "NINO ALVAREZ",
        "PUTRI KALLISTA RIZQI AZIZAH",
        "R MUHAMMMAD ARKAN RASYID",
        "RAYKHAN FADHOLI MAULANANTA",
        "REVANSYAH SATRIA PUTRA DONNY",
        "VANESSA RACHEL AYU PUTRI"
      ]
    },
    "8B": {
      kelompok1: [
        "ALFITO GHAVIN SETYADI",
        "ALYA RAMADHANI ANASHAR",
        "ANANDA RIO PRATAMA WIBOWO",
        "ANGGITA BIMA PRASETYO",
        "AZIS SALAM RAHMANTO",
        "DAFFA ALVARO RAMDHAN WISANTIKO",
        "FAIREL ATHARIZ CALIEF",
        "FATEEH EL FAJAR",
        "FIDEL JAVIER ANDARADANIS",
        "HAIFA DANIF AL AFIF",
        "KARIM ALVAREN",
        "KHANZA ALAINA NAWAWI",
        "MAHYUDA KEEMAL PASHA ASYTRA"
      ],
      kelompok2: [
        "MARVELLIO JOSE SEAN GUNAWAN",
        "MUHAMMAD FARHAN RAIF",
        "MUHAMMAD RAMADHANI DINANTA",
        "NAJWA NAYLA PUTRI",
        "NARENDRA RIZQI PUTRA PERDANA",
        "NAUFAL DZAKY USAID",
        "NAURA AKHTAR JANEETA",
        "RAJENDRA HATTA NURHAMZAH",
        "RAKHA FADIL AGASTYA NUR AHMAD",
        "RARAS FARANISA ANDINI",
        "ROBY ALWY GUNANTA PUTRA",
        "ROSETIANI KAUTSAR RAHMAN"
      ]
    },
    "8C": {
      kelompok1: [
        "ADENA CARISSAPUTRI ARUNA HIMAWAN",
        "AMELIA PRADITA",
        "ANIRA FELCIA QUEEN",
        "ANNISA SAFITRI",
        "AQSA FADHIL LUTFI AL ALMAN",
        "AULIA NUR RAMADHANI",
        "AZZALA AROFAH",
        "BRIGITA AMORA LETISIA LENANG",
        "DEVINTA RACHEL MAHARANI",
        "FERLIN ARDILA ARYANTI",
        "FIDEL CASTRO",
        "HILMIA FILZA RAMADHANI",
        "IBRAHIM AZKA RACHNABIL",
        "JASSELIN ALEFIA",
        "KAIYA ALRAYYAN HARPAR",
        "KAYLA FADYA PUTRI"
      ],
      kelompok2: [
        "KEYLA HARFINDA AGUSTA",
        "KHALISTA AYU KURNIA PUTRI",
        "KHAYLA AMAYA PERWIRA",
        "MIRACLE DANISH NURRAHMAN",
        "MUHAMMAD DEANDRA ALFAREZEL",
        "MUHAMMAD RAJA ALBIANSYAH VIONINO",
        "MUHAMMAD RISKY GALANG PRATAMA",
        "REFAN HARTANTO",
        "REVANO AREZHA RIZQ SAPUTRA",
        "SYIFA ANNISA DAMAYANTI",
        "SYIFA' NUR'AINI",
        "TYA CHARISSA FITRI",
        "VANNYA ADINDA YURIE AZ ZAHRA",
        "VARIO ADIKA PUTRA",
        "WENING PARINGI LATIFA",
        "ZAHRA SALSABILA EFENDI"
      ]
    },
    "8D": {
      kelompok1: [
        "AHMAD KHOIRUL HUDA",
        "ALIYA LUTHFIANA FELANI PUTRI",
        "ALVARO MAULANA IBRAHIM",
        "ANDIKA SATRIA HARAHAP",
        "AQILLA MAULIDA KHAMELIYA",
        "ARFA KHOSYI' PUTRA NAROFA",
        "ARIFAH HILMI MUFIDAH USMAN",
        "AURELLA RAKA LARASATI",
        "BRILLIAN NING RAHAYU SETYA",
        "DANIEL RIZKY",
        "DHEERANDRA RADITYA ATHAILLAH",
        "DZAKY HAFIZ RIFQOIFAUZI",
        "ERNESTO ASAABIQ KURNIAWAN",
        "EZZANINO RAKHA ASSAID",
        "FAREL RAJENDRA PRABASWARA"
      ],
      kelompok2: [
        "FATHIN SYAHIRA HILMA",
        "KADZIYAH OCTAVIA PUTRI PRASTOWO",
        "KIRANA PUTRI WIJAYA",
        "MAHARDIKA ATTAYA RIZQULAH",
        "MAKAILA SALSABILA ZAKARIA",
        "MOCHAMMAD RIZQY PRATAMA",
        "MUHAMMAD RIDHWAN HASSUN",
        "MUZAKKI SEPTIAN MARWANTO PUTRA",
        "NAJMA AURORA SYIFA HANIN",
        "NINDYA CALLYSTA RAMADHAN",
        "OLIVIA SABRINA KAMALIN",
        "REYNARD HAIDAR WARDHANA",
        "RIZKY ADITYA MIARDI",
        "SALSABILA ANDREA NIRWASITA",
        "SHAQUEEL AUFA NABIL AZKA"
      ]
    },
    "8E": {
      kelompok1: [
        "ADAM RADHIKA ALGHANI",
        "ADITYA DHAFFA ATHALLAH",
        "AISHA PUTRI ANGGRAENI",
        "AJODA NANDA SURYA RAMADAN",
        "ALVITO ADRIAN VILLANOVA",
        "AMABEL LATIFA PUTRI SANJAYA",
        "ARKAN FAEYZA NUGROHO",
        "ARKHAREGA FABYANSYAH AL FATIH",
        "AYATUL HUSNA ADHYA ISTNAINI",
        "AZZAM KHAIRUL SATYATAMA",
        "BILLAH FATHAN ABWABURRAHMAH",
        "BOBAN MILOSEVICK SETIAWAN",
        "SAURA BALQIS ANDALUSIA",
        "DAWIL FURQON",
        "FARIZKY NUR IKHSAN SAPUTRA",
        "FELICIA RARA GUSTIANTAMA"
      ],
      kelompok2: [
        "HAKESHA ALFAREL CHEVA MILANO",
        "HUDA ATHA RABBANI",
        "IRFANO KARUNIA MAHENDRA",
        "KHANSA NABILA HAFIZHAH",
        "MUHAMMAD ZIDANE ADZAKI",
        "NAFISA BENING AISYA ARA",
        "NICHOLAS CELLO BRAMANTYO",
        "NURLATIFA",
        "OKTAVIANANDA PUTRI KHAIRUNNISA",
        "RAFIF RACKY WIBOWO",
        "RAHESA GENDHIS ANJANI",
        "RIFKI MUHAMMAD FAUZAN",
        "CANNAVARO MAHARDIKA RIZKI RAMADHAN",
        "YUHANDARU ARIZKA PUTRA",
        "ZALFA NAQIYYA GADY",
        "ZUL HANAFI"
      ]
    },
    "8F": {
      kelompok1: [
        "ALINA RAMADHINA PUTRI",
        "AMELIA ERMA KURNIAWATI",
        "ANDINA PUTRI KINANTI",
        "ARODYA RAJENDRA CLEO RAMADHAN",
        "AZ ZAHRA NIKEISYA KHAIRA AGNI",
        "BALQIS SABRINA ZAHARA",
        "ELFIRA BINTANG ADELIA SAPUTRI",
        "ERGITA DYAH PUSPITASARI",
        "FADHIL MAULANA ZARKASIH",
        "HAFEEZA MA'RUF",
        "HAURA NASYWA KAYYISA"
      ],
      kelompok2: [
        "JASMINE LATHIFA ARIANA",
        "JIHAN SYAHLA ALIYAH KEN NAWANGSARI",
        "MAULA DAFI RAQILLA ADITAMA",
        "MUHAMMAD AKMAL",
        "MUHAMMAD DAFFA ARTAFANI",
        "MUHAMMAD EVALDO PRATAMA",
        "MUHAMMAD TSAQIF ASYKAR HANIF",
        "NADA ALEESYA PUTRI",
        "NURZHAFIRA AQILA ROHMAN",
        "QOFIFAH PUTRI PRAMUDIASARI",
        "SHANIA ISMURTI FORTUNADA"
      ]
    },
    "8G": {
      kelompok1: [
        "AL - FIYAH NAILAH ZAHRA",
        "ALFIANA LARASATI",
        "ALIF WAHYU RAMADHAN",
        "ALIYA HANA HUMAIRA",
        "ALMIRA AGDALIA ALINADARA",
        "ANDIKA RIZKI ALATA",
        "ANDREA KEVIN MILANOVIC",
        "ARKENZO RASYA SETIYAWAN",
        "AYOM HAYUNDA ATRIO MARDONO",
        "AZZAHRA ASA SABRINA HANDAYANI",
        "BINTANG BERLIAN ALFATAH",
        "DAENERIS DAHAYU CIKAL TARGARYEN",
        "DAUD REYHAN PAMUNGKAS",
        "DZAKA MEARA FAEYZA",
        "ELLENA DESTANTY"
      ],
      kelompok2: [
        "FAJRUL FALAH FATIHUL IHSAN",
        "KAMADINTA AL-FATH",
        "KAYLA AMEERA RAMADHANTI",
        "KHOIRUNNISA PUTRI AISYAH",
        "MARCELLO FABRICIO",
        "MUAMMAR ARZEN WIJAYANTO",
        "MUHAMMAD ZUBAIR ZAIN LUBIS",
        "NADHIF PRISCILLIA ANANDITA",
        "NATSWA FIRNA YASMINE",
        "NOVELINO ABDURROZAQ",
        "PANJI ADI WIJAYA",
        "SATRIA WAHYU ARYA BIMA",
        "SYEILENDRA MALVIN ALVA HARTONO",
        "ZANGIOTA"
      ]
    },
    "8H": {
      kelompok1: [
        "ADELIA ZARA AFRINA",
        "AHMAD FIKRYANSYAH",
        "AHMAD TRIANDA",
        "ALANA SHAFA KAYLANI",
        "ANNISA KHANSA NUR'AINI",
        "ARUNA KINARA AQILLA PUTRI",
        "AZAHRA PUTRI AMANDA",
        "BIAN SYAHNARA",
        "CAKRA DAFFA PRATAMA",
        "DANENDRA RAZANNO HARSHVARDAN",
        "GHAISAN DANISH DARMAWAN",
        "GLORYA ISMAYADI",
        "HEAVENY AURA FREDIA",
        "JASMINE PUTRI SEKAR LAURA",
        "JOVALENT SIROJULHAQ",
        "KAYLA ZAHRA DENAVIA"
      ],
      kelompok2: [
        "LUH ALYA BHANURASMI",
        "MAHADMA GUSTI ANJOYA",
        "MOCHAMMAD ADAM PAMUNGKAS",
        "MUHAMMAD AKBAR ATHA DENTA",
        "MUHAMMAD HUDZAIFAH ADHA PRATAMA",
        "MUHAMMAD INDRA FATA",
        "MUHAMMAD IRSYAD RIDHO AZRIEL",
        "NABILA ZALITA PUTRI",
        "NAILA SALSABILA PUTRI",
        "NAOMI RYMA LUTHFIA",
        "NISYA NOORIKHA RISWAN",
        "RIFKI PUTRA PRATAMA",
        "RIZKY ARJUNA PUTRA",
        "YASMIN DUHAIMA FALIHAH",
        "ZAAFARANI AZ ZAHRA"
      ]
    }
  },

  rubrikPenilaian: [
    {
      dimensi: "Keimanan & Ketaqwaan",
      aspek: "Praktik Adab Islam Keseharian",
      skala: {
        4: "Sangat Baik: Selalu konsisten menghayati dan menerapkan adab-adab Islam secara mandiri dalam setiap proses kegiatan tanpa perlu diawasi.",
        3: "Baik: Menunjukkan perilaku beradab sesuai nilai Islam dengan baik, meski sesekali masih perlu diingatkan.",
        2: "Cukup: Memahami konsep adab Islam, namun belum konsisten menerapkannya dalam pelaksanaan tugas.",
        1: "Kurang: Belum menunjukkan penghayatan maupun penerapan adab-adab Islam dalam kegiatan."
      }
    },
    {
      dimensi: "Kemandirian",
      aspek: "Pencarian Data untuk Cerita",
      skala: {
        4: "Sangat Baik: Sangat berinisiatif dan bertanggung jawab penuh dalam mencari data secara mandiri untuk merangkai dan membentuk suatu cerita yang utuh.",
        3: "Baik: Mampu mencari data secara mandiri sesuai instruksi untuk mendukung pembentukan cerita dengan baik.",
        2: "Cukup: Memerlukan dorongan atau arahan berulang dalam mengumpulkan data untuk penyusunan cerita.",
        1: "Kurang: Tidak menunjukkan tanggung jawab dan belum mampu mengumpulkan data untuk membentuk cerita meski sudah dibimbing."
      }
    },
    {
      dimensi: "Kolaborasi",
      aspek: "Perancangan & Pembuatan Scrapbook",
      skala: {
        4: "Sangat Baik: Sangat aktif, komunikatif, dan mampu mengarahkan tim dalam merancang scrapbook secara inovatif dan efektif.",
        3: "Baik: Berkontribusi aktif, dapat bekerja sama dengan baik, dan menyelesaikan bagian tugas scrapbook tepat waktu.",
        2: "Cukup: Ikut serta dalam kelompok, namun kontribusinya dalam merancang scrapbook masih cenderung pasif.",
        1: "Kurang: Tidak terlibat aktif atau menghambat proses kerja sama tim dalam pembuatan scrapbook."
      }
    }
  ],

  galeriTikTok: [
    {
      id: "vid_sample_01",
      nama: "Ahmad Faadhil & Tim",
      kelas: "8A",
      kelompok: "Kelompok 1",
      judul: "Scrapbook Adab Makan & Dokumentasi Tim",
      link_tiktok: "https://vt.tiktok.com/ZSVx272x7/",
      deskripsi: "Proses kreatif pembuatan scrapbook adab makan dan minum sesuai sunnah Nabi SAW, pembagian peran layouting, naskah narasi cerpen, dan dokumentasi keseruan tim #jejak_kebaikan_scrapbook.",
      waktu: "2026-08-26 14:30:00"
    },
    {
      id: "vid_sample_02",
      nama: "Nabila Zahra & Tim",
      kelas: "8B",
      kelompok: "Kelompok 2",
      judul: "Buku Lipat Pop-Up Adab di Masjid & Ibadah",
      link_tiktok: "https://vt.tiktok.com/ZSVxjYxt6/",
      deskripsi: "Kreasi scrapbook interaktif bergaya pop-up dengan amplop doa masuk masjid, shalat tahiyyatul masjid, serta ajakan menjaga kebersihan tempat ibadah #scrapbook_muhijunior.",
      waktu: "2026-08-26 15:15:00"
    },
    {
      id: "vid_sample_03",
      nama: "Rafi Putra Pratama & Tim",
      kelas: "8C",
      kelompok: "Kelompok 1",
      judul: "Scrapbook Vintage Adab Menuntut Ilmu & Guru",
      link_tiktok: "https://vt.tiktok.com/ZSVxjQ3p8/",
      deskripsi: "Desain scrapbook nuansa kertas kraft retro yang mengulas adab mendengarkan penjelasan guru, bertutur kata sopan, dan menjaga adab saat berdiskusi di kelas.",
      waktu: "2026-08-26 16:00:00"
    },
    {
      id: "vid_sample_04",
      nama: "Siti Maryam & Tim",
      kelas: "8D",
      kelompok: "Kelompok 2",
      judul: "Exploding Box Scrapbook Adab Bertetangga",
      link_tiktok: "https://vt.tiktok.com/ZSVx6taHJ/",
      deskripsi: "Klip 60 detik presentasi scrapbook berbentuk kotak kado interaktif yang mekar menampilkan adab saling berbagi makanan dan menjenguk tetangga yang sakit.",
      waktu: "2026-08-26 16:45:00"
    }
  ]
};


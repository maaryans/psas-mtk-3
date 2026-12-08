export interface SourcePageAudit {
  section: string;
  pagesInModule: string;
  attachedPhotos: string;
  availability: 'Tersedia Penuh' | 'Sebagian (Sampul & Asesmen)' | 'Tidak Terlampir';
  notes: string;
}

export const SOURCE_AUDIT_LIST: SourcePageAudit[] = [
  {
    section: 'Kata Pengantar & Daftar Isi',
    pagesInModule: 'Hal. 3',
    attachedPhotos: '1 foto (hal. 3)',
    availability: 'Tersedia Penuh',
    notes: 'Memuat identitas modul Fase B Kelas 3 Semester I, 10 komponen Pembelajaran Mendalam, dan peta halaman lengkap.',
  },
  {
    section: 'Bab 1: Bilangan Cacah sampai 1.000',
    pagesInModule: 'Hal. 4–22',
    attachedPhotos: 'Hal. 4 (sampul Bab 1), Hal. 19–22 (Asesmen Sumatif Bab 1 & Remedial)',
    availability: 'Sebagian (Sampul & Asesmen)',
    notes: 'Subbab materi inti (hal. 6–18) dan teks bacaan gunung (hal. 18) tidak terlampir pada foto; materi uraian konsep disusun mengacu CP/TP pada hal. 4 dan contoh soal nyata pada hal. 19–22 serta ASTS hal. 38–42.',
  },
  {
    section: 'Bab 2: Kalimat Matematika',
    pagesInModule: 'Hal. 24–36',
    attachedPhotos: 'Hal. 24 (sampul Bab 2), Hal. 32–36 (Asesmen Sumatif Bab 2 & Remedial)',
    availability: 'Sebagian (Sampul & Asesmen)',
    notes: 'Subbab materi inti (hal. 26–31) tidak terlampir; materi penjumlahan dan pengurangan kalimat matematika disusun selaras CP 2.2 Aljabar hal. 24 dan soal-soal hal. 32–36.',
  },
  {
    section: 'Asesmen Sumatif Tengah Semester (ASTS)',
    pagesInModule: 'Hal. 38–42',
    attachedPhotos: '5 foto lengkap (hal. 38–42)',
    availability: 'Tersedia Penuh',
    notes: 'Seluruh PG, PG Kompleks, Menjodohkan, Isian Singkat, dan Uraian tersedia jelas untuk validasi Bab 1 & Bab 2.',
  },
  {
    section: 'Bab 3: Pengukuran Panjang dan Berat',
    pagesInModule: 'Hal. 43–59',
    attachedPhotos: 'Hal. 43 (sampul Bab 3), Hal. 55–59 (Simulasi TKA, Asesmen Sumatif Bab 3 & Remedial)',
    availability: 'Sebagian (Sampul & Asesmen)',
    notes: 'Subbab materi inti (hal. 45–54) tidak terlampir; materi alat ukur & tangga konversi disusun selaras CP 2.3 hal. 43 dan soal nyata hal. 55–59.',
  },
  {
    section: 'Asesmen Sumatif Akhir Semester (ASAS)',
    pagesInModule: 'Hal. 61–65',
    attachedPhotos: '5 foto lengkap (hal. 61–65)',
    availability: 'Tersedia Penuh',
    notes: 'Lengkap PG, PG Kompleks, Menjodohkan, Isian Singkat, dan Uraian mencakup Bab 1, Bab 2, dan Bab 3.',
  },
];

export const PEDAGOGICAL_RATIONALE = {
  model: 'Pembelajaran Mendalam (Deep Learning) dengan Siklus Memahami – Mengaplikasi – Merefleksi + Pembelajaran Berbasis Masalah Kontekstual (PBL) dan Laboratorium Manipulatif Virtual (CPA: Concrete–Pictorial–Abstract)',
  reasons: [
    'Selaras langsung dengan identitas Kata Pengantar Modul (Pembelajaran Mendalam, DPL 1–8, dan Praktik Pedagogis Berbasis Masalah pada Bab 2 & Bab 3).',
    'Anak kelas 3 SD usia 8–9 tahun berada pada tahap operasional konkret (Piaget): pendekatan CPA (kubus satuan visual, penggaris & timbangan interaktif, lalu simbol angka) mencegah hafalan buta dan mengatasi miskonsepsi.',
    'Pemetaan Konstruktif (Constructive Alignment): setiap 1 IKTP dari 13 IKTP ditautkan langsung dengan 1 unit materi terstruktur, aktivitas Lab/Simulasi, serta tepat 4 butir soal (1 PG, 1 B/S, 1 Menjodohkan, 1 Isian Singkat) = 52 soal.',
  ],
  assumptions: [
    'Rumusan TP dan IKTP yang bertanda "[Rumusan TP/IKTP belum diisi]" pada brief disusun secara transparan menurunkan poin-poin Tujuan Pembelajaran dan CP yang tertera pada sampul Bab 1, Bab 2, dan Bab 3 Modul.',
    'Karena halaman narasi penjelasan (hal. 6–18, 26–31, 45–54) tidak termasuk dalam foto lampiran, penjelasan konsep pada tiap subbab disusun oleh tim desain pembelajaran menggunakan konteks & angka autentik dari bagian asesmen modul, sekaligus dilengkapi bagian Miskonsepsi Umum yang diangkat dari temuan jawaban murid di foto modul.',
    'Catatan satuan pada soal ASTS hal. 39 (tinggi pohon dalam meter: 312 m, 512 m, dst.) diakui sebagai konteks bilangan cacah 3 digit dari modul cetak; pada MPI dipilih konteks yang logis atau diberi catatan penjelas.',
    'Penyimpanan progres, refleksi, logo sekolah kustom, dan papan peringkat menggunakan localStorage perangkat tanpa backend/login sesuai rencana publikasi statis (GitHub Pages).',
  ],
};

export const QA_CHECKLIST = [
  { item: 'Struktur kurikulum tepat 3 Bab/CP, 13 Subbab/TP, dan 13 IKTP sesuai kerangka pengguna', status: 'Terpenuhi & Terverifikasi di kode' },
  { item: 'Total soal evaluasi tepat 52 butir (13 PG, 13 Benar/Salah, 13 Menjodohkan, 13 Isian Singkat) & durasi 52 menit', status: 'Terpenuhi & Terverifikasi (4 soal per IKTP)' },
  { item: 'Setiap soal memiliki label IKTP, level kognitif (C1–C3), kesulitan, kunci, pembahasan benar/salah, dan skor konsisten (ternormalisasi 100)', status: 'Terpenuhi di bank soal' },
  { item: 'Navigasi antarhalaman, tombol aksi, Lab Virtual, Game Edukasi, dan TTS bekerja tanpa error', status: 'Terverifikasi saat build & uji TypeScript' },
  { item: 'Mode Terang & Gelap konsisten di seluruh komponen (@custom-variant dark Tailwind v4)', status: 'Terpenuhi di seluruh komponen' },
  { item: 'Mode Layar Penuh (Fullscreen) & tombol naik ke atas melayang di pojok kanan bawah', status: 'Terpenuhi di App shell' },
  { item: 'Penyimpanan lokal (localStorage) untuk progres belajar, refleksi, nilai kuis, skor game, dan logo kustom', status: 'Terpenuhi' },
  { item: 'Pengujian visual langsung lintas perangkat nyata (HP fisik, tablet, Safari/Chrome) & deployment GitHub Pages', status: 'Belum diuji pada perangkat fisik eksternal (perlu uji setelah deploy)' },
];

export const DEPLOYMENT_STEPS = [
  {
    step: '1. Instalasi Dependensi Lokal',
    command: 'npm install',
    detail: 'Memasang React 19, Vite 8, Tailwind CSS v4, Lucide Icons, dan TypeScript.',
  },
  {
    step: '2. Menjalankan Mode Pengembangan',
    command: 'npm run dev',
    detail: 'Membuka aplikasi secara lokal di http://localhost:3000 untuk pratinjau dan pengecekan konten.',
  },
  {
    step: '3. Mengganti Logo Sekolah (Opsional Permanen atau Langsung di UI)',
    command: 'Unggah di menu Analitik & Panduan → Identitas Sekolah',
    detail: 'Guru dapat mengunggah logo PNG/SVG sekolah langsung di aplikasi (tersimpan di browser), atau mengganti komponen SchoolLogoPlaceholder di src/components/MathIllustrations.tsx sebelum build.',
  },
  {
    step: '4. Build Produksi Statis',
    command: 'npm run build',
    detail: 'Menghasilkan folder dist/ dengan path aset relatif (./) sehingga aman untuk domain utama maupun subpath GitHub Pages.',
  },
  {
    step: '5. Publikasi Otomatis via GitHub Actions',
    command: 'git add . && git commit -m "Deploy MPI" && git push origin main',
    detail: 'Workflow .github/workflows/deploy.yml sudah tersedia di proyek. Setelah push ke branch main/master (atau klik "Run workflow" di tab Actions), GitHub Pages akan otomatis membangun dan menerbitkan situs.',
  },
];

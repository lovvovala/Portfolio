export type ProjectCategory = 'desain' | 'web' | 'tulisan';

export type ProjectVisualId =
  | 'aduin'
  | 'celengin'
  | 'beasiswa'
  | 'jokitech'
  | 'ecopalm'
  | 'smartshrimp'
  | 'kea';

export type SkillId = 'desain' | 'web' | 'penulisan';

export interface ExpressionItem {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export interface OrganizationItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface CertificationLink {
  label: string;
  url: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  certificates: CertificationLink[];
}

export interface SkillCardData {
  id: SkillId;
  indexLabel: string;
  title: string;
  description: string;
  tags: string[];
  accentBg: string;
  icon: 'palette' | 'code' | 'edit';
}

export interface DesignGalleryItem {
  id: string;
  title: string;
  type: string;
  description: string;
  image: string;
  alt: string;
}

export interface WebDirectoryItem {
  id: string;
  title: string;
  projectType: 'Kelompok' | 'Mandiri' | 'Mandiri · Tugas';
  description: string;
  url: string;
  urlLabel: string;
}

export interface WritingWorkItem {
  id: string;
  title: string;
  context: string;
  period: string;
  description: string;
  projectType?: 'Kelompok' | 'Mandiri';
  url?: string;
  urlLabel?: string;
}

export interface ProjectItem {
  id: string;
  visualId?: ProjectVisualId;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  categoryLabel: string;
  projectType?: 'Kelompok' | 'Mandiri' | 'Mandiri · Tugas';
  role: string;
  year: string;
  period: string;
  context: string;
  highlight?: string;
  summary: string;
  problem: string;
  process: string[];
  outcomes: string[];
  deliverables: string[];
  tools: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface ArticleItem {
  id: string;
  dateISO: string;
  dateLabel: string;
  title: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
  takeaway: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  iconBg: string;
  icon: 'mail' | 'linkedin' | 'github' | 'phone';
  copyable?: boolean;
}

export const PORTFOLIO_ASSETS = {
  heroCutout: '/assets/aistudio/Gemini_Generated_Image_f04dc50e.png',
  headshot: '/assets/aistudio/02_ekspresi_headshot_3x4_fd44e4da.png',
  exprNormal: '/assets/aistudio/ekspresi-normal_b9662161.png',
  exprHappy: '/assets/aistudio/ekspresi-happy_b157a2e0.png',
  exprSerious: '/assets/aistudio/ekspresi-serious_1093f5c2.png',
  exprSurprised: '/assets/aistudio/ekspresi-surprised_2d3630c4.png',
} as const;

export const EXPRESSIONS: ExpressionItem[] = [
  {
    id: 'normal',
    label: 'Normal',
    image: PORTFOLIO_ASSETS.exprNormal,
    alt: 'Avatar 3D Rahma ekspresi normal',
  },
  {
    id: 'happy',
    label: 'Happy',
    image: PORTFOLIO_ASSETS.exprHappy,
    alt: 'Avatar 3D Rahma ekspresi senang',
  },
  {
    id: 'serious',
    label: 'Serious',
    image: PORTFOLIO_ASSETS.exprSerious,
    alt: 'Avatar 3D Rahma ekspresi serius',
  },
  {
    id: 'surprised',
    label: 'Surprised',
    image: PORTFOLIO_ASSETS.exprSurprised,
    alt: 'Avatar 3D Rahma ekspresi terkejut',
  },
];

export const PROFILE = {
  brand: 'RAHMA',
  fullName: 'Rachmah Nur Chotimah',
  scriptName: "Rahma's",
  heroTitle: 'PORTFOLIO',
  statusLabel: 'Terbuka Magang',
  location: 'Malang, Jawa Timur',
  phoneDisplay: '+62 831-4943-5117',
  email: 'rachmahnurchotimah@gmail.com',
  education: {
    program: 'D-4 Sistem Informasi Bisnis',
    institution: 'Politeknik Negeri Malang',
    period: '2025 – Sekarang (Semester 3)',
    gpa: 'IPK 3.86 / 4.00',
    focus:
      'Mempelajari dasar pemrograman, basis data, analisis sistem, manajemen bisnis, dan analisis data untuk solusi praktis.',
  },
  roleLeft: {
    badge: 'SYSTEM ANALYST · WEB DEV',
    caption: 'Memimpin proyek PBL, merancang basis data relasional & web.',
  },
  roleRight: {
    badge: 'DESIGNER · WRITER',
    caption: 'Merancang alur sistem, dashboard, & menyusun karya tulis.',
  },
  heroIntro:
    'Mahasiswa D-4 Sistem Informasi Bisnis Polinema (IPK 3.86/4.00) yang terbiasa mengolah data, menyusun dokumentasi teknis, dan berkoordinasi lintas peran.',
  aboutParagraphs: [
    'Hai! Aku Rachmah Nur Chotimah (Rahma), mahasiswa D-4 Sistem Informasi Bisnis Politeknik Negeri Malang (IPK 3.86/4.00) dengan pengalaman memimpin proyek PBL, perancangan basis data relasional (PostgreSQL, MySQL/MariaDB), analisis sistem, serta penyusunan karya tulis dan proposal inovasi.',
    'Terbiasa mengolah data, menyusun dokumentasi teknis, dan berkoordinasi lintas peran; siap berkontribusi pada posisi magang atau remote di bidang Data Analysis, Product Analysis, atau Project Management.',
  ],
  aboutTags: [
    { label: 'Data & Product Analysis', bg: 'bg-secondary text-deep-ocean' },
    { label: 'Project Management', bg: 'bg-clear-sky text-deep-ocean' },
    { label: 'Malang, Jawa Timur', bg: 'bg-tertiary text-deep-ocean' },
  ],
};

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: 'polinema-mengajar',
    organization: 'Polinema Mengajar',
    role: 'Koordinator Learning & Development, Divisi Internal',
    period: 'Okt 2026 – Sekarang',
    highlights: [
      'Mengoordinasikan dan menyatukan anggota divisi internal dalam tim Learning & Development.',
      'Menjadi koordinator lapangan dan penanggung jawab open recruitment staf untuk 2 acara: open recruitment staf dan sambutan awal pengurus & staf.',
    ],
  },
  {
    id: 'prastudi-jti',
    organization: 'Prastudi JTI Politeknik Negeri Malang',
    role: 'Volunteer Notulensi',
    period: 'Agu 2026',
    highlights: [
      'Mendokumentasikan jalannya acara utama dan menyusun ringkasan sesi Q&A secara rapi.',
    ],
  },
  {
    id: 'sman-1-petanahan',
    organization: 'SMAN 1 Petanahan',
    role: 'Sekretaris, Humas & Bendahara Kepanitiaan',
    period: '2024 – 2025',
    highlights: [
      'Peran ganda Sekretaris & Humas pada acara Inagurasi 2025 (surat-menyurat resmi dan narahubung utama).',
      'Sekretaris Dewan Ambalan Pramuka (2024/2025) & LDKS 2024 serta Bendahara event Expo Campus 2025.',
    ],
  },
];

export const SKILL_CARDS: SkillCardData[] = [
  {
    id: 'desain',
    indexLabel: '01 · Visual & Analisis',
    title: 'Desain & Analisis',
    description:
      'Merancang alur sistem, BPMN, prototipe UI, dan konsep dashboard yang rapi serta mudah dipahami pemangku kepentingan.',
    tags: ['Figma', 'Canva', 'Visual Paradigm', 'BPMN', 'UI/UX', 'Dashboard Design'],
    accentBg: 'bg-secondary text-deep-ocean',
    icon: 'palette',
  },
  {
    id: 'web',
    indexLabel: '02 · Teknis & Data',
    title: 'Web & Database',
    description:
      'Membangun basis data relasional, kueri SQL terstruktur, dan halaman web responsif dengan alur deployment yang tertata.',
    tags: [
      'PostgreSQL',
      'Supabase',
      'MySQL/MariaDB',
      'SQL (JOIN, CTE, Window Function)',
      'PHP',
      'HTML & CSS',
      'Java',
      'Python (Pandas, Matplotlib)',
      'DBeaver',
      'Git/GitHub',
      'Vercel',
    ],
    accentBg: 'bg-clear-sky text-deep-ocean',
    icon: 'code',
  },
  {
    id: 'penulisan',
    indexLabel: '03 · Narasi & Koordinasi',
    title: 'Penulisan & Manajemen',
    description:
      'Mengolah data di Excel, menyusun dokumentasi teknis dan karya tulis inovasi, serta mengelola koordinasi tim lintas peran.',
    tags: [
      'Excel (Pivot Table)',
      'VS Code',
      'Dokumentasi Teknis',
      'Berpikir Kritis',
      'Manajemen Waktu',
      'Indonesia (Native)',
      'Inggris (Working)',
    ],
    accentBg: 'bg-tertiary text-deep-ocean',
    icon: 'edit',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sql-myskill',
    title: 'SQL Introduction for Data Analysis',
    issuer: 'MySkill',
    date: 'Juli 2026',
    certificates: [
      {
        label: 'Lihat Sertifikat',
        url: '/assets/aistudio/Rachmah_Nur_Chotimah__E-_Certif_SC_Data_Science_and_Analysis_e96ec1ff.pdf',
      },
    ],
  },
  {
    id: 'fe-myskill-dibimbing',
    title: 'Web Development (Front End)',
    issuer: 'MySkill & Dibimbing',
    date: 'Juli 2026',
    certificates: [
      {
        label: 'Lihat Sertifikat (MySkill)',
        url: '/assets/aistudio/Rachmah_Nur_Chotimah_E-Certif_SC_Software_Engineering_445d1202.pdf',
      },
      {
        label: 'Lihat Sertifikat (Dibimbing)',
        url: '/assets/aistudio/dibimbing_web_dev_1f061d74.pdf',
      },
    ],
  },
  {
    id: 'uiux-myskill',
    title: 'UI/UX dengan Figma',
    issuer: 'MySkill',
    date: 'Juni 2026',
    certificates: [
      {
        label: 'Lihat Sertifikat',
        url: '/assets/aistudio/Rachmah_Nur_Chotimah_E-Certif_SC_UI_UX_Research_and_Design_7ab4f0ce.pdf',
      },
    ],
  },
];

export const DESIGN_GALLERY: DesignGalleryItem[] = [
  {
    id: 'lumi-newsletter',
    title: 'Lumi Newsletter Popup',
    type: 'UI Design',
    description:
      'Rancangan popup langganan newsletter Lumi dengan dua state utama: penawaran diskon pertama dan konfirmasi email terdaftar.',
    image: '/assets/aistudio/UI_Design_-_Lumi_Newsletter_Popup_980508a8.jpg',
    alt: 'Desain antarmuka Lumi Newsletter Popup',
  },
  {
    id: 'samudra-air-ticket',
    title: 'Samudra Air Ticket',
    type: 'UI Design',
    description:
      'Desain boarding pass digital dan kartu Samudra Miles dengan penekanan status check-in, detail kursi, dan bagasi.',
    image: '/assets/aistudio/UI_Design_-_Samudra_Air_Ticket_5b2d01bb.jpg',
    alt: 'Desain antarmuka tiket digital Samudra Air',
  },
  {
    id: 'music-player',
    title: 'Music Player',
    type: 'UI Design',
    description:
      'Eksplorasi tampilan pemutar musik desktop dengan panel lirik sinkron, kontrol pemutaran, dan daftar lagu berikutnya.',
    image: '/assets/aistudio/UI_Design_-_Music_Player_2ae6656c.jpg',
    alt: 'Desain antarmuka Music Player dengan lirik dan antrean lagu',
  },
  {
    id: 'kolase-pemrograman-web',
    title: 'Kolase Pemrograman Web',
    type: 'Desain Visual & Kolase',
    description:
      'Kolase dokumentasi kelas Pemrograman Web bergaya scrapbook editorial dengan nuansa pastel pink dan matcha.',
    image: '/assets/aistudio/Kolase_-_Pemrograman_Web_b3e454e7.jpg',
    alt: 'Kolase dokumentasi kelas Pemrograman Web',
  },
  {
    id: 'poster-kolase-aduin',
    title: 'Poster & Kolase ADUIN',
    type: 'Poster & Kolase',
    description:
      'Poster promosi dan kolase tim proyek PBL ADUIN (Campus Report System) Jurusan Teknologi Informasi Polinema.',
    image: '/assets/aistudio/Poster___Kolase_-_ADUIN_Campus_Report_System_f444b3a5.jpg',
    alt: 'Poster dan kolase tim ADUIN Campus Report System',
  },
];

export const WEB_LINKS: WebDirectoryItem[] = [
  {
    id: 'web-aduin',
    title: 'ADUIN',
    projectType: 'Kelompok',
    description: 'Campus Report System — sistem pelaporan kerusakan fasilitas kampus.',
    url: 'https://pbl-aduin-jurusanteknologiinformasi.vercel.app/login.html',
    urlLabel: 'Buka ADUIN',
  },
  {
    id: 'web-beasiswa',
    title: 'Pengajuan Beasiswa',
    projectType: 'Mandiri · Tugas',
    description: 'Sistem layanan pengajuan beasiswa berbasis web.',
    url: 'https://pengajuan-beasiswa.ai.studio/',
    urlLabel: 'Buka Pengajuan Beasiswa',
  },
  {
    id: 'web-celengin',
    title: 'Celengin',
    projectType: 'Mandiri',
    description: 'Aplikasi pencatatan tabungan dan keuangan bergaya mobile (Android Based).',
    url: 'https://celengin.ai.studio/',
    urlLabel: 'Buka Celengin',
  },
];

export const WRITING_WORKS: WritingWorkItem[] = [
  {
    id: 'write-kea',
    title: 'Framework Kampus Energi Adaptif (KEA)',
    context: 'Lead Researcher & Conceptor',
    period: 'Agu 2026',
    description:
      'Konsep manajemen energi yang menyusun kerangka Hierarki Konservasi Energi Adaptif (HKEA) dan usulan Energy Management Unit (EMU) berbasis audit efisiensi serta potensi lokal.',
    url: 'https://drive.google.com/file/d/1eAqTWtflZZ7_Cb2J2k28cRkBqgHDAqxf/view',
    urlLabel: 'Lihat dokumen',
  },
  {
    id: 'write-aduin-docs',
    title: 'Laporan Milestone 3 & Buku Panduan Pengguna — ADUIN',
    context: 'Project Manager, System Analyst & Architect',
    period: 'Sep – Des 2026',
    projectType: 'Kelompok',
    description:
      'Koordinasi penyusunan dokumentasi akhir proyek PBL tim 5 orang, mencakup arsitektur PostgreSQL berbasis 4 peran pengguna dan alur export Word (.docx).',
    url: 'https://github.com/evanfern08/PBL-Aduin-JurusanTeknologiInformasi',
    urlLabel: 'Lihat repositori',
  },
  {
    id: 'write-jokitech-docs',
    title: 'Dokumentasi Relasi Tabel — JokiTech',
    context: 'Database & Backend Programmer',
    period: 'Mei 2026',
    projectType: 'Kelompok',
    description:
      'Dokumentasi struktur relasi tabel MySQL dan implementasi kueri SQL (SELECT, JOIN, GROUP_CONCAT, SUM) bersama rekan tim.',
    url: 'https://github.com/lovvovala/tugasbesar',
    urlLabel: 'Lihat repositori',
  },
  {
    id: 'write-ecopalm',
    title: 'Dokumen Konsep EcoPalm Insight (AI & IoT Platform)',
    context: 'System & Dashboard Designer',
    period: 'Mei 2026',
    description:
      'Rancangan konsep dashboard, alur data, Early Warning System, dan Sustainability Scoreboard untuk kepatuhan ISPO/RSPO (4 Besar dari 11 karya).',
    url: 'https://drive.google.com/file/d/1phtr8zwMKwV2Z10uneppw-22CmSGAkOt/view',
    urlLabel: 'Lihat dokumen',
  },
  {
    id: 'write-smartshrimp',
    title: 'Dokumen Arsitektur SmartShrimpWaste (IoT Closed-Loop)',
    context: 'System Architecture Designer',
    period: 'Nov 2025',
    description:
      'Perancangan arsitektur sistem dan alur data deteksi amonia/nitrit tambak udang di Kebumen (6 Besar dari 18 karya).',
    url: 'https://drive.google.com/file/d/1yUE0f91rGxainyzZ164JE9XhaignPS0M/view',
    urlLabel: 'Lihat dokumen',
  },
  {
    id: 'write-notulensi',
    title: 'Notulensi & Ringkasan Sesi Q&A — Prastudi JTI Polinema',
    context: 'Volunteer Notulensi',
    period: 'Agu 2026',
    description:
      'Mendokumentasikan jalannya acara utama dan menyusun ringkasan sesi tanya jawab peserta.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aduin',
    visualId: 'aduin',
    title: 'ADUIN — Pengaduan Fasilitas Kampus',
    subtitle: 'Sistem Informasi Pengaduan Kerusakan Fasilitas Kampus (PBL)',
    categories: ['web', 'desain'],
    categoryLabel: 'Web · Desain',
    projectType: 'Kelompok',
    role: 'Project Manager, System Analyst & System Architect',
    year: '2026',
    period: 'Sep – Des 2026',
    context: 'Proyek Berbasis Masalah (PBL) — Tim 5 Orang',
    highlight: 'Tim 5 orang · PostgreSQL · 4 peran pengguna',
    summary:
      'Memimpin tim PBL 5 orang merancang arsitektur, basis data PostgreSQL, dan modul Super Admin untuk sistem pelaporan kampus.',
    problem:
      'Laporan kerusakan fasilitas kampus belum terpusat sehingga pelapor kesulitan memantau tindak lanjut, sementara admin dan teknisi harus merekap laporan secara manual.',
    process: [
      'Memimpin tim PBL beranggotakan 5 orang: membagi tugas sprint, memetakan alur kerja, dan menjaga target milestone.',
      'Merancang arsitektur sistem serta skema basis data relasional PostgreSQL berbasis 4 peran (Pelapor, Verifikator, Teknisi, Super Admin).',
      'Mengarahkan pengembangan modul Super Admin termasuk alur export laporan ke Word (.docx).',
    ],
    outcomes: [
      'Struktur tabel berbasis peran berjalan rapi untuk memisahkan hak akses Pelapor, Verifikator, Teknisi, dan Super Admin.',
      'Alur export laporan otomatis ke format Word (.docx) memudahkan penyusunan rekap administrasi jurusan.',
      'Dokumentasi akhir proyek tersusun lengkap dalam Laporan Milestone 3 dan Buku Panduan Pengguna.',
    ],
    deliverables: [
      'Arsitektur sistem & skema PostgreSQL',
      'Rancangan modul Super Admin & export .docx',
      'Laporan Milestone 3',
      'Buku Panduan Pengguna',
    ],
    tools: ['PostgreSQL', 'Visual Paradigm', 'BPMN', 'Git/GitHub', 'Vercel'],
    liveUrl: 'https://pbl-aduin-jurusanteknologiinformasi.vercel.app/login.html',
    liveLabel: 'Buka Aplikasi ADUIN',
    repoUrl: 'https://github.com/evanfern08/PBL-Aduin-JurusanTeknologiInformasi',
    repoLabel: 'Lihat repositori GitHub',
  },
  {
    id: 'pengajuan-beasiswa',
    visualId: 'beasiswa',
    title: 'Pengajuan Beasiswa',
    subtitle: 'Sistem Layanan Pengajuan Beasiswa Berbasis Web',
    categories: ['web'],
    categoryLabel: 'Web',
    projectType: 'Mandiri · Tugas',
    role: 'Pengembang Mandiri',
    year: '2026',
    period: '2026',
    context: 'Proyek Mandiri Tugas',
    highlight: 'Mandiri · Layanan pengajuan web',
    summary:
      'Sistem layanan pengajuan beasiswa berbasis web untuk memudahkan alur pendaftaran dan pengelolaan berkas.',
    problem:
      'Proses pendaftaran dan pengecekan layanan beasiswa memerlukan antarmuka terstruktur agar calon penerima dapat mengakses informasi dan mengajukan permohonan secara praktis.',
    process: [
      'Menyusun alur pengajuan beasiswa dari pengisian data hingga ringkasan status pengajuan.',
      'Merancang tampilan antarmuka web yang jelas dan mudah digunakan secara mandiri.',
      'Mempublikasikan aplikasi web agar dapat diakses langsung melalui tautan demo.',
    ],
    outcomes: [
      'Layanan pengajuan beasiswa tersedia dalam antarmuka web interaktif yang siap diuji coba.',
      'Alur informasi dan formulir pengajuan tersusun ringkas dalam satu platform.',
    ],
    deliverables: [
      'Aplikasi web layanan pengajuan beasiswa',
      'Antarmuka formulir dan alur pengajuan',
      'Publikasi tautan akses web',
    ],
    tools: ['Web App', 'UI Design', 'Formulir Web'],
    liveUrl: 'https://pengajuan-beasiswa.ai.studio/',
    liveLabel: 'Buka Pengajuan Beasiswa',
  },
  {
    id: 'celengin',
    visualId: 'celengin',
    title: 'Celengin (d/h Tabungku)',
    subtitle: 'Aplikasi Pencatatan Tabungan Bergaya Mobile (Android Based)',
    categories: ['web'],
    categoryLabel: 'Web',
    projectType: 'Mandiri',
    role: 'Pengembang Mandiri',
    year: '2026',
    period: '2026 (Dalam Pengembangan)',
    context: 'Proyek Mandiri — Tampilan Mobile',
    highlight: 'Multi-rekening · Bergaya mobile',
    summary:
      'Aplikasi pencatatan tabungan dan keuangan bergaya mobile untuk mengelola beberapa rekening sekaligus.',
    problem:
      'Mengelola tabungan yang tersebar di beberapa rekening dan dompet digital sering membuat saldo total serta progres target menabung sulit dipantau secara cepat.',
    process: [
      'Merancang alur pencatatan saldo multi-rekening bergaya mobile yang ringkas dan nyaman dipakai di layar ponsel.',
      'Mengembangkan struktur aplikasi secara mandiri agar fitur baru dapat ditambahkan bertahap tanpa merombak inti data.',
      'Menyusun rencana pengembangan tahap lanjut untuk pencatatan uang masuk/keluar serta catatan utang.',
    ],
    outcomes: [
      'Pengguna dapat memantau beberapa rekening tabungan sekaligus dalam satu tampilan mobile-first terpadu.',
      'Roadmap fitur pencatatan arus kas masuk/keluar dan pencatatan utang sedang aktif dikembangkan.',
    ],
    deliverables: [
      'Aplikasi web pencatatan tabungan bergaya mobile',
      'Struktur repositori & dokumentasi pengembangan',
      'Rancangan fitur arus kas & utang',
    ],
    tools: ['Web App', 'Mobile-First UI', 'Database Relasional', 'Git/GitHub'],
    liveUrl: 'https://celengin.ai.studio/',
    liveLabel: 'Buka Celengin',
    repoUrl: 'https://github.com/lovvovala/TabungKU',
    repoLabel: 'Lihat repositori GitHub',
  },
  {
    id: 'jokitech',
    visualId: 'jokitech',
    title: 'JokiTech — Manajemen Tugas IT',
    subtitle: 'Sistem Manajemen Tugas IT Berbasis Web (PHP & MySQL)',
    categories: ['web'],
    categoryLabel: 'Web',
    projectType: 'Kelompok',
    role: 'Database & Backend Programmer',
    year: '2026',
    period: 'Mei 2026',
    context: 'Proyek Tim Mata Kuliah',
    highlight: 'PHP · MySQL · Kueri agregasi SQL',
    summary:
      'Sistem manajemen tugas IT berbasis web dengan kueri SQL relasional dan dokumentasi tabel.',
    problem:
      'Pengelolaan tugas proyek IT dan rekap beban kerja anggota tim memerlukan basis data terstruktur agar data tugas tidak terduplikasi atau sulit dirangkum.',
    process: [
      'Merancang relasi antar tabel di MySQL serta mendokumentasikan struktur skema untuk rekan tim.',
      'Mengimplementasikan backend PHP dan kueri SQL (SELECT, JOIN, GROUP_CONCAT, SUM) untuk menyajikan ringkasan tugas secara akurat.',
      'Menguji integrasi antar tabel agar laporan status dan total tugas tampil konsisten.',
    ],
    outcomes: [
      'Seluruh data tugas dapat digabungkan dan diringkas otomatis lewat kueri JOIN, GROUP_CONCAT, dan SUM.',
      'Dokumentasi relasi tabel memudahkan rekan tim memahami alur data saat kolaborasi pengembangan.',
    ],
    deliverables: [
      'Skema & dokumentasi relasi tabel MySQL',
      'Modul backend PHP & kueri SQL agregasi',
      'Antarmuka manajemen tugas tim',
    ],
    tools: ['PHP', 'MySQL/MariaDB', 'SQL', 'Git/GitHub'],
    repoUrl: 'https://github.com/lovvovala/tugasbesar',
    repoLabel: 'Lihat repositori GitHub',
  },
  {
    id: 'lumi-newsletter-popup',
    image: '/assets/aistudio/UI_Design_-_Lumi_Newsletter_Popup_980508a8.jpg',
    imageAlt: 'Desain antarmuka Lumi Newsletter Popup',
    imageFit: 'contain',
    imageBg: 'bg-[#17122B]',
    title: 'Lumi Newsletter Popup',
    subtitle: 'Eksplorasi UI Popup Langganan Newsletter Dua State',
    categories: ['desain'],
    categoryLabel: 'Desain',
    role: 'UI Designer',
    year: '2026',
    period: '2026',
    context: 'Eksplorasi Desain UI',
    highlight: 'UI Design · Dual State Popup',
    summary:
      'Desain popup newsletter Lumi yang menampilkan form langganan diskon pertama dan layar konfirmasi.',
    problem:
      'Popup berlangganan sering terasa mengganggu jika hierarki pesan, kolom input, dan umpan balik konfirmasinya tidak jelas.',
    process: [
      'Menyusun dua kondisi antarmuka: ajakan berlangganan dengan penawaran diskon 10% dan konfirmasi email terdaftar.',
      'Memadukan tipografi kontras tinggi di atas gradien ungu-biru dengan elemen visual ramah agar pesan terasa ringan.',
    ],
    outcomes: [
      'Menghasilkan alur visual lengkap dari state awal input email hingga state sukses pendaftaran.',
    ],
    deliverables: [
      'Desain popup state formulir langganan',
      'Desain popup state konfirmasi terdaftar',
    ],
    tools: ['Figma', 'UI Design'],
  },
  {
    id: 'samudra-air-ticket',
    image: '/assets/aistudio/UI_Design_-_Samudra_Air_Ticket_5b2d01bb.jpg',
    imageAlt: 'Desain antarmuka tiket penerbangan digital Samudra Air',
    imageFit: 'contain',
    imageBg: 'bg-[#F5E9EC]',
    title: 'Samudra Air Ticket',
    subtitle: 'Desain Boarding Pass Digital & Kartu Samudra Miles',
    categories: ['desain'],
    categoryLabel: 'Desain',
    role: 'UI Designer',
    year: '2026',
    period: '2026',
    context: 'Eksplorasi Desain UI Mobile',
    highlight: 'UI Design · Mobile Boarding Pass',
    summary:
      'Rancangan tiket pesawat digital dengan status check-in, barcode, poin miles, dan penawaran bagasi.',
    problem:
      'Penumpang membutuhkan informasi penting seperti gate, waktu boarding, dan kursi secara instan tanpa harus membaca teks padat di layar kecil.',
    process: [
      'Mengutamakan keterbacaan kode bandara (SUB–CGK), status check-in tepat waktu, serta area barcode di bagian utama tiket.',
      'Menambahkan kartu pendukung Samudra Miles, opsi tambah bagasi, dan rekomendasi penawaran mitra secara rapi di bawah tiket.',
    ],
    outcomes: [
      'Tampilan mobile boarding pass yang jelas, terstruktur, dan siap dipakai sebagai referensi aplikasi perjalanan.',
    ],
    deliverables: [
      'Desain kartu boarding pass mobile',
      'Desain kartu progres Samudra Miles & add-on bagasi',
    ],
    tools: ['Figma', 'UI Design'],
  },
  {
    id: 'music-player-ui',
    image: '/assets/aistudio/UI_Design_-_Music_Player_2ae6656c.jpg',
    imageAlt: 'Desain antarmuka Music Player dengan lirik dan daftar lagu',
    imageFit: 'contain',
    imageBg: 'bg-[#5B6053]',
    title: 'Music Player',
    subtitle: 'Desain Antarmuka Pemutar Musik dengan Lirik Sinkron',
    categories: ['desain'],
    categoryLabel: 'Desain',
    role: 'UI Designer',
    year: '2026',
    period: '2026',
    context: 'Eksplorasi Desain UI',
    highlight: 'UI Design · Now Playing & Lyrics',
    summary:
      'Antarmuka pemutar musik dengan sampul album menonjol, lirik sinkron, kontrol putar, dan antrean lagu.',
    problem:
      'Menggabungkan sampul album, kontrol pemutaran, lirik lagu, dan daftar putar berikutnya dalam satu layar tetap terasa lapang dan tidak sesak.',
    process: [
      'Membagi layar menjadi dua kolom utama: kontrol lagu aktif di kiri serta panel lirik dan antrean lagu di kanan.',
      'Menyesuaikan palet warna latar lembut yang selaras dengan nuansa sampul album.',
    ],
    outcomes: [
      'Tata letak pemutar musik yang seimbang dengan kontras jelas pada lirik aktif dan tombol kontrol.',
    ],
    deliverables: [
      'Desain layar Now Playing desktop',
      'Komponen panel lirik dan daftar antrean',
    ],
    tools: ['Figma', 'UI Design'],
  },
  {
    id: 'kolase-pemrograman-web',
    image: '/assets/aistudio/Kolase_-_Pemrograman_Web_b3e454e7.jpg',
    imageAlt: 'Kolase dokumentasi kelas Pemrograman Web',
    imageFit: 'contain',
    imageBg: 'bg-[#F3E9D8]',
    title: 'Kolase Pemrograman Web',
    subtitle: 'Desain Kolase Dokumentasi Kelas Bergaya Scrapbook',
    categories: ['desain'],
    categoryLabel: 'Desain',
    role: 'Graphic Designer',
    year: '2026',
    period: '2026',
    context: 'Desain Visual & Dokumentasi',
    highlight: 'Kolase · Editorial Scrapbook',
    summary:
      'Kolase visual dokumentasi kebersamaan kelas Pemrograman Web dengan elemen bingkai pastel dan ilustrasi.',
    problem:
      'Merangkum beberapa foto dokumentasi kelas menjadi satu tampilan visual yang hangat, menarik, dan rapi untuk dibagikan.',
    process: [
      'Menyusun komposisi foto dengan bingkai scallop merah muda dan hijau matcha di atas latar bertekstur krem.',
      'Menambahkan aksen grafis tipografi dan elemen dekoratif seimbang agar fokus tetap pada kebersamaan kelas.',
    ],
    outcomes: [
      'Karya kolase vertikal yang rapi dan siap digunakan untuk publikasi dokumentasi kegiatan.',
    ],
    deliverables: ['Poster kolase dokumentasi format vertikal'],
    tools: ['Canva', 'Layout Design'],
  },
  {
    id: 'poster-kolase-aduin',
    image: '/assets/aistudio/Poster___Kolase_-_ADUIN_Campus_Report_System_f444b3a5.jpg',
    imageAlt: 'Poster dan kolase tim ADUIN Campus Report System',
    imageFit: 'contain',
    imageBg: 'bg-[#12284B]',
    title: 'Poster & Kolase ADUIN',
    subtitle: 'Poster Promosi & Dokumentasi Tim PBL ADUIN',
    categories: ['desain'],
    categoryLabel: 'Desain',
    projectType: 'Kelompok',
    role: 'Designer & Project Manager',
    year: '2026',
    period: 'Sep – Des 2026',
    context: 'Publikasi Proyek PBL ADUIN — Polinema',
    highlight: 'Poster & Kolase · Tim PBL',
    summary:
      'Poster showcase dan kolase kegiatan tim ADUIN (Campus Report System) Jurusan Teknologi Informasi Polinema.',
    problem:
      'Memperkenalkan produk ADUIN sekaligus menampilkan kolaborasi tim PBL dalam satu materi visual yang informatif dan energik.',
    process: [
      'Menempatkan judul ADUIN, tagline "Laporkan. Pantau. Rawat Kampus.", serta pratinjau antarmuka di bagian atas poster.',
      'Memadukan foto dokumentasi demo aplikasi bersama anggota tim dalam komposisi kolase dinamis.',
    ],
    outcomes: [
      'Materi publikasi visual proyek PBL yang siap dipamerkan saat presentasi dan dokumentasi jurusan.',
    ],
    deliverables: ['Poster & kolase showcase ADUIN'],
    tools: ['Canva', 'Figma', 'Visual Storytelling'],
    liveUrl: 'https://pbl-aduin-jurusanteknologiinformasi.vercel.app/login.html',
    liveLabel: 'Buka Aplikasi ADUIN',
  },
  {
    id: 'ecopalm-insight',
    visualId: 'ecopalm',
    title: 'EcoPalm Insight',
    subtitle: 'AI & IoT Platform Concept untuk Kepatuhan ISPO/RSPO',
    categories: ['desain'],
    categoryLabel: 'Desain Sistem',
    role: 'System & Dashboard Designer',
    year: '2026',
    period: 'Mei 2026',
    context: 'Kompetisi Inovasi — 4 Besar dari 11 Karya',
    highlight: '4 Besar dari 11 karya',
    summary:
      'Konsep dashboard, Early Warning System, dan Sustainability Scoreboard untuk kepatuhan ISPO/RSPO.',
    problem:
      'Pemantauan indikator keberlanjutan perkebunan sawit untuk standar ISPO/RSPO kerap terlambat merespons anomali lapangan karena data tersebar dan belum tervisualisasi utuh.',
    process: [
      'Memetakan alur data dari sensor IoT dan analitik AI hingga menjadi indikator keputusan di layar pengelola.',
      'Merancang konsep Early Warning System untuk menandai potensi risiko lebih dini.',
      'Menyusun tata letak Sustainability Scoreboard agar progres kepatuhan ISPO/RSPO terbaca dalam sekali lihat.',
    ],
    outcomes: [
      'Berhasil masuk 4 Besar dari total 11 karya yang berkompetisi.',
      'Konsep visual dashboard menyajikan hierarki peringatan dan metrik kepatuhan secara terstruktur.',
    ],
    deliverables: [
      'Konsep arsitektur alur data AI & IoT',
      'Desain dashboard & Early Warning System',
      'Sustainability Scoreboard ISPO/RSPO',
    ],
    tools: ['Figma', 'Canva', 'System Analysis'],
    repoUrl: 'https://drive.google.com/file/d/1phtr8zwMKwV2Z10uneppw-22CmSGAkOt/view',
    repoLabel: 'Lihat dokumen karya',
  },
  {
    id: 'smartshrimpwaste',
    visualId: 'smartshrimp',
    title: 'SmartShrimpWaste',
    subtitle: 'IoT Closed-Loop System Concept — Tambak Udang Kebumen',
    categories: ['desain'],
    categoryLabel: 'Desain Sistem',
    role: 'System Architecture Designer',
    year: '2025',
    period: 'Nov 2025',
    context: 'Kompetisi Inovasi — 6 Besar dari 18 Karya',
    highlight: '6 Besar dari 18 karya',
    summary:
      'Arsitektur sistem dan alur data deteksi amonia/nitrit tambak udang di Kebumen.',
    problem:
      'Limbah dan penumpukan amonia maupun nitrit di tambak udang dapat menurunkan kualitas air secara cepat jika tidak dipantau serta diolah kembali dalam siklus tertutup.',
    process: [
      'Merancang arsitektur sistem IoT closed-loop yang menghubungkan sensor kualitas air dengan proses pengolahan limbah.',
      'Memetakan alur data pemantauan kadar amonia dan nitrit agar kondisi tambak mudah ditindaklanjuti petambak.',
      'Menyusun dokumentasi visual arsitektur untuk presentasi kompetisi.',
    ],
    outcomes: [
      'Berhasil masuk 6 Besar dari total 18 karya peserta.',
      'Diagram arsitektur menjelaskan integrasi sensor, pemrosesan data, dan siklus tertutup secara runtut.',
    ],
    deliverables: [
      'Diagram arsitektur sistem closed-loop',
      'Alur data deteksi amonia & nitrit',
      'Dokumen konsep solusi tambak Kebumen',
    ],
    tools: ['System Architecture', 'Flow Mapping', 'Canva'],
    repoUrl: 'https://drive.google.com/file/d/1yUE0f91rGxainyzZ164JE9XhaignPS0M/view',
    repoLabel: 'Lihat dokumen karya',
  },
  {
    id: 'kampus-energi-adaptif',
    visualId: 'kea',
    title: 'Framework Kampus Energi Adaptif (KEA)',
    subtitle: 'Konsep Manajemen & Hierarki Konservasi Energi Kampus',
    categories: ['tulisan'],
    categoryLabel: 'Tulisan',
    role: 'Lead Researcher & Conceptor',
    year: '2026',
    period: 'Agu 2026',
    context: 'Karya Tulis & Riset Konsep',
    highlight: 'Kerangka HKEA & usulan EMU',
    summary:
      'Menyusun kerangka Hierarki Konservasi Energi Adaptif (HKEA) dan usulan Energy Management Unit.',
    problem:
      'Upaya penghematan energi di lingkungan kampus sering berhenti pada imbauan umum tanpa kerangka prioritas berbasis audit efisiensi dan potensi lokal.',
    process: [
      'Melakukan kajian literatur dan perumusan prioritas konservasi energi yang adaptif terhadap kondisi gedung kampus.',
      'Menyusun kerangka Hierarki Konservasi Energi Adaptif (HKEA) secara sistematis.',
      'Merumuskan usulan pembentukan Energy Management Unit (EMU) lengkap dengan alur tata kelola audit.',
    ],
    outcomes: [
      'Menghasilkan kerangka kerja HKEA yang memadukan audit efisiensi dan pemanfaatan potensi lokal.',
      'Usulan EMU menawarkan struktur pelaksanaan yang jelas agar konservasi energi dapat dipantau berkelanjutan.',
    ],
    deliverables: [
      'Karya tulis & dokumen konsep KEA',
      'Kerangka Hierarki Konservasi Energi Adaptif (HKEA)',
      'Usulan tata kelola Energy Management Unit (EMU)',
    ],
    tools: ['Riset & Penulisan', 'Analisis Sistem', 'Dokumentasi'],
    repoUrl: 'https://drive.google.com/file/d/1eAqTWtflZZ7_Cb2J2k28cRkBqgHDAqxf/view',
    repoLabel: 'Baca dokumen lengkap',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'kea-artikel',
    dateISO: '2026-08-15',
    dateLabel: 'Agu 2026',
    title: 'Framework Kampus Energi Adaptif (KEA): Mengelola Efisiensi Berbasis Potensi Lokal',
    readTime: '6 mnt baca',
    topic: 'Karya Tulis & Riset',
    excerpt:
      'Ringkasan gagasan Hierarki Konservasi Energi Adaptif (HKEA) dan usulan Energy Management Unit (EMU) untuk tata kelola energi kampus.',
    paragraphs: [
      'Kebutuhan energi di lingkungan perguruan tinggi terus meningkat seiring aktivitas laboratorium, ruang kelas, dan fasilitas digital. Karena itu, strategi efisiensi membutuhkan pendekatan yang lebih terukur daripada sekadar imbauan mematikan lampu.',
      'Melalui Framework Kampus Energi Adaptif (KEA), aku merumuskan urutan prioritas yang berangkat dari audit efisiensi terlebih dahulu sebelum melangkah ke intervensi teknologi yang lebih besar.',
    ],
    sections: [
      {
        heading: 'Hierarki Konservasi Energi Adaptif (HKEA)',
        body: [
          'HKEA membantu kampus memetakan langkah yang paling realistis dan berdampak sesuai karakteristik gedung, jam operasional, serta potensi lokal yang tersedia.',
        ],
      },
      {
        heading: 'Usulan Energy Management Unit (EMU)',
        body: [
          'Agar kerangka tidak berhenti sebagai dokumen konsep, diusulkan unit pengelola khusus (EMU) yang bertugas melakukan audit berkala, mengoordinasikan lintas bagian, dan mengevaluasi hasil penghematan.',
        ],
      },
    ],
    takeaway:
      'Konservasi energi yang berkelanjutan selalu dimulai dari pemetaan data audit yang jujur dan struktur pengelola yang jelas.',
    externalUrl: 'https://drive.google.com/file/d/1eAqTWtflZZ7_Cb2J2k28cRkBqgHDAqxf/view',
    externalLabel: 'Buka dokumen KEA',
  },
  {
    id: 'aduin-pbl-story',
    dateISO: '2026-12-10',
    dateLabel: 'Des 2026',
    title: 'Di Balik Proyek PBL ADUIN: Merancang 4 Peran Pengguna & PostgreSQL',
    readTime: '5 mnt baca',
    topic: 'Project Management & Basis Data',
    excerpt:
      'Catatan pengalaman memimpin tim beranggotakan 5 orang dari tahap perancangan tabel hingga export laporan Word (.docx) dan buku panduan.',
    paragraphs: [
      'ADUIN adalah sistem informasi pengaduan kerusakan fasilitas kampus yang dikerjakan bersama tim PBL beranggotakan 5 orang selama semester berjalan (September – Desember 2026).',
      'Sebagai Project Manager, System Analyst, sekaligus System Architect, fokus utamaku adalah memastikan semua peran pengguna memiliki batas akses dan alur status laporan yang jelas.',
    ],
    sections: [
      {
        heading: 'Pemisahan 4 peran di basis data',
        body: [
          'Merancang skema PostgreSQL untuk Pelapor, Verifikator, Teknisi, dan Super Admin melatih ketelitian dalam menjaga relasi antar tabel serta konsistensi status dari laporan masuk hingga selesai ditangani.',
        ],
      },
      {
        heading: 'Modul Super Admin & dokumentasi akhir',
        body: [
          'Selain mengarahkan alur export ke Word (.docx), koordinasi penyusunan Laporan Milestone 3 dan Buku Panduan Pengguna menjadi bagian penting agar solusi siap dipakai oleh pengguna non-teknis.',
        ],
      },
    ],
    takeaway:
      'Perencanaan struktur data dan dokumentasi yang rapi sejak awal menghemat banyak waktu revisi menjelang deadline PBL.',
    externalUrl: 'https://github.com/evanfern08/PBL-Aduin-JurusanTeknologiInformasi',
    externalLabel: 'Lihat repositori ADUIN',
  },
  {
    id: 'ecopalm-dashboard-note',
    dateISO: '2026-05-20',
    dateLabel: 'Mei 2026',
    title: 'Merancang Dashboard EcoPalm Insight untuk Kepatuhan ISPO/RSPO',
    readTime: '4 mnt baca',
    topic: 'Desain Sistem & Dashboard',
    excerpt:
      'Bagaimana menyederhanakan alur data IoT dan peringatan dini ke dalam satu Sustainability Scoreboard yang mudah dibaca.',
    paragraphs: [
      'Saat menyusun konsep EcoPalm Insight sebagai System & Dashboard Designer, tantangan terbesarnya adalah menampilkan banyak indikator keberlanjutan tanpa membuat pengambil keputusan kewalahan.',
      'Solusi kami berangkat dari kebutuhan inti: indikator mana yang perlu segera ditindaklanjuti (Early Warning System) dan bagaimana posisi kepatuhan secara menyeluruh (Sustainability Scoreboard).',
    ],
    sections: [
      {
        heading: 'Menyusun prioritas visual peringatan dini',
        body: [
          'Peringatan risiko diletakkan paling mudah terlihat dengan konteks singkat sehingga tim lapangan tahu langkah verifikasi apa yang harus dilakukan lebih dahulu.',
        ],
      },
    ],
    takeaway:
      'Dashboard yang baik membantu pengguna mengambil keputusan lebih cepat, bukan sekadar menampilkan angka sebanyak mungkin.',
    externalUrl: 'https://drive.google.com/file/d/1phtr8zwMKwV2Z10uneppw-22CmSGAkOt/view',
    externalLabel: 'Buka dokumen EcoPalm Insight',
  },
  {
    id: 'smartshrimp-architecture-note',
    dateISO: '2025-11-18',
    dateLabel: 'Nov 2025',
    title: 'Arsitektur Closed-Loop SmartShrimpWaste untuk Tambak Udang Kebumen',
    readTime: '4 mnt baca',
    topic: 'Arsitektur Sistem & IoT',
    excerpt:
      'Pembelajaran merancang alur data deteksi amonia dan nitrit dalam siklus tertutup hingga meraih 6 Besar dari 18 karya.',
    paragraphs: [
      'Proyek konsep SmartShrimpWaste lahir dari perhatian pada pengelolaan kualitas air tambak udang di Kebumen, khususnya pemantauan amonia dan nitrit.',
      'Sebagai System Architecture Designer, aku memetakan bagaimana data dari titik sensor mengalir ke pemantauan hingga mendukung siklus tertutup pengolahan limbah.',
    ],
    sections: [
      {
        heading: 'Menjaga diagram tetap mudah dijelaskan',
        body: [
          'Arsitektur yang baik harus bisa dipahami baik oleh rekan teknis maupun juri non-teknis. Memisahkan lapisan input sensor, pemrosesan, dan umpan balik membuat alur kerja langsung terasa logis.',
        ],
      },
    ],
    takeaway:
      'Kejelasan alur data sama pentingnya dengan kecanggihan teknologi yang diusulkan dalam sebuah karya inovasi.',
    externalUrl: 'https://drive.google.com/file/d/1yUE0f91rGxainyzZ164JE9XhaignPS0M/view',
    externalLabel: 'Buka dokumen SmartShrimpWaste',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'rachmahnurchotimah@gmail.com',
    href: 'mailto:rachmahnurchotimah@gmail.com',
    iconBg: 'bg-secondary text-deep-ocean',
    icon: 'mail',
    copyable: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '/in/rachmah-nur-chotimah',
    href: 'https://www.linkedin.com/in/rachmah-nur-chotimah-b05729407?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    iconBg: 'bg-clear-sky text-deep-ocean',
    icon: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@lovvovala',
    href: 'https://github.com/lovvovala',
    iconBg: 'bg-tertiary text-deep-ocean',
    icon: 'github',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 831-4943-5117',
    href: 'https://wa.me/6283149435117',
    iconBg: 'bg-secondary text-deep-ocean',
    icon: 'phone',
  },
];

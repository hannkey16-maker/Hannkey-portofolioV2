/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill, Experience, Service, Testimonial } from './types';

export const personalInfo = {
  name: 'HannKey16',
  title: 'Fullstack Web Developer & Designer',
  email: 'hannkey16@gmail.com',
  github: 'https://github.com/hannkey16',
  linkedin: 'https://linkedin.com/in/hannkey16',
  instagram: 'https://instagram.com/hannkey16',
  bio: 'Seorang Fullstack Developer berdedikasi tinggi yang fokus menciptakan solusi web bersih, cepat, dan bermakna. Berpengalaman dalam merancang arsitektur sistem modern menggunakan Laravel, React, dan ekosistem Next.js.',
  subBio: 'Saya percaya bahwa estetika dan performa harus berjalan beriringan. Setiap baris kode ditulis dengan presisi untuk memastikan pengalaman pengguna yang luar biasa dari sisi visual hingga kestabilan backend.',
  avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=hannkey16',
  resumeUrl: '/CV-HannKey16.pdf',
  metrics: [
    { value: '3+', label: 'Tahun Pengalaman' },
    { value: '25+', label: 'Proyek Selesai' },
    { value: '15+', label: 'Klien Puas' },
    { value: '99.9%', label: 'Uptime Sistem' },
  ]
};

export const services: Service[] = [
  {
    id: 's1',
    title: 'Fullstack Web Development',
    description: 'Membangun aplikasi web kustom yang dinamis dari nol menggunakan Laravel PHP Framework dan React, memastikan kecepatan optimal serta keamanan data kelas atas.',
    iconName: 'Layout'
  },
  {
    id: 's2',
    title: 'API Development & Integration',
    description: 'Mendesain API RESTful & GraphQL yang tangguh, aman, dan mudah diintegrasikan dengan arsitektur bersih untuk performa aplikasi yang andal.',
    iconName: 'Cpu'
  },
  {
    id: 's3',
    title: 'UI/UX Interactive Design',
    description: 'Menciptakan prototipe desain yang intuitif, ramah seluler, serta interaktif menggunakan Figma sebelum mengonversinya menjadi kode berkualitas tinggi.',
    iconName: 'Figma'
  },
  {
    id: 's4',
    title: 'Database & Cloud Architect',
    description: 'Mengoptimalkan skema database relational (MySQL, PostgreSQL) dan non-relational serta deployment andal di environment modern.',
    iconName: 'Database'
  }
];

export const skills: Skill[] = [
  // Languages
  { name: 'PHP', level: 90, category: 'Language', iconName: 'Code' },
  { name: 'TypeScript', level: 85, category: 'Language', iconName: 'Code' },
  { name: 'JavaScript', level: 92, category: 'Language', iconName: 'Code' },
  { name: 'SQL', level: 88, category: 'Language', iconName: 'Code' },
  { name: 'HTML & CSS', level: 95, category: 'Language', iconName: 'Code' },

  // Frontend
  { name: 'React', level: 90, category: 'Frontend', iconName: 'Layers' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend', iconName: 'Palette' },
  { name: 'Vue.js', level: 75, category: 'Frontend', iconName: 'Layers' },
  { name: 'Inertia.js', level: 85, category: 'Frontend', iconName: 'Repeat' },

  // Backend
  { name: 'Laravel Framework', level: 92, category: 'Backend', iconName: 'Server' },
  { name: 'Node.js & Express', level: 80, category: 'Backend', iconName: 'Compass' },
  { name: 'RESTful API', level: 90, category: 'Backend', iconName: 'Cpu' },

  // Databases
  { name: 'MySQL / MariaDB', level: 88, category: 'Database', iconName: 'Database' },
  { name: 'PostgreSQL', level: 82, category: 'Database', iconName: 'Database' },
  { name: 'Redis', level: 70, category: 'Database', iconName: 'Zap' },

  // Tools
  { name: 'Git & GitHub', level: 90, category: 'Tools', iconName: 'GitBranch' },
  { name: 'Docker', level: 75, category: 'Tools', iconName: 'Terminal' },
  { name: 'Figma', level: 85, category: 'Tools', iconName: 'Figma' },
  { name: 'VS Code', level: 95, category: 'Tools', iconName: 'Laptop' },
];

export const experiences: Experience[] = [
  {
    id: 'exp1',
    role: 'Lead Fullstack Developer',
    company: 'Sinergi Digital Sejahtera',
    period: '2024 - Sekarang',
    description: 'Memimpin tim pengembang dalam menciptakan platform SaaS e-commerce berkinerja tinggi berbasis Laravel API dan React Frontend.',
    bullets: [
      'Merancang sistem manajemen inventory real-time dengan queue processing Laravel.',
      'Meningkatkan kecepatan load halaman sebesar 40% melalui server-side rendering dan optimasi query database.',
      'Melakukan review kode secara berkala untuk menerapkan standar penulisan kode bersih SOLID.'
    ]
  },
  {
    id: 'exp2',
    role: 'Backend Engineer (Laravel Specialist)',
    company: 'TechInovasi Pratama',
    period: '2023 - 2024',
    description: 'Mengembangkan dan memelihara sistem ERP internal perusahaan berskala menengah dengan integrasi payment gateway internasional.',
    bullets: [
      'Mengintegrasikan Stripe, Midtrans, dan API kustom logistik Pihak Ketiga.',
      'Merestrukturisasi legacy database MySQL berukuran 50GB+ sehingga memangkas query latency hingga 60%.',
      'Menulis automated unit tests dan integration tests dengan cakupan testing mencapai 85%.'
    ]
  },
  {
    id: 'exp3',
    role: 'Junior Web Developer',
    company: 'Creative Media Studio',
    period: '2022 - 2023',
    description: 'Membangun landing pages responsif berkonversi tinggi dan portal berita interaktif untuk berbagai sektor bisnis.',
    bullets: [
      'Mengembangkan website multi-bahasa menggunakan Laravel Blade & Tailwind CSS.',
      'Melaksanakan optimasi SEO on-page dan audit aksesibilitas (W3C/WCAG).',
      'Collab dengan desainer UI/UX untuk mengimplementasikan animasi transisi mikro yang mulus.'
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'SaaS Multi-Tenant POS System',
    description: 'Sistem Point of Sale multi-tenant tangguh yang dibangun menggunakan Laravel, Livewire, dan PostgreSQL.',
    extendedDescription: 'Aplikasi ERP & POS modern yang mendukung multi-outlet, modul kepegawaian, manajemen stok real-time, cetak thermal melingkar otomatis, serta laporan akunting komprehensif. Dibangun dengan memisahkan tenant menggunakan skema basis data terpisah demi privasi dan keamanan maksimum.',
    category: 'Fullstack',
    tags: ['Laravel', 'PostgreSQL', 'Tailwind CSS', 'Livewire', 'Charts'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/laravel-pos-saas',
    featured: true,
    completionDate: 'Desember 2025',
    highlights: [
      'Multi-tenant database isolation architecture.',
      'Offline-first synchronizing using background queue processing.',
      'Complete accounting statements generation in PDF & Excel formats.'
    ]
  },
  {
    id: 'p2',
    title: 'Decentralized Clean Portfolio Generator',
    description: 'Generator website portofolio minimalis instan menggunakan React 19, TypeScript, dan Tailwind CSS.',
    extendedDescription: 'Kunci kreativitas instan bagi developer untuk memublikasikan hasil karya mereka dalam hitungan menit. Menggunakan file data JSON yang mudah disesuaikan, visual bertransisi tinggi, formulir contact form aman, dan skema warna adaptif yang elegan.',
    category: 'Frontend',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vite'],
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/portfolio-canvas',
    featured: true,
    completionDate: 'Maret 2026',
    highlights: [
      'Full responsive adaptivity and dynamic transitions.',
      'Interactive dark/light theme switching with native custom properties.',
      'No tracking clean architecture prioritizing raw speed.'
    ]
  },
  {
    id: 'p3',
    title: 'E-Learning Management Platform',
    description: 'Platform manajemen pembelajaran interaktif dengan fitur live streaming dan sistem penilaian kustom.',
    extendedDescription: 'Membangun aplikasi web kolaboratif penuh di mana pengajar dapat mengunggah modul kuliah, melacak progress murid, mengadakan ujian interaktif, serta berdiskusi real-time via forum komunitas. Dilengkapi dengan backend Laravel API dan Next.js client-side.',
    category: 'Fullstack',
    tags: ['Laravel API', 'Next.js', 'MySQL', 'Redis', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/edu-learn',
    featured: true,
    completionDate: 'Februari 2026',
    highlights: [
      'REST API architecture with Sanctum API protection.',
      'Real-time announcements using WebSocket connections.',
      'Optimized media streaming and modular quiz creation widgets.'
    ]
  },
  {
    id: 'p4',
    title: 'Intelligent Inventory Analytics',
    description: 'Dashboard analitik pergudangan cerdas dengan integrasi pemrosesan prediktif data inventaris.',
    extendedDescription: 'Membantu pelaku industri manufaktur memetakan kebutuhan stok barang di masa depan menggunakan historis data pengiriman. Visualisasi grafik interaktif dibuat menggunakan D3.js dan Recharts, dihubungkan dengan Node.js service.',
    category: 'Backend',
    tags: ['Express', 'TypeScript', 'Recharts', 'PostgreSQL', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/inventory-predict',
    featured: false,
    completionDate: 'Oktober 2025',
    highlights: [
      'Highly interactive chart interfaces using Recharts and D3.',
      'Modular database query pipelines saving indices footprint.',
      'Secure JSON Web Token (JWT) workflow validation.'
    ]
  },
  {
    id: 'p5',
    title: 'Minimalist Blog Engine API',
    description: 'Engine backend manajemen artikel (headless CMS) yang dirancang ultra cepat dengan PHP Laravel.',
    extendedDescription: 'Penyedia fungsionalitas manajemen aset digital, konten pos, kategori dinamis, otentikasi role-based, serta sistem komentar bersarang yang terintegrasi secara modular.',
    category: 'Backend',
    tags: ['Laravel', 'MySQL', 'JWT', 'Sanctum', 'API Swagger'],
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/laravel-headless-cms',
    featured: false,
    completionDate: 'Agustus 2025',
    highlights: [
      'Automated Swagger/OpenAPI documentation generation.',
      'Nested comments tree optimization using CTE queries.',
      'Redis query caching reducing request cycles.'
    ]
  },
  {
    id: 'p6',
    title: 'Interactive Travel Board',
    description: 'Aplikasi pelacak rencana liburan kolaboratif dengan visual interaktif peta bagi para petualang.',
    extendedDescription: 'Aplikasi ringkas berfokus pada kemudahan koordinasi rencana perjalanan keluarga dengan visual pinpoint rencana lokasi, integrasi saku budget perjalanan, serta check-list barang bawaan bersama.',
    category: 'Frontend',
    tags: ['React', 'Geocoding API', 'Tailwind CSS', 'Context API'],
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    githubUrl: 'https://github.com/hannkey16/travel-board',
    featured: false,
    completionDate: 'Juni 2025',
    highlights: [
      'Smooth client-side routing and transitions.',
      'Advanced responsive sidebar design for mobile usage.',
      'Integrated currency converter widgets.'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Suryo Widjaja',
    role: 'CEO & Founder',
    company: 'Sinar Tech Solution',
    content: 'HannKey16 adalah salah satu developer dengan kedisiplinan kode tertinggi yang pernah kami kontrak. Sistem POS Laravel yang dirancangnya berjalan tanpa kendala, sangat responsif, dan mudah dipetakan.',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=suryo'
  },
  {
    id: 't2',
    name: 'Anisa Rachmawati',
    role: 'Product Manager',
    company: 'EduFun Indonesia',
    content: 'Kombinasi skill desain visual UI/UX unik dan kecepatan pengembangan React & Laravel membuat proyek e-learning berjalan melampaui ekspektasi. Sentuhan interaksinya luar biasa rapi.',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anisa'
  }
];

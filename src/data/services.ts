export type ServiceCategory = "roblox" | "web" | "bundle";

export interface PricingPackage {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  name: string;
  subtitle: string;
  price: number;
  pricePrefix?: string;
  originalPrice?: number;
  deliveryTime: string;
  revisions: string;
  popular?: boolean;
  badge?: string;
  accent: "violet" | "cyan" | "emerald";
  features: string[];
  deliverables: string[];
}

export interface AddonOption {
  id: string;
  category: ServiceCategory | "all";
  label: string;
  price: number;
  description: string;
}

export interface PortfolioItem {
  id: string;
  category: "roblox" | "web";
  title: string;
  subtitle: string;
  clientType: string;
  buildTime: string;
  metric: string;
  tags: string[];
  visualVariant:
    | "roblox-cyberpunk"
    | "roblox-fantasy"
    | "roblox-obby"
    | "web-gaming"
    | "web-store"
    | "web-agency";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  service: string;
  rating: number;
  quote: string;
  initials: string;
  accentClass: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CATEGORY_TABS: {
  id: ServiceCategory;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: "roblox",
    label: "Map Roblox",
    shortDesc: "Obby, Simulator, Roleplay, Lobby & Custom World",
  },
  {
    id: "web",
    label: "Pembuatan Website",
    shortDesc: "Landing Page, Web Komunitas, Toko & Next.js App",
  },
  {
    id: "bundle",
    label: "Bundling Hemat",
    shortDesc: "Paket Map Roblox + Website Sekaligus (Hemat 20%)",
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  // ================= ROBLOX MAP PACKAGES =================
  {
    id: "roblox-starter",
    category: "roblox",
    categoryLabel: "Jasa Map Roblox",
    name: "Starter Map",
    subtitle: "Cocok untuk Lobby, Mini Obby, atau Showcase Room awal",
    price: 250000,
    deliveryTime: "2 – 4 Hari",
    revisions: "2x Revisi",
    accent: "violet",
    features: [
      "Ukuran map Small – Medium (hingga 250×250 studs)",
      "Gaya Low-Poly rapi atau Stylized Roblox modern",
      "Setup Lighting, Skybox & atmosfer dasar",
      "Optimasi part & collision agar anti-lag di HP",
      "Spawn location & penataan jalur pemain rapi",
    ],
    deliverables: ["File utuh .rbxl / .rbxm", "Preview screenshot sebelum serah terima"],
  },
  {
    id: "roblox-pro",
    category: "roblox",
    categoryLabel: "Jasa Map Roblox",
    name: "Pro World Map",
    subtitle: "Paling laris untuk Game Simulator, Tycoon, & Roleplay",
    price: 750000,
    originalPrice: 950000,
    deliveryTime: "5 – 10 Hari",
    revisions: "4x Revisi",
    popular: true,
    badge: "Paling Laris",
    accent: "violet",
    features: [
      "Ukuran map Medium – Large (hingga 700×700 studs)",
      "Custom Terrain & multi-area (Lobby, Shop, Arena/Zone)",
      "Aset 3D custom & detail interior/eksterior proporsional",
      "Lighting sinematik (Atmosphere, Bloom, SunRays)",
      "Optimasi StreamingEnabled agar ringan di HP & PC",
      "Bonus basic script (Teleport / Door / Leaderboard dasar)",
    ],
    deliverables: [
      "File project .rbxl siap publish",
      "Folder asset terstruktur di Explorer",
      "Panduan import & publish ke Roblox",
    ],
  },
  {
    id: "roblox-studio",
    category: "roblox",
    categoryLabel: "Jasa Map Roblox",
    name: "Full Studio Experience",
    subtitle: "Untuk Map Skala Besar, Event Brand, atau Game Komersial",
    price: 1800000,
    pricePrefix: "Mulai",
    deliveryTime: "10 – 21 Hari",
    revisions: "Revisi Fleksibel",
    badge: "Full Custom",
    accent: "violet",
    features: [
      "Ukuran map Large – Open World (1000+ studs / multi-island)",
      "Custom 3D Mesh (Blender) & tekstur PBR eksklusif",
      "Sistem interaktif Luau (Quest, Shop UI, Gamepass ready)",
      "Audio ambience, VFX partikel, & animasi environment",
      "Optimasi performa mendalam untuk Mobile & PC",
      "Prioritas komunikasi & update progres harian via WA",
    ],
    deliverables: [
      "Full source .rbxl + aset Blender (.fbx)",
      "Dokumentasi sistem & struktur script",
      "Garansi perbaikan bug minor 14 hari",
    ],
  },

  // ================= WEBSITE PACKAGES =================
  {
    id: "web-landing",
    category: "web",
    categoryLabel: "Jasa Pembuatan Website",
    name: "Landing Page Express",
    subtitle: "Ideal untuk jualan jasa, promosi game, atau portofolio personal",
    price: 450000,
    deliveryTime: "2 – 4 Hari",
    revisions: "2x Revisi",
    accent: "cyan",
    features: [
      "1 Halaman penuh modern & responsif (HP, Tablet, Desktop)",
      "Dibangun dengan Next.js + Tailwind CSS super cepat",
      "Integrasi tombol WhatsApp pintar dengan pesan otomatis",
      "Katalog harga, portofolio, testimoni & FAQ interaktif",
      "Gratis bantuan deploy online permanen di Vercel",
    ],
    deliverables: ["Full source code (GitHub/ZIP)", "Website live siap dibagikan"],
  },
  {
    id: "web-pro",
    category: "web",
    categoryLabel: "Jasa Pembuatan Website",
    name: "Web Studio & Bisnis Pro",
    subtitle: "Terbaik untuk Brand, Komunitas Game, Agensi, & Katalog Lengkap",
    price: 1250000,
    originalPrice: 1550000,
    deliveryTime: "5 – 10 Hari",
    revisions: "4x Revisi",
    popular: true,
    badge: "Paling Laris",
    accent: "cyan",
    features: [
      "Hingga 6 halaman custom (Home, Harga, Portofolio, Detail, dll)",
      "Desain UI/UX eksklusif Dark/Light sesuai identitas brand",
      "Fitur kalkulator harga / form brief otomatis kirim ke WA",
      "Optimasi SEO (Metadata, OpenGraph, Sitemap) & kecepatan 95+",
      "Animasi halus & micro-interaction kelas premium",
      "Gratis setup custom domain & hosting Vercel gratis",
    ],
    deliverables: [
      "Full source code Next.js TypeScript",
      "Setup Vercel + panduan ganti konten/harga",
      "Garansi support teknis 14 hari",
    ],
  },
  {
    id: "web-custom",
    category: "web",
    categoryLabel: "Jasa Pembuatan Website",
    name: "Custom Web App",
    subtitle: "Untuk Web Top-Up, Dashboard Admin, Database, & Integrasi API",
    price: 2800000,
    pricePrefix: "Mulai",
    deliveryTime: "10 – 21 Hari",
    revisions: "Revisi Fleksibel",
    badge: "Fullstack",
    accent: "cyan",
    features: [
      "Arsitektur Fullstack Next.js / NestJS sesuai kebutuhan",
      "Database (PostgreSQL / Supabase) & sistem Login Admin",
      "Kelola produk, harga, order & konten langsung dari dashboard",
      "Integrasi Payment Gateway / Webhook Discord / WhatsApp API",
      "Keamanan data, validasi, & performa production-ready",
      "Garansi maintenance & bug-fix selama 30 hari",
    ],
    deliverables: [
      "Full source code Frontend & Backend",
      "Dokumentasi API & panduan admin",
      "Deployment lengkap ke Vercel / Cloud",
    ],
  },

  // ================= BUNDLE PACKAGES =================
  {
    id: "bundle-starter",
    category: "bundle",
    categoryLabel: "Paket Bundling Map + Web",
    name: "Starter Creator Bundle",
    subtitle: "Map Lobby/Obby + Landing Page Promosi Game dalam satu paket",
    price: 600000,
    originalPrice: 700000,
    deliveryTime: "4 – 7 Hari",
    revisions: "3x Revisi",
    accent: "emerald",
    features: [
      "Semua fitur paket Starter Map Roblox (.rbxl)",
      "Semua fitur paket Landing Page Express (Next.js)",
      "Desain website selaras dengan tema & warna map game",
      "Tombol Play on Roblox, Discord & WhatsApp terintegrasi",
      "Gratis deploy website ke Vercel",
    ],
    deliverables: ["File Map .rbxl", "Source code Web + Live URL Vercel"],
  },
  {
    id: "bundle-studio",
    category: "bundle",
    categoryLabel: "Paket Bundling Map + Web",
    name: "Studio Launch Bundle",
    subtitle: "Paket paling hemat untuk rilis Game Roblox & Web Official sekaligus",
    price: 1750000,
    originalPrice: 2200000,
    deliveryTime: "7 – 14 Hari",
    revisions: "4x Revisi",
    popular: true,
    badge: "Hemat Rp 450rb",
    accent: "emerald",
    features: [
      "Semua fitur Pro World Map (hingga 700×700 studs + Lighting)",
      "Semua fitur Web Studio & Bisnis Pro (multi-page Next.js)",
      "Halaman showcase game, leaderboard info & katalog store",
      "Optimasi FPS Roblox & Core Web Vitals Website",
      "Gratis setup custom domain & deploy Vercel",
    ],
    deliverables: [
      "Full Map .rbxl + asset terstruktur",
      "Full source code Next.js + Live Vercel",
      "Prioritas support 14 hari",
    ],
  },
  {
    id: "bundle-enterprise",
    category: "bundle",
    categoryLabel: "Paket Bundling Map + Web",
    name: "Enterprise Game Brand",
    subtitle: "Solusi total untuk Studio Game, Komunitas Besar, atau Brand Activation",
    price: 4000000,
    pricePrefix: "Mulai",
    deliveryTime: "14 – 28 Hari",
    revisions: "Revisi Fleksibel",
    badge: "VIP Priority",
    accent: "emerald",
    features: [
      "Full Studio Experience Map (Open World + Custom Blender + Luau)",
      "Custom Web App lengkap dengan Admin Panel & Database",
      "Integrasi Roblox API / Discord Webhook real-time",
      "Dedicated timeline & laporan progres berkala",
      "Garansi maintenance penuh 30 hari pasca rilis",
    ],
    deliverables: [
      "Full source Map, 3D Assets & Web App",
      "Deployment & handover lengkap",
      "Konsultasi scaling gratis",
    ],
  },
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: "addon-express",
    category: "all",
    label: "Pengerjaan Express (Prioritas Cepat)",
    price: 200000,
    description: "Percepatan antrian pengerjaan hingga 40% lebih cepat",
  },
  {
    id: "addon-luau",
    category: "roblox",
    label: "Custom Script Luau (Shop / Teleport / UI)",
    price: 250000,
    description: "Tambahan sistem scripting interaktif siap pakai di Roblox Studio",
  },
  {
    id: "addon-blender",
    category: "roblox",
    label: "Paket 5 Aset 3D Custom (Blender)",
    price: 200000,
    description: "Model 3D eksklusif buatan khusus untuk ciri khas map kamu",
  },
  {
    id: "addon-seo-domain",
    category: "web",
    label: "Setup Custom Domain + Email Bisnis",
    price: 150000,
    description: "Bantuan koneksi DNS domain (.com/.id) ke Vercel sampai aktif",
  },
  {
    id: "addon-copywriting",
    category: "web",
    label: "Copywriting & Riset Konten Konversi",
    price: 150000,
    description: "Penulisan teks jualan persuasif untuk seluruh section web",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "port-cyberpunk",
    category: "roblox",
    title: "Neo-Jakarta Cyberpunk RP City",
    subtitle: "Map Roleplay open-city dengan sistem distrik, neon skyline & interior toko.",
    clientType: "Komunitas Roleplay Indonesia",
    buildTime: "12 Hari",
    metric: "Ringan di Mobile • 45K+ Visits",
    tags: ["Roblox Studio", "Roleplay", "Custom Lighting", "StreamingEnabled"],
    visualVariant: "roblox-cyberpunk",
  },
  {
    id: "port-fantasy",
    category: "roblox",
    title: "Aetheris Floating Island RPG",
    subtitle: "Dunia fantasi pulau melayang lengkap dengan dungeon kristal, lobby & boss arena.",
    clientType: "Indie Roblox Studio",
    buildTime: "9 Hari",
    metric: "5 Zona Unik • Low-Poly Stylized",
    tags: ["Custom Terrain", "Blender Mesh", "RPG Map", "VFX"],
    visualVariant: "roblox-fantasy",
  },
  {
    id: "port-obby",
    category: "roblox",
    title: "SkyPulse Tower & Speed Obby",
    subtitle: "Map obby 120 stage penuh warna dengan checkpoint otomatis & lobby interaktif.",
    clientType: "Creator YouTube Gaming",
    buildTime: "4 Hari",
    metric: "120 Stages • Anti-Lag Build",
    tags: ["Obby Map", "Checkpoint Script", "Vibrant Theme"],
    visualVariant: "roblox-obby",
  },
  {
    id: "port-web-gaming",
    category: "web",
    title: "Vortex Esports & Community Hub",
    subtitle: "Portal komunitas gaming dengan jadwal turnamen, showcase tim & integrasi Discord.",
    clientType: "Esports Community",
    buildTime: "7 Hari",
    metric: "99/100 Lighthouse • Vercel Edge",
    tags: ["Next.js", "Tailwind CSS", "Dark UI", "SEO Ready"],
    visualVariant: "web-gaming",
  },
  {
    id: "port-web-store",
    category: "web",
    title: "KuroTopup — Digital Game Store",
    subtitle: "Website katalog produk digital & layanan top-up dengan order cepat langsung ke WhatsApp.",
    clientType: "UMKM Gaming Store",
    buildTime: "5 Hari",
    metric: "+180% Konversi Klik WA",
    tags: ["Next.js", "WhatsApp Checkout", "Responsive"],
    visualVariant: "web-store",
  },
  {
    id: "port-web-agency",
    category: "web",
    title: "Nusantara Dev Studio Profile",
    subtitle: "Company profile & halaman harga agensi kreatif dengan kalkulator estimasi interaktif.",
    clientType: "Creative Studio",
    buildTime: "6 Hari",
    metric: "< 0.8s Load Time • Custom UI",
    tags: ["App Router", "TypeScript", "Bento Grid"],
    visualVariant: "web-agency",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Pilih Paket & Klik WhatsApp",
    description:
      "Pilih paket Map Roblox atau Website yang sesuai, lalu klik tombol WA. Detail paket langsung terisi otomatis agar konsultasi lebih cepat.",
  },
  {
    step: "02",
    title: "Diskusi Konsep & DP 50%",
    description:
      "Kirim referensi gambar, tema, atau fitur yang diinginkan. Setelah scope & timeline disepakati, pengerjaan dimulai setelah DP 50%.",
  },
  {
    step: "03",
    title: "Pengerjaan & Preview Progres",
    description:
      "Kami kirim update progres berkala (screenshot/video Roblox Studio atau link preview Vercel) supaya kamu bisa pantau hasilnya secara real-time.",
  },
  {
    step: "04",
    title: "Revisi, Pelunasan & Serah Terima",
    description:
      "Setelah revisi selesai dan hasilnya pas, lakukan pelunasan lalu terima file penuh (.rbxl / source code GitHub + website langsung online).",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Raka Pratama",
    role: "Founder Komunitas RP Roblox",
    service: "Pro World Map",
    rating: 5,
    quote:
      "Map roleplay-nya rapi banget dan lighting-nya kerasa studio luar negeri! Yang paling penting di HP tetap lancar tanpa lag, player komunitas langsung betah.",
    initials: "RP",
    accentClass: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "testi-2",
    name: "Nadia Kusuma",
    role: "Owner Digital Gaming Store",
    service: "Web Studio & Bisnis Pro",
    rating: 5,
    quote:
      "Tampilan web-nya clean, dark mode-nya mahal, dan fitur klik harga langsung masuk WA dengan format pesanan bikin closing jauh lebih gampang dan nggak ribet.",
    initials: "NK",
    accentClass: "from-cyan-500 to-blue-500",
  },
  {
    id: "testi-3",
    name: "Dimas Arya",
    role: "Roblox Game Creator",
    service: "Studio Launch Bundle",
    rating: 5,
    quote:
      "Ambil paket bundling Map + Web sekaligus buat rilis game baru. Komunikasinya enak, progres selalu di-update lewat WA, dan deploy Vercel-nya dibantuin sampai beres gratis.",
    initials: "DA",
    accentClass: "from-emerald-500 to-teal-500",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana cara memesan jasa di YokaLoop?",
    answer:
      "Sangat mudah! Cukup pilih paket di bagian Harga (atau gunakan Kalkulator Custom), lalu klik tombol WhatsApp. Pesan sudah otomatis berisi detail paket pilihanmu—tinggal kirim dan tim kami akan langsung merespon.",
  },
  {
    question: "Apakah harga yang tertera sudah final atau bisa custom sesuai budget?",
    answer:
      "Harga pada paket Starter & Pro sudah jelas dan transparan sesuai fitur yang tertera. Jika kamu punya kebutuhan khusus atau budget tertentu, kita bisa diskusi di WhatsApp untuk menyesuaikan skala map atau fitur website-nya.",
  },
  {
    question: "File apa saja yang saya terima setelah pengerjaan selesai?",
    answer:
      "Untuk jasa Map Roblox, kamu menerima file project penuh (.rbxl / .rbxm) yang siap di-upload ke Roblox Studio milikmu. Untuk jasa Website, kamu menerima full source code Next.js (ZIP atau push ke GitHub) plus bantuan deploy gratis ke Vercel.",
  },
  {
    question: "Apakah website yang dibuat benar-benar bisa di-hosting gratis?",
    answer:
      "Ya! Karena kami membangun website dengan Next.js yang teroptimasi untuk Vercel Hobby, kamu bisa menjalankan website secara gratis tanpa biaya sewa server bulanan. Kamu hanya perlu beli domain sendiri jika ingin memakai .com / .id.",
  },
  {
    question: "Bagaimana sistem pembayaran dan revisinya?",
    answer:
      "Pembayaran menggunakan sistem DP 50% di awal setelah konsep disepakati, dan pelunasan 50% setelah preview akhir disetujui. Setiap paket sudah termasuk kuota revisi (2x hingga fleksibel) agar hasil benar-benar sesuai ekspektasi.",
  },
  {
    question: "Apakah map Roblox yang dibuat aman dari lag di HP (Mobile)?",
    answer:
      "Tentu. Kami selalu menerapkan optimasi jumlah part, collision fidelity, union/mesh yang efisien, dan konfigurasi StreamingEnabled sehingga map tetap terlihat detail namun ringan dimainkan di perangkat mobile maupun PC.",
  },
];

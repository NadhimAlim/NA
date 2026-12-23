import { promises as fs } from 'node:fs';
import path from 'node:path';

export type Content = {
  technologies: string[];
  portfolio: { type: string; title: string; desc: string; tech: string[]; image: string }[];
  plans: { name: string; title: string; price: string; sub: string; items: string[]; featured?: boolean }[];
  faq: { question: string; answer: string }[];
  news: { title: string; category: string; date: string; summary: string; image: string; status: 'draft' | 'published' }[];
};

export const defaultContent: Content = {
  technologies: ['Next.js', 'React', 'Flutter', 'Tailwind CSS', 'Figma', 'AI & Automation'],
  portfolio: [
    { type: 'Website', title: 'Sistem Manajemen Showroom & AI CS', desc: 'Platform inventaris kendaraan dan asisten AI untuk melayani pertanyaan pelanggan.', tech: ['Next.js', 'Gemini AI', 'PostgreSQL'], image: '' },
    { type: 'Aplikasi', title: 'Portal Akademik & Absensi Sekolah', desc: 'Aplikasi sekolah untuk absensi, jadwal, nilai, dan komunikasi orang tua.', tech: ['Flutter', 'Laravel', 'Cloud'], image: '' },
    { type: 'Aplikasi', title: 'Platform LMS Multi-Role', desc: 'Sistem pembelajaran online lengkap dengan kelas, evaluasi, dan analitik.', tech: ['React', 'Node.js', 'Tailwind'], image: '' },
    { type: 'Desain Grafis', title: 'Rebranding Identitas Digital UMKM', desc: 'Pembaruan identitas visual, panduan brand, dan aset konten media sosial.', tech: ['Figma', 'Brand system', 'Social media'], image: '' },
  ],
  plans: [
    { name: 'Starter', title: 'Landing Page & UMKM', price: 'Rp 1,8 jt', sub: 'Estimasi pengerjaan 5–7 hari kerja', items: ['1 halaman landing page responsif', 'Domain .com & cloud hosting 1 tahun', 'Optimasi SEO on-page dasar', 'Integrasi WhatsApp & 2x revisi'] },
    { name: 'Business / Growth', title: 'Company Profile & E-Commerce', price: 'Rp 4,5 jt', sub: 'Estimasi pengerjaan 2–3 minggu kerja', items: ['Multi-halaman (hingga 8 halaman)', 'Dashboard admin & CMS kustom', 'Bonus widget AI CS dasar 24/7', 'Optimasi kecepatan & SSL', '5x revisi & maintenance 1 bulan'], featured: true },
    { name: 'Enterprise / Custom', title: 'Aplikasi & Sistem Informasi', price: 'Custom', sub: 'Estimasi pengerjaan 4–8 minggu kerja', items: ['Aplikasi mobile (Kotlin / Flutter)', 'Web app multi-role & dashboard', 'Integrasi API, payment & AI', 'Dukungan dan kontrak SLA'] },
  ],
  faq: [
    { question: 'Bagaimana sistem pembayaran dan termin proyek?', answer: 'Pembayaran dilakukan bertahap sesuai milestone proyek. Biasanya dimulai dengan DP, dilanjutkan saat desain disetujui, dan pelunasan setelah produk siap diluncurkan.' },
    { question: 'Apakah ada garansi bug dan layanan maintenance?', answer: 'Ada. Setiap proyek mendapat masa garansi bug setelah peluncuran. Paket maintenance tersedia untuk update, backup, dan bantuan teknis rutin.' },
    { question: 'Berapa kali revisi yang diberikan selama pengerjaan?', answer: 'Jumlah revisi mengikuti paket yang dipilih. Kami menyepakati arah desain dan ruang lingkup sejak awal agar proses tetap nyaman dan terukur.' },
    { question: 'Apakah source code dan aset desain menjadi hak milik klien?', answer: 'Tentu saja. Setelah pelunasan, source code dan aset desain yang dibuat khusus untuk proyek akan diserahkan kepada Anda.' },
  ],
  news: [],
};

const file = path.join(process.cwd(), 'data', 'content.json');
export async function getContent(): Promise<Content> {
  try { return { ...defaultContent, ...JSON.parse(await fs.readFile(file, 'utf8')) } as Content; }
  catch { return defaultContent; }
}
export async function saveContent(value: Content) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2), 'utf8');
}
export function isAdmin(password: string | null) {
  const expected = process.env.ADMIN_PASSWORD || 'naadmin123';
  return Boolean(password) && password === expected;
}

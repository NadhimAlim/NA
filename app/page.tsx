'use client';

import { FormEvent, useEffect, useState } from 'react';
import type { Content } from '@/lib/content';

const services = [
  { icon: '◎', title: 'Website & E-Commerce', text: 'Website cepat, responsif, dan siap mengubah pengunjung menjadi pelanggan.', tags: ['Company profile', 'Toko online', 'SEO & performa'] },
  { icon: '▣', title: 'Aplikasi Mobile & Web', text: 'Aplikasi custom yang menyederhanakan proses dan memberi pengalaman terbaik.', tags: ['Android & iOS', 'Dashboard admin', 'Integrasi API'] },
  { icon: '✳', title: 'Desain Grafis & Brand', text: 'Identitas visual konsisten yang bikin bisnis mudah dikenali dan dipercaya.', tags: ['Logo & branding', 'UI/UX design', 'Konten sosial media'] },
  { icon: '⌘', title: 'AI & Otomasi Customer Service', text: 'Jawab pelanggan lebih cepat dengan chatbot cerdas yang selalu siap membantu.', tags: ['Chatbot 24/7', 'WhatsApp automation', 'Knowledge base'] },
];
const projects = [
  { type: 'Website', title: 'Sistem Manajemen Showroom & AI CS', desc: 'Platform inventaris kendaraan dan asisten AI untuk melayani pertanyaan pelanggan.', tech: ['Next.js', 'Gemini AI', 'PostgreSQL'], color: 'lavender', symbol: '↗' },
  { type: 'Aplikasi', title: 'Portal Akademik & Absensi Sekolah', desc: 'Aplikasi sekolah untuk absensi, jadwal, nilai, dan komunikasi orang tua.', tech: ['Flutter', 'Laravel', 'Cloud'], color: 'mint', symbol: '◫' },
  { type: 'Aplikasi', title: 'Platform LMS Multi-Role', desc: 'Sistem pembelajaran online lengkap dengan kelas, evaluasi, dan analitik.', tech: ['React', 'Node.js', 'Tailwind'], color: 'peach', symbol: '▤' },
  { type: 'Desain Grafis', title: 'Rebranding Identitas Digital UMKM', desc: 'Pembaruan identitas visual, panduan brand, dan aset konten media sosial.', tech: ['Figma', 'Brand system', 'Social media'], color: 'blue', symbol: '✳' },
];
const steps = [
  ['01', 'Konsultasi & Discovery', 'Kami pahami tujuan, tantangan, dan kebutuhan bisnis Anda.'],
  ['02', 'Strategi & Desain', 'Ruang lingkup jelas, lalu kami susun konsep dan prototipe.'],
  ['03', 'Development & QA', 'Produk dibangun dengan standar modern dan diuji menyeluruh.'],
  ['04', 'Launch & Support', 'Kami bantu peluncuran, dokumentasi, dan dukungan setelah rilis.'],
];
const plans = [
  { name: 'Starter', title: 'Landing Page & UMKM', price: 'Rp 1,8 jt', sub: 'Estimasi pengerjaan 5–7 hari kerja', items: ['1 halaman landing page responsif', 'Domain .com & cloud hosting 1 tahun', 'Optimasi SEO on-page dasar', 'Integrasi WhatsApp & 2x revisi'] },
  { name: 'Business / Growth', title: 'Company Profile & E-Commerce', price: 'Rp 4,5 jt', sub: 'Estimasi pengerjaan 2–3 minggu kerja', items: ['Multi-halaman (hingga 8 halaman)', 'Dashboard admin & CMS kustom', 'Bonus widget AI CS dasar 24/7', 'Optimasi kecepatan & SSL', '5x revisi & maintenance 1 bulan'], featured: true },
  { name: 'Enterprise / Custom', title: 'Aplikasi & Sistem Informasi', price: 'Custom', sub: 'Estimasi pengerjaan 4–8 minggu kerja', items: ['Aplikasi mobile (Kotlin / Flutter)', 'Web app multi-role & dashboard', 'Integrasi API, payment & AI', 'Dukungan dan kontrak SLA'] },
];
const faqs = [
  ['Bagaimana sistem pembayaran dan termin proyek?', 'Pembayaran dilakukan bertahap sesuai milestone proyek. Biasanya dimulai dengan DP, dilanjutkan saat desain disetujui, dan pelunasan setelah produk siap diluncurkan.'],
  ['Apakah ada garansi bug dan layanan maintenance?', 'Ada. Setiap proyek mendapat masa garansi bug setelah peluncuran. Paket maintenance tersedia untuk update, backup, dan bantuan teknis rutin.'],
  ['Berapa kali revisi yang diberikan selama pengerjaan?', 'Jumlah revisi mengikuti paket yang dipilih. Kami menyepakati arah desain dan ruang lingkup sejak awal agar proses tetap nyaman dan terukur.'],
  ['Apakah source code dan aset desain menjadi hak milik klien?', 'Tentu saja. Setelah pelunasan, source code dan aset desain yang dibuat khusus untuk proyek akan diserahkan kepada Anda.'],
];
type Message = { from: 'bot' | 'user'; text: string };

function getReply(question: string, faq: Content['faq']) {
  const q = question.toLowerCase();
  const matched = faq.find(item => item.question.toLowerCase().split(/\s+/).some(word => word.length > 4 && q.includes(word)));
  if (matched) return matched.answer;
  if (/harga|biaya|paket|berapa/.test(q)) return 'Paket website mulai Rp 1,8 juta, paket bisnis mulai Rp 4,5 juta. Aplikasi dan kebutuhan custom kami hitung berdasarkan fitur. Mau ceritakan kebutuhan proyek Anda?';
  if (/layanan|jasa|bisa buat|bikin/.test(q)) return 'Kami mengerjakan website & e-commerce, aplikasi mobile/web, desain grafis & branding, serta integrasi AI dan otomasi customer service.';
  if (/waktu|lama|berapa hari|durasi/.test(q)) return 'Landing page biasanya 5–7 hari kerja. Website bisnis sekitar 2–3 minggu, sementara aplikasi custom menyesuaikan ruang lingkup fitur.';
  if (/kontak|whatsapp|hubungi|konsultasi/.test(q)) return 'Anda bisa konsultasi gratis lewat WhatsApp. Klik tombol “Konsultasi Gratis” di atas, ceritakan ide Anda, dan tim NA akan membantu langkah berikutnya.';
  if (/ai|chatbot/.test(q)) return 'Kami bisa mengintegrasikan chatbot AI ke website atau WhatsApp Anda. Bot dapat menjawab FAQ, membantu calon pelanggan, dan meneruskan percakapan ke tim Anda.';
  return 'Terima kasih sudah bertanya! NA membantu bisnis dengan website, aplikasi, desain grafis, dan solusi AI. Coba tanyakan tentang layanan, estimasi harga, atau waktu pengerjaan ya.';
}

function ChatWidget({ faq }: { faq: Content['faq'] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([{ from: 'bot', text: 'Hai! 👋 Saya asisten NA. Ada yang bisa saya bantu tentang website, aplikasi, desain, atau AI?' }]);
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener('na-open-chat', openChat);
    return () => window.removeEventListener('na-open-chat', openChat);
  }, []);
  function send(e: FormEvent) {
    e.preventDefault(); if (!input.trim()) return;
    const question = input.trim(); setMessages(m => [...m, { from: 'user', text: question }, { from: 'bot', text: getReply(question, faq) }]); setInput('');
  }
  return <>
    {open && <section className="chat-panel" aria-label="Chat dengan asisten NA">
      <header className="chat-head"><div className="bot-avatar">NA</div><div><b>Asisten NA</b><small><i /> Biasanya membalas instan</small></div><button onClick={() => setOpen(false)} aria-label="Tutup chat">×</button></header>
      <div className="chat-messages">{messages.map((m, i) => <p key={i} className={`message ${m.from}`}>{m.text}</p>)}</div>
      <div className="quick-asks">{['Layanan apa saja?', 'Info harga'].map(x => <button key={x} onClick={() => { setInput(x); }}>{x}</button>)}</div>
      <form className="chat-form" onSubmit={send}><input value={input} onChange={e => setInput(e.target.value)} placeholder="Tulis pesan..." aria-label="Tulis pesan" /><button aria-label="Kirim pesan">➤</button></form>
      <div className="chat-foot">Didukung AI · NA Digital Studio</div>
    </section>}
    <button className={`chat-launch ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label={open ? 'Tutup chat' : 'Chat dengan AI CS'}>{open ? '×' : <><span className="chat-bubble-icon">✦</span><span className="chat-label">Tanya NA</span></>}</button>
  </>;
}

export default function Home() {
  const [managed, setManaged] = useState<Content | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { fetch('/api/content').then(r => r.json()).then(setManaged).catch(() => undefined); }, []);
  const liveProjects = managed?.portfolio ?? projects;
  const livePlans = managed?.plans ?? plans;
  const liveFaq = managed?.faq ?? faqs.map(([question, answer]) => ({ question, answer }));
  return <main>
    <nav className="navbar"><a className="brand" href="#home"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>Nadhim Alim Digital</b><small>SOFTWARE & BRAND STUDIO</small></span></a><div className="nav-links"><a href="#layanan">Layanan</a><a href="#portofolio">Portofolio</a><a href="/berita">Berita</a><a href="#alur">Alur Kerja</a><a href="#paket">Paket</a><a href="#faq">FAQ</a></div><a className="button button-primary nav-cta" href="https://wa.me/6281234567890?text=Halo%20NA%2C%20saya%20ingin%20konsultasi%20gratis." target="_blank" rel="noreferrer">Konsultasi Gratis <span>↗</span></a><button className={`menu-toggle ${menuOpen?'open':''}`} aria-label={menuOpen?'Tutup menu':'Buka menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><i/><i/><i/></button>{menuOpen&&<div className="mobile-menu"><div className="mobile-menu-title">MENU</div><a href="#layanan" onClick={()=>setMenuOpen(false)}>Layanan <span>↗</span></a><a href="#portofolio" onClick={()=>setMenuOpen(false)}>Portofolio <span>↗</span></a><a href="/berita" onClick={()=>setMenuOpen(false)}>Portal Berita <span>↗</span></a><a href="#alur" onClick={()=>setMenuOpen(false)}>Alur Kerja <span>↗</span></a><a href="#paket" onClick={()=>setMenuOpen(false)}>Paket Harga <span>↗</span></a><a href="#faq" onClick={()=>setMenuOpen(false)}>FAQ <span>↗</span></a><a className="mobile-menu-cta" href="#kontak" onClick={()=>setMenuOpen(false)}>Konsultasi Gratis <span>↗</span></a></div>}</nav>

    <section className="hero grid-bg" id="home"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow-pill"><span /> Partner Digital untuk Bisnis · Yogyakarta & Remote Indonesia</div><h1>Solusi digital untuk bisnis yang <em>siap bertumbuh.</em></h1><p className="hero-desc"><b>NA (Nadhim Alim)</b> membantu bisnis membangun website profesional, aplikasi custom, identitas brand yang kuat, dan customer service AI yang selalu siap.</p><div className="hero-actions"><a className="button button-dark" href="#kontak">Mulai Proyek <span>→</span></a><a className="button button-outline" href="#portofolio">Lihat Karya Kami</a></div><div className="stats"><div><strong>50<span>+</span></strong><small>Proyek dikerjakan</small></div><div><strong>99<span>%</span></strong><small>Klien puas</small></div><div><strong>24<span>/7</span></strong><small>AI siap membantu</small></div></div></div>
      <div className="console-card"><div className="console-top"><div className="dots"><i/><i/><i/></div><span>NA Studio · Project overview</span><b><i/> Aktif</b></div><div className="console-content"><div className="console-kicker">KUALITAS YANG KAMI KEJAR</div><div className="score-row"><strong>Built to <span>perform.</span></strong><span className="pulse">⌁</span></div><div className="console-line"/><div className="project-label">Fokus proyek kami</div>{[['Website bisnis & e-commerce','Next.js · SEO · cepat','WEB'],['Aplikasi yang bantu operasional','Android · Dashboard','APP'],['AI customer service 24/7','Chatbot · WhatsApp','AI']].map((p,i)=><div className="mini-project" key={p[0]}><span className={`mini-icon tone-${i}`}>{['↗','▣','✦'][i]}</span><div><b>{p[0]}</b><small>{p[1]}</small></div><span className="mini-tag">{p[2]}</span></div>)}</div><div className="console-bottom"><span><i/> Ide Anda, kami wujudkan</span><span>Yogyakarta · Indonesia</span></div></div>
    </div></section>

    <div className="tech-strip"><span>DIBANGUN DENGAN TEKNOLOGI MODERN</span><div>{(managed?.technologies ?? ['Next.js','React','Flutter','Tailwind CSS','Figma','AI & Automation']).map(x=><b key={x}>{x}</b>)}</div></div>

    <section className="section services-section" id="layanan"><div className="section-head"><div><span className="kicker">APA YANG KAMI KERJAKAN</span><h2>Semua kebutuhan digital,<br/><em>dalam satu partner.</em></h2></div><p>Dari ide pertama sampai produk siap digunakan. Kami bantu memilih solusi yang paling pas untuk tujuan bisnis Anda.</p></div><div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.title}><span className={`service-icon icon-${i}`}>{s.icon}</span><h3>{s.title}</h3><p>{s.text}</p><div className="tag-list">{s.tags.map(t=><span key={t}><i>✓</i>{t}</span>)}</div></article>)}</div></section>

    <section className="section process-section" id="alur"><div className="section-head"><div><span className="kicker">ALUR KERJA</span><h2>Jelas prosesnya.<br/><em>Terukur hasilnya.</em></h2></div><p>Kolaborasi yang transparan dari awal hingga peluncuran. Anda selalu tahu proyek sedang berada di tahap mana.</p></div><div className="steps-grid">{steps.map((s,i)=><article className="step" key={s[0]}><div className="step-top"><span>{s[0]}</span><i>{['◉','✳','⌘','↗'][i]}</i></div><h3>{s[1]}</h3><p>{s[2]}</p></article>)}</div></section>

    <section className="section portfolio-section" id="portofolio"><div className="section-head"><div><span className="kicker">PORTOFOLIO & STUDI KASUS</span><h2>Karya yang punya<br/><em>tujuan nyata.</em></h2></div><a className="text-link" href="#kontak">Punya proyek serupa? <span>↗</span></a></div><div className="portfolio-grid">{liveProjects.map((p,i)=><article className="project-card" key={`${p.title}-${i}`}><div className={`project-art art-${projects[i%projects.length]?.color ?? 'lavender'}`}>{'image' in p && p.image ? <img className="portfolio-image" src={p.image} alt={p.title}/> : <div className="art-shape">{projects[i%projects.length]?.symbol ?? '✳'}</div>}<span className="art-number">NA / {String(i+1).padStart(2,'0')}</span><span className="art-caption">{p.type} <span>↗</span></span></div><div className="project-info"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tech-tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>


    <section className="section pricing-section" id="paket"><div className="center-head"><span className="kicker">PAKET & INVESTASI</span><h2>Mulai dari yang pas<br/><em>untuk bisnismu.</em></h2><p>Harga transparan untuk langkah digital yang lebih pasti. Kebutuhan khusus? Kami siapkan penawaran yang sesuai.</p></div><div className="pricing-grid">{livePlans.map(p=><article className={`price-card ${p.featured?'featured':''}`} key={p.name}><div className="plan-name">{p.name}{p.featured&&<span>PALING POPULER</span>}</div><h3>{p.title}</h3><div className="price">{p.price}<small>{p.price==='Custom'?' · konsultasi dulu':' / mulai dari'}</small></div><p className="plan-sub">{p.sub}</p><ul>{p.items.map(item=><li key={item}><i>✓</i>{item}</li>)}</ul><a className={`button ${p.featured?'button-primary':'button-outline'}`} href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo NA, saya tertarik dengan paket ${p.name}.`)}`} target="_blank" rel="noreferrer">Diskusikan Paket <span>↗</span></a></article>)}</div></section>

    <section className="section faq-section" id="faq"><div className="center-head"><span className="kicker">FAQ</span><h2>Yang sering <em>ditanyakan.</em></h2><p>Masih ada yang ingin diketahui? Asisten AI kami siap menjawab pertanyaan Anda.</p></div><div className="faq-list">{liveFaq.map((f,i)=><details key={`${f.question}-${i}`} open={i===0}><summary>{f.question}<span>⌄</span></summary><p>{f.answer}</p></details>)}</div></section>

    <section className="contact-section" id="kontak"><div className="contact-orb orb-one"/><div className="contact-orb orb-two"/><div className="contact-content"><span className="kicker">LANGKAH PERTAMA DIMULAI DI SINI</span><h2>Punya ide bagus?<br/><em>Yuk, wujudkan.</em></h2><p>Ceritakan tantangan dan tujuan bisnis Anda. Konsultasi awal gratis, tanpa komitmen.</p><div className="contact-actions"><a className="button button-primary" href="https://wa.me/6281234567890?text=Halo%20NA%2C%20saya%20ingin%20konsultasi%20gratis." target="_blank" rel="noreferrer">Konsultasi via WhatsApp <span>↗</span></a><button className="button button-glass" onClick={()=>window.dispatchEvent(new Event('na-open-chat'))}>Tanya AI CS <span>✦</span></button></div><div className="availability"><i/> Biasanya membalas dalam beberapa menit</div></div><div className="contact-card"><span className="contact-card-icon">✳</span><small>NA DIGITAL STUDIO</small><strong>Bangun sesuatu<br/>yang berarti.</strong><span className="contact-location">Yogyakarta, Indonesia <i>·</i> Melayani seluruh Indonesia</span></div></section>

    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>Nadhim Alim Digital</b><small>SOFTWARE & BRAND STUDIO</small></span></a><span>Teknologi yang terasa lebih manusiawi.</span><a href="/admin" className="footer-admin">Admin</a><span>© 2025 NA Digital Studio</span></footer><ChatWidget faq={liveFaq}/>
  </main>;
}

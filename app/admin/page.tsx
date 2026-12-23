'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import type { Content } from '@/lib/content';

type Tab = 'overview' | 'tech' | 'portfolio' | 'plans' | 'faq' | 'news';
const blank: Content = { technologies: [], portfolio: [], plans: [], faq: [], news: [] };

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [content, setContent] = useState<Content>(blank);
  const [tab, setTab] = useState<Tab>('overview');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [newTechnology, setNewTechnology] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: 'admin' | 'bot'; text: string }[]>([
    { from: 'bot', text: 'Hai! Coba tanyakan sesuatu untuk menguji jawaban AI dari FAQ.' },
  ]);

  useEffect(() => { if (sessionStorage.getItem('na-admin')) { setPassword(sessionStorage.getItem('na-admin') || ''); setLoggedIn(true); } }, []);
  useEffect(() => { if (loggedIn) void loadContent(); }, [loggedIn]);
  async function loadContent() {
    const response = await fetch('/api/content', { cache: 'no-store' });
    setContent(await response.json());
  }
  async function login(e: FormEvent) {
    e.preventDefault(); setLoading(true);
    const response = await fetch('/api/content', { method: 'POST', headers: { 'x-admin-password': password } });
    setLoading(false);
    if (response.ok) { sessionStorage.setItem('na-admin', password); setLoggedIn(true); setStatus(''); }
    else setStatus('Kata sandi admin tidak cocok.');
  }
  async function save() {
    setLoading(true); setStatus('Menyimpan perubahan...');
    const response = await fetch('/api/content', { method: 'PUT', headers: { 'content-type': 'application/json', 'x-admin-password': password }, body: JSON.stringify(content) });
    setLoading(false); setStatus(response.ok ? 'Perubahan berhasil disimpan dan tampil di website.' : 'Gagal menyimpan. Periksa kata sandi dan coba lagi.');
  }
  async function upload(file: File, index: number) {
    const form = new FormData(); form.append('file', file);
    const response = await fetch('/api/upload', { method: 'POST', headers: { 'x-admin-password': password }, body: form });
    const result = await response.json();
    if (!response.ok) { setStatus(result.error || 'Upload gagal.'); return; }
    updatePortfolio(index, 'image', result.url); setStatus('Gambar berhasil diunggah. Simpan perubahan untuk menerbitkan.');
  }
  function updatePortfolio(i: number, key: string, value: string) {
    setContent(c => ({ ...c, portfolio: c.portfolio.map((p, idx) => idx === i ? { ...p, [key]: key === 'tech' ? value.split(',').map(t => t.trim()).filter(Boolean) : value } : p) }));
  }
  function updatePlan(i: number, key: string, value: string) {
    setContent(c => ({ ...c, plans: c.plans.map((p, idx) => idx === i ? { ...p, [key]: key === 'items' ? value.split('\n').filter(Boolean) : value } : p) }));
  }
  function updateNews(i: number, key: string, value: string) {
    setContent(c => ({ ...c, news: c.news.map((item, idx) => idx === i ? { ...item, [key]: value } : item) }));
  }
  async function uploadNews(file: File, index: number) {
    const form = new FormData(); form.append('file', file);
    const response = await fetch('/api/upload', { method: 'POST', headers: { 'x-admin-password': password }, body: form });
    const result = await response.json();
    if (!response.ok) { setStatus(result.error || 'Upload gagal.'); return; }
    updateNews(index, 'image', result.url); setStatus('Gambar berita berhasil diunggah. Simpan perubahan untuk menerbitkan.');
  }
  function addTechnology(e: FormEvent) {
    e.preventDefault();
    const value = newTechnology.trim();
    if (!value || content.technologies.some(item => item.toLowerCase() === value.toLowerCase())) return;
    setContent(c => ({ ...c, technologies: [...c.technologies, value] }));
    setNewTechnology('');
  }
  function sendChat(e: FormEvent) {
    e.preventDefault();
    const question = chatInput.trim();
    if (!question) return;
    const normalizedQuestion = question.toLowerCase();
    const matchedFaq = content.faq.find(item =>
      item.question.toLowerCase().split(/\s+/).some(word => word.length > 3 && normalizedQuestion.includes(word)),
    );
    setChatMessages(messages => [...messages, { from: 'admin', text: question }, { from: 'bot', text: matchedFaq?.answer || 'Belum ada jawaban FAQ yang cocok. Coba tambahkan kata kunci pertanyaan tersebut ke FAQ.' }]);
    setChatInput('');
  }
  if (!loggedIn) return <main className="admin-login"><form className="login-card" onSubmit={login}><a className="brand" href="/"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>Nadhim Alim Digital</b><small>ADMIN STUDIO</small></span></a><h1>Masuk dashboard</h1><p>Kelola konten website NA Digital Studio.</p><label>Kata sandi admin<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan kata sandi" required autoFocus /></label>{status && <div className="admin-alert error">{status}</div>}<button className="admin-primary" disabled={loading}>{loading ? 'Memeriksa...' : 'Masuk dashboard →'}</button><a className="back-link" href="/">← Kembali ke website</a></form></main>;

  return <main className="admin-shell"><aside className="admin-sidebar"><a className="brand admin-brand" href="/"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>NA Studio</b><small>ADMIN DASHBOARD</small></span></a><div className="side-label">KONTEN WEBSITE</div>{([['overview', '▦', 'Ringkasan'], ['tech', '⌘', 'Teknologi'], ['portfolio', '▧', 'Portofolio'], ['news', '▤', 'Portal berita'], ['plans', '◇', 'Paket harga'], ['faq', '?', 'FAQ & AI CS']] as [Tab,string,string][]).map(([id, icon, label]) => <button key={id} className={`side-item ${tab === id ? 'active' : ''}`} onClick={() => { setTab(id); setStatus(''); }}><span>{icon}</span>{label}</button>)}<div className="sidebar-bottom"><a href="/" target="_blank">↗ Lihat website</a><button onClick={() => { sessionStorage.removeItem('na-admin'); setLoggedIn(false); }}>Keluar</button></div></aside>
    <section className="admin-main"><header className="admin-top"><div><span className="admin-breadcrumb">NA DIGITAL STUDIO <i>/</i> DASHBOARD</span><h1>{({ overview: 'Ringkasan', tech: 'Teknologi yang digunakan', portfolio: 'Portofolio', news: 'Portal berita', plans: 'Paket harga', faq: 'FAQ & AI Customer Service' })[tab]}</h1></div><button className="admin-primary save-button" onClick={save} disabled={loading}>Simpan perubahan <span>↗</span></button></header>
      {status && <div className={`admin-alert ${status.startsWith('Gagal') ? 'error' : 'success'}`}>{status}</div>}
      {tab === 'overview' && <><div className="welcome-banner"><div><span className="kicker">CONTENT MANAGEMENT SYSTEM</span><h2>Semua konten, satu dashboard.</h2><p>Perubahan yang Anda simpan akan langsung digunakan di website dan asisten AI.</p></div><div className="welcome-icon">✳</div></div><div className="admin-stats"><button onClick={() => setTab('tech')}><span>Teknologi</span><b>{content.technologies.length}</b><small>item tampil di website ↗</small></button><button onClick={() => setTab('portfolio')}><span>Portofolio</span><b>{content.portfolio.length}</b><small>proyek dipublikasikan ↗</small></button><button onClick={() => setTab('news')}><span>Berita</span><b>{content.news.filter(item=>item.status==='published').length}</b><small>artikel dipublikasikan ↗</small></button><button onClick={() => setTab('faq')}><span>Knowledge AI</span><b>{content.faq.length}</b><small>jawaban AI tersimpan ↗</small></button></div><div className="admin-note"><span>✦</span><div><b>AI CS menggunakan FAQ sebagai knowledge base</b><p>Tambahkan pertanyaan dan jawaban yang jelas di menu FAQ & AI CS. Asisten website akan mencocokkan pertanyaan pengunjung dengan data yang Anda kelola di sini.</p></div></div></>}
      {tab === 'tech' && <div className="technology-manager"><div className="tech-intro admin-card"><div className="tech-intro-copy"><span className="kicker">TECH STACK WEBSITE</span><h2>Teknologi yang Anda kuasai.</h2><p>Kelola teknologi yang tampil di halaman utama. Susun urutannya sesuai prioritas, lalu simpan untuk menerbitkan.</p></div><div className="tech-count"><b>{content.technologies.length.toString().padStart(2, '0')}</b><span>teknologi<br/>ditampilkan</span></div></div><div className="admin-card tech-list-card"><div className="card-heading"><div><h2>Daftar teknologi</h2><p>Urutan di sini sama dengan urutan tampil di website.</p></div><span className="tech-live"><i/> TAMPIL DI WEBSITE</span></div><div className="technology-grid">{content.technologies.map((technology, i) => <div className="technology-item" key={i}><span className="technology-order">{String(i + 1).padStart(2, '0')}</span><input aria-label={`Nama teknologi ${i + 1}`} value={technology} onChange={e => setContent(c => ({ ...c, technologies: c.technologies.map((item, index) => index === i ? e.target.value : item) }))} /><button className="technology-remove" title={`Hapus ${technology}`} aria-label={`Hapus ${technology}`} onClick={() => setContent(c => ({ ...c, technologies: c.technologies.filter((_, index) => index !== i) }))}>×</button></div>)}</div><form className="technology-add" onSubmit={addTechnology}><label htmlFor="new-technology">Tambah teknologi</label><div><input id="new-technology" value={newTechnology} onChange={e => setNewTechnology(e.target.value)} placeholder="Contoh: TypeScript" /><button type="submit" disabled={!newTechnology.trim()}>＋ Tambahkan</button></div></form></div><div className="admin-note tech-note"><span>↗</span><div><b>Perubahan juga memperbarui tag teknologi portofolio</b><p>Setelah menambah atau mengubah daftar, tekan “Simpan perubahan” di kanan atas. Teknologi yang sudah digunakan pada proyek tetap tersimpan sebagai tag proyek.</p></div></div></div>}
      {tab === 'portfolio' && <div className="admin-list">{content.portfolio.map((p,i)=><article className="admin-card portfolio-editor" key={i}><div className="card-heading"><div><h2>Proyek {String(i+1).padStart(2,'0')}</h2><p>Informasi proyek dan gambar yang tampil di website.</p></div><button className="delete-button" onClick={() => setContent(c => ({ ...c, portfolio: c.portfolio.filter((_,idx)=>idx!==i) }))}>Hapus proyek</button></div><div className="portfolio-edit-grid"><div className="upload-box">{p.image ? <img src={p.image} alt={`Pratinjau ${p.title}`} /> : <div className="upload-empty"><span>▧</span><b>Belum ada gambar</b><small>JPG, PNG, WebP · Maks 5 MB</small></div>}<label className="upload-button">Pilih / unggah gambar<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e: ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if(f) void upload(f,i); }} /></label></div><div className="editor-fields"><label className="admin-field">Nama proyek<input value={p.title} onChange={e=>updatePortfolio(i,'title',e.target.value)} /></label><label className="admin-field">Kategori<select value={p.type} onChange={e=>updatePortfolio(i,'type',e.target.value)}>{['Website','Aplikasi','Desain Grafis','Lainnya'].map(x=><option key={x}>{x}</option>)}</select></label><label className="admin-field">Deskripsi<textarea value={p.desc} onChange={e=>updatePortfolio(i,'desc',e.target.value)} rows={3}/></label><label className="admin-field">Teknologi / tag <small>Pisahkan dengan koma</small><input value={p.tech.join(', ')} onChange={e=>updatePortfolio(i,'tech',e.target.value)} /></label></div></div></article>)}<button className="add-row-button" onClick={()=>setContent(c=>({...c,portfolio:[...c.portfolio,{type:'Website',title:'Proyek baru',desc:'Deskripsi proyek...',tech:[],image:''}]}))}>＋ Tambah proyek</button></div>}
      {tab === 'news' && <div className="admin-list news-admin-list">{content.news.map((item,i)=><article className="admin-card news-editor" key={`${item.title}-${i}`}><div className="card-heading"><div><h2>Artikel {String(i+1).padStart(2,'0')}</h2><p>Isi artikel yang tampil pada Portal Berita.</p></div><div className="news-card-actions"><span className={`news-status ${item.status}`}>{item.status === 'published' ? 'TAYANG' : 'DRAF'}</span><button className="delete-button" onClick={()=>setContent(c=>({...c,news:c.news.filter((_,index)=>index!==i)}))}>Hapus</button></div></div><div className="news-editor-grid"><div className="upload-box news-upload">{item.image ? <img src={item.image} alt={`Sampul ${item.title}`} /> : <div className="upload-empty"><span>▤</span><b>Gambar sampul berita</b><small>JPG, PNG, WebP · Maks 5 MB</small></div>}<label className="upload-button">Unggah sampul<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={e=>{const f=e.target.files?.[0];if(f)void uploadNews(f,i);}} /></label></div><div className="news-fields"><label className="admin-field">Judul berita<input value={item.title} onChange={e=>updateNews(i,'title',e.target.value)} placeholder="Tulis judul artikel" /></label><div className="form-grid"><label className="admin-field">Kategori<input value={item.category} onChange={e=>updateNews(i,'category',e.target.value)} placeholder="Teknologi" /></label><label className="admin-field">Tanggal<input type="date" value={item.date} onChange={e=>updateNews(i,'date',e.target.value)} /></label></div><label className="admin-field">Ringkasan<textarea rows={4} value={item.summary} onChange={e=>updateNews(i,'summary',e.target.value)} placeholder="Ringkasan singkat untuk pembaca..." /></label><label className="featured-toggle"><input type="checkbox" checked={item.status==='published'} onChange={e=>updateNews(i,'status',e.target.checked?'published':'draft')} /> Terbitkan ke portal berita</label></div></div></article>)}<button className="add-row-button" onClick={()=>setContent(c=>({...c,news:[...c.news,{title:'Berita baru',category:'Teknologi',date:new Date().toISOString().slice(0,10),summary:'Tulis ringkasan berita...',image:'',status:'draft'}]}))}>＋ Tulis berita baru</button>{content.news.length===0&&<div className="news-empty admin-card"><span>▤</span><h2>Belum ada berita</h2><p>Mulai isi portal dengan artikel, insight, dan kabar terbaru NA Digital.</p></div>}</div>}
      {tab === 'plans' && <div className="admin-list">{content.plans.map((p,i)=><article className="admin-card" key={`${p.name}-${i}`}><div className="card-heading"><div><h2>Paket {String(i+1).padStart(2,'0')}</h2><p>Harga dan detail yang akan dilihat calon klien.</p></div><button className="delete-button" onClick={()=>setContent(c=>({...c,plans:c.plans.filter((_,idx)=>idx!==i)}))}>Hapus paket</button></div><div className="form-grid"><label className="admin-field">Nama kategori<input value={p.name} onChange={e=>updatePlan(i,'name',e.target.value)} /></label><label className="admin-field">Nama paket<input value={p.title} onChange={e=>updatePlan(i,'title',e.target.value)} /></label><label className="admin-field">Harga<input value={p.price} onChange={e=>updatePlan(i,'price',e.target.value)} /></label><label className="admin-field">Estimasi pengerjaan<input value={p.sub} onChange={e=>updatePlan(i,'sub',e.target.value)} /></label><label className="admin-field full-field">Fasilitas <small>Satu fasilitas per baris</small><textarea rows={5} value={p.items.join('\n')} onChange={e=>updatePlan(i,'items',e.target.value)} /></label><label className="featured-toggle"><input type="checkbox" checked={!!p.featured} onChange={e=>setContent(c=>({...c,plans:c.plans.map((plan,idx)=>({...plan,featured:idx===i?e.target.checked:false}))}))}/> Tandai sebagai paket populer</label></div></article>)}<button className="add-row-button" onClick={()=>setContent(c=>({...c,plans:[...c.plans,{name:'Paket baru',title:'Layanan baru',price:'Custom',sub:'Hubungi kami untuk estimasi',items:[]}]}))}>＋ Tambah paket</button></div>}
      {tab === 'faq' && <><div className="admin-note"><span>✦</span><div><b>Kelola jawaban untuk FAQ dan AI CS</b><p>Data pertanyaan dan jawaban di bawah akan tampil pada bagian FAQ serta menjadi sumber jawaban chatbot AI di website.</p></div></div><div className="faq-admin-layout"><div className="admin-list">{content.faq.map((item,i)=><article className="admin-card" key={`${item.question}-${i}`}><div className="card-heading"><div><h2>Knowledge {String(i+1).padStart(2,'0')}</h2><p>Pasangan pertanyaan dan jawaban untuk pengunjung.</p></div><button className="delete-button" onClick={()=>setContent(c=>({...c,faq:c.faq.filter((_,idx)=>idx!==i)}))}>Hapus</button></div><label className="admin-field">Pertanyaan<input value={item.question} onChange={e=>setContent(c=>({...c,faq:c.faq.map((f,idx)=>idx===i?{...f,question:e.target.value}:f)}))} /></label><label className="admin-field answer-field">Jawaban AI<textarea rows={3} value={item.answer} onChange={e=>setContent(c=>({...c,faq:c.faq.map((f,idx)=>idx===i?{...f,answer:e.target.value}:f)}))} /></label></article>)}<button className="add-row-button" onClick={()=>setContent(c=>({...c,faq:[...c.faq,{question:'Pertanyaan baru',answer:'Tulis jawaban untuk pengunjung...'}]}))}>＋ Tambah knowledge AI</button></div><aside className="admin-card admin-chat-preview"><div className="card-heading"><div><h2>Pratinjau chat AI</h2><p>Uji jawaban dari FAQ yang sedang diedit.</p></div></div><div className="admin-chat-messages" aria-live="polite">{chatMessages.map((message,index)=><p key={index} className={`admin-chat-message ${message.from}`}>{message.text}</p>)}</div><form className="admin-chat-form" onSubmit={sendChat}><input aria-label="Tulis pertanyaan untuk AI" value={chatInput} onChange={event=>setChatInput(event.target.value)} placeholder="Tulis pertanyaan..." /><button type="submit" disabled={!chatInput.trim()}>Kirim</button></form><small>Pratinjau memakai perubahan FAQ yang belum disimpan.</small></aside></div></>}
    </section></main>;
}

import type { Metadata } from 'next';
import { getContent } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Portal Berita — NA Digital Studio',
  description: 'Insight, ide, dan kabar terbaru seputar teknologi digital dari NA Digital Studio.',
};

export default async function NewsPage() {
  const articles = (await getContent()).news.filter(item => item.status === 'published');
  return <main className="news-page">
    <nav className="navbar news-navbar"><a className="brand" href="/"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>Nadhim Alim Digital</b><small>SOFTWARE & BRAND STUDIO</small></span></a><a className="news-back" href="/">← Kembali ke beranda</a></nav>
    <header className="news-hero"><span className="kicker">NA DIGITAL JOURNAL</span><h1>Berita & <em>insight.</em></h1><p>Catatan, ide, dan kabar terbaru dari dunia digital dan NA Digital Studio.</p><div className="news-hero-meta"><span><i/> Artikel pilihan dari tim NA</span><span>{articles.length} artikel diterbitkan</span></div></header>
    <section className="news-page-content"><div className="news-page-heading"><div><span className="kicker">BACAAN TERBARU</span><h2>Jelajahi artikel</h2></div><a href="/#kontak">Ada topik yang ingin dibahas? <span>↗</span></a></div>{articles.length ? <div className="news-grid news-page-grid">{articles.map((article,index)=><article className="news-card" key={`${article.title}-${index}`}><div className={`news-cover news-cover-${index%3}`}>{article.image?<img src={article.image} alt={article.title}/>:<div className="news-cover-placeholder"><span>NA / JOURNAL</span><b>{article.category || 'INSIGHT'}</b><i>✳</i></div>}<span className="news-category">{article.category || 'Insight'}</span></div><div className="news-content"><time dateTime={article.date}>{article.date ? new Date(`${article.date}T12:00:00`).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'Terbaru'}</time><h3>{article.title}</h3><p>{article.summary}</p></div></article>)}</div> : <div className="news-coming news-page-empty"><span>NA / JOURNAL</span><b>Artikel terbaru segera hadir.</b><p>Tim NA sedang menyiapkan insight dan kabar terbaru untuk Anda.</p><a className="button button-outline" href="/">Kembali ke beranda</a></div>}</section>
    <footer className="footer news-page-footer"><a className="brand footer-brand" href="/"><span className="brand-mark"><img src="/na-logo.svg" alt="" /></span><span><b>Nadhim Alim Digital</b><small>SOFTWARE & BRAND STUDIO</small></span></a><span>Teknologi yang terasa lebih manusiawi.</span><span>© 2026 NA Digital Studio</span></footer>
  </main>;
}

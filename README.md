# NA Digital Studio

## Menjalankan website

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` untuk website dan `http://localhost:3000/admin` untuk dashboard.

Kata sandi admin bawaan untuk penggunaan lokal: `naadmin123`. Sebelum deploy, buat `.env.local` berdasarkan `.env.example` dan ganti `ADMIN_PASSWORD` dengan kata sandi yang kuat.

Dashboard mengelola daftar teknologi, portofolio, portal berita beserta upload gambar (maks. 5 MB), paket harga, FAQ, dan knowledge base yang digunakan AI CS. Berita berstatus tayang akan tampil di halaman utama. Konten tersimpan di `data/content.json`; gambar tersimpan di `public/uploads`.

Penyimpanan file cocok untuk development atau server yang menyediakan disk persisten. Untuk deployment serverless, pindahkan penyimpanan konten dan upload ke database serta object storage persisten.

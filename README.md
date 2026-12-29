# YokaLoop — Web Penyedia Jasa Map Roblox & Pembuatan Website

Website katalog jasa modern bergaya **Dark Tech-Gaming Studio** yang dibangun dengan **Next.js (App Router) + TypeScript + Tailwind CSS**. Dirancang khusus untuk konversi tinggi ke **WhatsApp** dan 100% gratis di-deploy di **Vercel Hobby**.

## Fitur Utama
- **Katalog Harga Transparan (IDR)** — Terbagi rapi dalam 3 tab: **Map Roblox**, **Pembuatan Website**, dan **Bundling Hemat**.
- **Tombol WhatsApp Pintar (Pre-filled Message)** — Klik paket langsung membuka modal ringkas (opsional tambah catatan & add-on + pratinjau pesan) atau langsung chat WA tanpa isi form dengan format paket & harga otomatis terisi.
- **Simulasi Harga Custom** — Pengunjung bisa pilih kombinasi layanan, skala, dan add-on lalu kirim estimasi langsung ke WhatsApp.
- **Showcase Portofolio Interaktif**, **Bento Grid Keunggulan**, **Alur Pengerjaan**, **Testimoni**, **FAQ**, dan **Floating WhatsApp Button**.

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Cara Mengganti Nomor WhatsApp & Daftar Harga
1. **Nomor WhatsApp**: Saat ini sudah terpasang `6285772281007` (`0857-7228-1007`). Jika suatu saat ingin ganti, ubah `NEXT_PUBLIC_WHATSAPP_NUMBER` di file `.env.local` dan `src/config/site.ts`.
2. **Harga, Paket, Portofolio & FAQ**: Edit file `src/data/services.ts`.

## Cara Deploy Gratis ke Vercel
1. Push repository ini ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repository `YokaLoop`.
3. Tambahkan Environment Variable di Vercel:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `628xxxxxxxxxx`
   - `NEXT_PUBLIC_BRAND_NAME` = `YokaLoop`
4. Klik **Deploy** — website langsung online gratis!

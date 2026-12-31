<div align="center">
  <img src="public/assets/aistudio/mamaubi_mascot_mark.png" alt="Logo Mamaubi" width="120" />

  <h1><span style="color:#F7B01D;">mama</span><span style="color:#7E1A82;">ubi</span> — Spesialis Churros & Olahan Ubi</h1>

  <p><strong>Asli Ubinya, Asli Sehatnya. Manisnya Asli, Sehatnya Alami.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-7.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <a href="https://shopee.co.id/CHURROS-UBI-FROZEN-MAMAUBI-GLUTEN-FREE-i.48391586.45866235621?is_from_login=true">
      <img src="https://img.shields.io/badge/Shopee-Pesan_Churros_Frozen-EE4D2D?style=flat-square&logo=shopee&logoColor=white" alt="Shopee Mamaubi" />
    </a>
  </p>

  <p>
    <a href="#fitur-utama">Fitur</a> •
    <a href="#menu-andalan">Menu</a> •
    <a href="#instalasi--menjalankan-lokal">Instalasi</a> •
    <a href="#struktur-proyek">Struktur</a> •
    <a href="#informasi-toko">Info Toko</a>
  </p>
</div>

<p align="center">
  <img src="src/assets/images/mamaubi_hero_churros_mix_1798678285731.jpg" alt="Preview Churros Ubi Cilembu dan Churros Ubi Ungu Mamaubi" width="100%" />
</p>

---

## Tentang Proyek

**Mamaubi** adalah website profil dan pemesanan sederhana untuk usaha kuliner olahan ubi asli — **Ubi Cilembu** dan **Ubi Ungu** — yang diracik menjadi camilan hangat seperti **Churros Ubi**, **Bola Ubi Kopong**, hingga ubi panggang madu alami.

Website ini dirancang **sederhana, segar, responsif (mobile-friendly)**, dan mencerminkan warna khas brand **mamaubi**: ungu (`#7E1A82`), kuning keemasan (`#F7B01D`), serta putih bersih (`#FFFFFF`).
---
Created by : Nanda Utawa Fhazrel
---
## Fitur Utama

- **Hero & Keunggulan Brand** — Menampilkan tagline utama Mamaubi, visual produk unggulan, dan 4 poin kualitas bahan (100% Ubi, Alami, Renyah, Fresh).
- **Katalog Menu & Filter Kategori** — Filter cepat antara *Semua Menu*, *Churros Ubi*, *Bola Ubi*, dan *Ubi Asli*.
- **Detail Menu Interaktif** — Modal produk lengkap dengan indikator rasa (*Manis Alami*, *Lembut*, *Renyah*) serta pilihan varian atau saus cocolan.
- **Pilih Sesuai Selera** — Rekomendasi menu interaktif berdasarkan mood camilan (*Pengen yang Renyah*, *Tim Ubi Ungu*, *Camilan Santai*, *Asli & Alami*).
- **Keranjang Belanja (`localStorage`)** — Tambah/kurangi jumlah item, pilihan *Ambil di Toko* atau *Pesan Antar (COD)*, hitung subtotal & ongkir otomatis (gratis ongkir lokal min. Rp 50.000), dan bukti konfirmasi pesanan.
- **Reservasi Batch Hangat** — Formulir sederhana untuk mengamankan porsi sesuai jadwal pengambilan tanpa DP.
- **Tentang Mamaubi & Tautan Shopee** — Cerita brand dengan nuansa dapur tradisional kampung yang asri, alamat lengkap, jam buka, WhatsApp, serta tombol langsung ke Shopee.

---

## Menu Andalan

| Menu | Kategori | Porsi | Harga | Catatan |
| --- | --- | --- | ---: | --- |
| **Churros Ubi Cilembu** | Churros Ubi | 8 pcs | Rp 18.000 | Andalan · Renyah di luar, lembut di dalam |
| **Churros Ubi Ungu** | Churros Ubi | 8 pcs | Rp 19.000 | Favorit · Warna alami ubi ungu |
| **Bola Ubi Kopong** | Bola Ubi | 10 pcs | Rp 15.000 | Best Seller · Mix kuning & ungu |
| **Ubi Cilembu Madu** | Ubi Asli | 500 g | Rp 20.000 | Panggang hangat bermadu alami |
| **Ubi Ungu Panggang** | Ubi Asli | 500 g | Rp 18.000 | Pulen alami & kaya antioksidan |
| **Paket Mix Mamaubi** | Paket Sharing | 1 box | Rp 38.000 | Churros + Bola Ubi + 2 saus |

---

## Palet Warna Brand

| Peran | Warna | Hex |
| --- | --- | --- |
| Utama (Ubi) | Ungu Mamaubi | `#7E1A82` |
| Aksen (Madu) | Kuning Keemasan | `#F7B01D` |
| Latar Utama | Putih Bersih | `#FFFFFF` |
| Permukaan Lembut | Lavender Muda | `#F8F5FA` |

---

## Teknologi yang Digunakan

- **React 19** — Antarmuka berbasis komponen fungsional
- **TypeScript** — Penulisan kode yang aman dan terstruktur
- **Vite 6** — Bundler dan dev server cepat
- **Tailwind CSS v4** — Styling responsif berbasis utility dan CSS theme tokens
- **Lucide React** — Ikon antarmuka ringan dan konsisten
- **Google Fonts** — *Bricolage Grotesque* (judul), *DM Sans* (isi), dan *IBM Plex Mono* (kode pesanan)

---

## Instalasi & Menjalankan Lokal

Pastikan **Node.js** (atau **Bun**) sudah terpasang di perangkat Anda.

```bash
# 1. Clone repository ini
git clone https://github.com/nandautawa/Mamaubi-Apps.git
cd Mamaubi-Apps

# 2. Install dependensi
npm install
# atau menggunakan Bun:
# bun install

# 3. Jalankan server pengembangan (http://localhost:3000)
npm run dev
```

### Perintah Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan lokal di port `3000` |
| `npm run build` | Membuild aplikasi untuk produksi ke folder `dist/` |
| `npm run preview` | Melihat hasil build produksi secara lokal |
| `npm run lint` | Memeriksa tipe TypeScript (`tsc --noEmit`) |

---

## Struktur Proyek

```text
Mamaubi-Apps/
├── public/
│   ├── assets/aistudio/          # Logo maskot Mamaubi & aset gambar publik
│   ├── favicon.ico
│   └── mark.svg
├── src/
│   ├── assets/images/            # Foto produk & suasana dapur Mamaubi
│   ├── components/
│   │   ├── Header.tsx            # Navigasi atas & tombol keranjang
│   │   ├── ProductModal.tsx      # Detail menu, indikator rasa & varian saus
│   │   ├── MoodPicker.tsx        # Fitur interaktif "Pilih Sesuai Selera"
│   │   ├── BatchReservation.tsx  # Info lokasi, jam buka, WA, Shopee & form pesan
│   │   └── CartDrawer.tsx        # Panel keranjang belanja & checkout lokal
│   ├── data/
│   │   └── menu.ts               # Data menu, harga, varian, mood & slot pickup
│   ├── App.tsx                   # Halaman utama aplikasi
│   ├── index.css                 # Konfigurasi Tailwind v4 & variabel warna
│   └── main.tsx                  # Entry point React
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Kustomisasi Cepat

Ingin mengubah informasi toko atau katalog tanpa membongkar banyak file?

1. **Ubah menu, harga, deskripsi, varian saus, atau jadwal pickup:** edit `src/data/menu.ts`.
2. **Ubah alamat, jam buka, nomor WhatsApp, atau tautan Shopee:** edit `src/components/BatchReservation.tsx`.
3. **Ubah warna tema atau font:** edit variabel di `src/index.css`.
4. **Ganti foto produk:** simpan file baru di `src/assets/images/` lalu perbarui path import di `src/data/menu.ts`.

> **Catatan:** Data keranjang belanja disimpan secara lokal di browser (`localStorage`), sedangkan formulir pemesanan dan reservasi batch saat ini berjalan di sisi klien (demo/simulasi konfirmasi tanpa backend database).

---

## Informasi Toko

- **Nama Brand:** Mamaubi
- **Shopee:** [Churros Ubi Frozen Mamaubi (Gluten Free)](https://shopee.co.id/CHURROS-UBI-FROZEN-MAMAUBI-GLUTEN-FREE-i.48391586.45866235621?is_from_login=true)
---
## Pengembangan Selanjutnya (Ide Roadmap)

- [ ] Integrasi langsung tombol checkout ke pesan WhatsApp otomatis
- [ ] Dukungan pembayaran QRIS / payment gateway
- [ ] Panel admin sederhana untuk update stok & status pesanan harian
- [ ] Halaman testimoni pelanggan & galeri promo

---

<div align="center">
  Dibuat untuk <strong>Mamaubi</strong> — <em>Asli Ubinya, Asli Sehatnya.</em>
</div>

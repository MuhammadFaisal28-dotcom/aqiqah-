# Undangan Digital Tasyakuran Aqiqah — Asyifa Nur Qanita

Website undangan digital **Tasyakuran Aqiqah** yang elegan, interaktif, responsif untuk smartphone hingga desktop, dan mempertahankan identitas visual desain undangan asli (nuansa ungu-magenta damask klasik, bingkai foto bayi emas, kilau lembut, serta awan putih dan pink di bagian bawah).

---

## 1. Struktur Proyek

```text
aqiqah/
├── config/
│   └── invitation.config.js   # SATU FILE untuk mengubah semua data undangan
├── public/
│   ├── audio/
│   │   └── alla-alayka-rahman.mp3
│   └── images/
│       ├── bayi-asyifa.jpg
│       ├── bingkai-emas.png
│       ├── damask-pattern.svg
│       └── og-cover.jpg
├── src/
│   ├── app/
│   │   ├── api/wishes/route.js # API Buku Ucapan & Doa (persisten di server)
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/             # Komponen UI undangan
│   └── lib/                    # Logika countdown WITA, Google Maps, ICS, WhatsApp, Supabase
├── supabase/
│   └── schema.sql              # Skema database tabel ucapan Supabase
├── .env.example                # Contoh kredensial Supabase (khusus server-side)
└── package.json
```

---

## 2. Mengubah Informasi Undangan (Satu File Konfigurasi)

Buka file `config/invitation.config.js`. Anda dapat memperbarui:

- **Nama anak & judul**: `title`, `eventType`, `childName`
- **Nama orang tua**: isi `parents.fatherName` dan `parents.motherName` (jika masih kosong, undangan tetap rapi menampilkan nama keluarga)
- **Tanggal & jam WITA**: bagian `event` (`dayName`, `dateNumber`, `monthYear`, `fullDateText`, `timeDisplay`, `startIso`, `endIso`)
- **Alamat & Google Maps**:
  - `location.address`: `"Dusun Lonrong, Desa Pattimpa"`
  - `location.googleMapsUrl`: masukkan link Google Maps asli (misal `https://maps.app.goo.gl/...`)
  - `location.embedUrl`: opsional, masukkan URL `src` dari menu *Sematkan Peta* Google Maps
  - `location.coordinates`: opsional, isi `{ lat: -4.xxxxxx, lng: 120.xxxxxx }` dengan titik koordinat sebenarnya
  - *Catatan*: selama belum diisi, website akan otomatis menampilkan pesan bahwa lokasi peta sedang diperbarui.
- **Foto bayi & musik latar**:
  - Simpan file foto baru ke `public/images/` lalu ubah `media.babyPhoto`
  - Simpan file audio resmi baru ke `public/audio/` lalu ubah `music.src`, `music.title`, dan `music.artist`
- **URL website publik**: isi `websiteUrl` setelah dipublikasikan agar selalu disertakan di tombol Bagikan WhatsApp

---

## 3. Personalisasi Nama Tamu Undangan

Tambahkan parameter `?to=` pada akhir tautan undangan saat mengirim ke tamu, misalnya:

- `https://domain-anda.vercel.app/?to=Bapak%20Ahmad` → di sampul tertulis **Kepada Yth. Bapak Ahmad**
- `https://domain-anda.vercel.app/?to=Ibu%20Siti%20Rahmawati` → di sampul tertulis **Kepada Yth. Ibu Siti Rahmawati**
- Tanpa parameter `?to=` → otomatis tertulis **Kepada Yth. Bapak/Ibu**

---

## 4. Menjalankan Website Secara Lokal

Pastikan **Node.js** (disarankan versi 20 atau lebih baru) sudah terpasang.

1. Buka terminal di folder proyek `aqiqah`.
2. Pasang dependensi:
   ```bash
   npm install
   ```
   *(Di Windows PowerShell yang membatasi script `.ps1`, gunakan `npm.cmd install`.)*
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   *(Atau `npm.cmd run dev` di Windows PowerShell.)*
4. Buka browser dan kunjungi `http://localhost:3000`.

Secara lokal, apabila Supabase belum dihubungkan, ucapan dari **Buku Ucapan & Doa** tetap tersimpan persisten di sisi server pada file `data/wishes.json`.

---

## 5. Menghubungkan Database Supabase (Buku Ucapan & Doa)

Agar ucapan dan doa tersimpan permanen di cloud database saat website dipublikasikan online:

1. Buat proyek gratis di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor** di dashboard Supabase, salin isi file `supabase/schema.sql`, lalu klik **Run**.
3. Buka **Project Settings → API** dan salin:
   - **Project URL** (`SUPABASE_URL`)
   - **service_role key** (`SUPABASE_SERVICE_ROLE_KEY`) atau **anon public key** (`SUPABASE_ANON_KEY`)
4. Untuk penggunaan lokal, salin `.env.example` menjadi `.env.local` dan isi nilainya:
   ```env
   SUPABASE_URL=https://kode-proyek-anda.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=kunci-rahasia-service-role-anda
   ```
5. **Keamanan**: Kredensial ini hanya dibaca oleh API server (`src/app/api/wishes/route.js` & `src/lib/wishesStore.js`) dan **tidak pernah** dikirim ke kode browser/frontend.

---

## 6. Mempublikasikan Website Secara Online (Gratis via Vercel)

1. Unggah folder proyek ini ke repository GitHub (pastikan `.env.local` tidak ikut terunggah karena sudah ada di `.gitignore`).
2. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub Anda, klik **Add New → Project**, lalu pilih repository proyek ini.
3. Pada bagian **Environment Variables**, tambahkan:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Klik **Deploy**. Setelah selesai dalam ~1–2 menit, Anda akan memperoleh link publik (misalnya `https://aqiqah-asyifa.vercel.app`) yang siap dibagikan langsung melalui WhatsApp!
5. *(Opsional)* Isi `websiteUrl` di `config/invitation.config.js` dengan domain Vercel Anda lalu commit ulang agar tautan permanen selalu digunakan.

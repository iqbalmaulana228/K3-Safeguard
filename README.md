# K3 Safeguard

Prototype sistem pemantauan keselamatan kerja dengan frontend React dan backend Express/Prisma.

## Application areas

Frontend routes:

| Route | Purpose |
|---|---|
| `/employee` | Employee dashboard |
| `/researcher` | Research and analytics dashboard |
| `/hse` | HSE officer panel |
| `/report` | Hazard report form |

Backend menyediakan endpoint untuk data pengguna, laporan bahaya, perubahan status laporan, dan ringkasan analitik. Skema Prisma saat ini menggunakan SQLite.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Vite menampilkan alamat development server di terminal.

## Run the backend

```bash
cd backend
npm install
```

Buat file `.env` pada folder backend dan isi:

```env
DATABASE_URL="file:./dev.db"
```

Kemudian jalankan:

```bash
npx prisma generate
npx prisma db push
node index.js
```

Backend menggunakan port 3000 secara default. Jalankan frontend dan backend secara bersamaan pada terminal terpisah.

## Prototype boundary

Endpoint seed membuat data contoh. Dashboard analytics juga masih mengembalikan nilai contoh untuk `complianceScore`. Backend belum menunjukkan lapisan autentikasi dan otorisasi pengguna, sehingga jangan memakainya untuk data K3 operasional atau data pribadi sebelum kontrol akses dan keamanan ditambahkan.

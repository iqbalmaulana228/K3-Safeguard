// Mengimpor library express untuk membuat server API
const express = require('express');
// Mengimpor cors agar frontend (React) bisa mengambil data dari backend tanpa diblokir oleh browser
const cors = require('cors');
// Mengimpor PrismaClient, yaitu alat (ORM) untuk berbicara dengan database (SQLite)
const { PrismaClient } = require('@prisma/client');

// Menginisialisasi prisma agar siap digunakan
const prisma = new PrismaClient();
// Membuat aplikasi server bernama 'app'
const app = express();

// Memasang middleware CORS (mengizinkan akses dari alamat luar/lokal yang berbeda)
app.use(cors());
// Memasang middleware agar server bisa membaca data yang dikirim dalam format JSON
app.use(express.json());

// ==========================================
// SEED ENDPOINT (Jalur untuk membuat data bohongan/awal)
// ==========================================
// app.post berarti jalur ini hanya merespon permintaan tipe POST (mengirim data)
app.post('/api/seed', async (req, res) => {
  try {
    // prisma.user.create: Memerintahkan database untuk memasukkan 1 baris ke tabel User
    const user = await prisma.user.create({
      data: {
        nama: 'Alex Employee',
        departemen: 'Operations',
        jabatan: 'Field Worker',
        totalPoints: 1240,
      }
    });
    const researcher = await prisma.user.create({
      data: {
        nama: 'Dr. Researcher',
        departemen: 'HSE',
        jabatan: 'Manager',
      }
    });
    // res.json: Membalas (respon) ke frontend dengan data berformat JSON
    res.json({ message: 'Seeded successfully', users: [user, researcher] });
  } catch (error) {
    // Jika ada error (misal database mati), kirim balasan status 500 (Server Error)
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// REPORTS ENDPOINTS (Jalur terkait Laporan Bahaya)
// ==========================================
// app.get berarti jalur untuk meminta/mengambil data dari server
app.get('/api/reports', async (req, res) => {
  try {
    // prisma.report.findMany: Mengambil semua isi tabel Report dari database
    const reports = await prisma.report.findMany({
      include: { user: true }, // Sertakan juga data user (pelapor)-nya (Join tabel)
      orderBy: { createdAt: 'desc' } // Urutkan dari yang paling baru (descending)
    });
    res.json(reports); // Kembalikan array laporan ke browser
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reports', async (req, res) => {
  // req.body: Menangkap data yang diketik oleh Karyawan di form React (Kategori, Deskripsi, dll)
  const { userId, kategoriBahaya, deskripsiTemuan, koordinatGPS } = req.body;
  try {
    // Memasukkan laporan baru ke database
    const report = await prisma.report.create({
      data: {
        userId,
        kategoriBahaya,
        deskripsiTemuan,
        koordinatGPS,
      }
    });
    
    // Gamification: Otomatis tambahkan 100 poin (increment) ke user yang baru saja melapor!
    await prisma.user.update({
      where: { id: userId }, // Cari user berdasarkan ID
      data: { totalPoints: { increment: 100 } } // Tambahkan 100 poin
    });

    res.json(report); // Kirim balasan laporan berhasil dibuat
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// app.put: Jalur khusus untuk mengupdate/merubah data yang sudah ada
app.put('/api/reports/:id/status', async (req, res) => {
  // Menangkap ID dari URL (misal: /api/reports/5/status -> id nya adalah 5)
  const { id } = req.params;
  // Menangkap status baru (misal: "Resolved") dari request frontend
  const { status } = req.body;
  try {
    const report = await prisma.report.update({
      where: { id: parseInt(id) }, // Cari laporan dengan ID tersebut (diubah ke angka)
      data: { status } // Ubah kolom statusnya
    });
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// ANALYTICS & COMPLIANCE ENDPOINTS (Jalur untuk Dasbor Peneliti)
// ==========================================
app.get('/api/analytics', async (req, res) => {
  try {
    // Menghitung total semua baris di tabel Report
    const totalReports = await prisma.report.count();
    // Menghitung laporan yang statusnya sudah 'Resolved'
    const resolvedReports = await prisma.report.count({
      where: { status: 'Resolved' }
    });
    // Mengambil top 5 pengguna dengan poin terbanyak (Leaderboard)
    const users = await prisma.user.findMany({
      orderBy: { totalPoints: 'desc' }, // Diurutkan dari poin terbesar ke terkecil
      take: 5 // Hanya ambil 5 orang
    });
    
    // Mengirim kumpulan data agregasi ke React
    res.json({
      totalReports,
      resolvedReports,
      complianceScore: 94.2, // Ini masih data contoh (mock)
      leaderboard: users
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Menyalakan server agar terus mendengarkan permintaan di port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

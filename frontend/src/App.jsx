// Mengimpor komponen dari React Router untuk mengatur navigasi halaman (Routing)
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Mengimpor halaman-halaman (komponen besar) yang telah kita buat di folder 'pages'
import EmployeeDashboard from './pages/EmployeeDashboard';
import ResearcherDashboard from './pages/ResearcherDashboard';
import HSEPanel from './pages/HSEPanel';
import HazardReportForm from './pages/HazardReportForm';

// Ini adalah Komponen Utama (Akar) dari aplikasi React kita
function App() {
  return (
    // BrowserRouter: Membungkus aplikasi kita agar bisa mendeteksi perubahan URL browser
    <BrowserRouter>
      {/* Routes: Tempat kita mendaftarkan semua kemungkinan jalur (path) URL */}
      <Routes>
        {/* Route path="/": Saat user membuka web tanpa path tambahan (localhost:5173/) */}
        {/* Navigate to="/employee": Otomatis lempar (redirect) ke halaman dashboard Karyawan */}
        <Route path="/" element={<Navigate to="/employee" replace />} />
        
        {/* Jika URL diakhiri /employee, tampilkan antarmuka EmployeeDashboard */}
        <Route path="/employee" element={<EmployeeDashboard />} />
        
        {/* Jika URL diakhiri /researcher, tampilkan antarmuka ResearcherDashboard */}
        <Route path="/researcher" element={<ResearcherDashboard />} />
        
        {/* Jika URL diakhiri /hse, tampilkan antarmuka panel HSE Officer */}
        <Route path="/hse" element={<HSEPanel />} />
        
        {/* Jika URL diakhiri /report, tampilkan antarmuka formulir pelaporan bahaya */}
        <Route path="/report" element={<HazardReportForm />} />
      </Routes>
    </BrowserRouter>
  );
}

// Mengekspor komponen App agar bisa dirender/dimuat oleh React (di file main.jsx)
export default App;

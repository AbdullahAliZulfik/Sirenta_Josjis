import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

// Layout Peserta
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

// Layout Admin
import AdminLayout from './components/layout/AdminLayout';

// Halaman Peserta
import DashboardPage from './pages/DashboardPage';
import Phase1Page from './pages/Phase1Page';
import Phase2Page from './pages/Phase2Page';
import Phase3Page from './pages/Phase3Page';
import Phase4Page from './pages/Phase4Page';

// Halaman Admin (Sesuaikan path-nya dengan lokasi file Anda)
// Jika file berada di src/pages/AdminDashboardpage.tsx:
import AdminDashboardPage from './pages/admin/AdminDashboardPage'; 
// Jika file dipindah ke src/pages/admin/AdminDashboardpage.tsx:
// import AdminDashboardPage from './pages/admin/AdminDashboardpage';
import PhaseManagementPage from './pages/admin/PhaseManagementPage';
import ScheduleBatchPage from './pages/admin/ScheduleBatchPage';
import ManageJudgesPage from './pages/admin/ManageJudgesPage';
import QuestionBankPage from './pages/admin/QuestionBankPage';

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleLogout = () => {
    if (confirm('Yakin ingin logout?')) {
      alert('Anda telah logout.');
    }
  };

  return (
    <Router>
      {/*MODE ADMIN */}          
      {isAdminMode ? (
        <AdminLayout onSwitchToUser={() => setIsAdminMode(false)}>
          <Routes>
            {/* Rute Utama Admin */}
            <Route path="/admin" element={<AdminDashboardPage />} />
            
            {/* Rute Menu Admin Lainnya */}
            <Route path="/admin/phase-management" element={<PhaseManagementPage />} />
            <Route path="/admin/schedule" element={<ScheduleBatchPage />} />
            <Route path="/admin/manage-judges" element={<ManageJudgesPage />} />
            <Route path="/admin/question-bank" element={<QuestionBankPage />} />
            
            {/* Redirect jika rute admin tidak ditemukan */}
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </AdminLayout>
      ) : (
        
        // MODE PESERTA
        <div className="min-h-screen bg-sireta-dark flex">
          <Sidebar />
          
          <div className="flex-1 ml-64">
            <Topbar 
              onSwitchToAdmin={() => setIsAdminMode(true)} 
              onLogout={handleLogout} 
            />
            
            <main className="mt-16 bg-sireta-dark min-h-[calc(100vh-4rem)]">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/phase-1" element={<Phase1Page />} />
                <Route path="/phase-2" element={<Phase2Page />} />
                <Route path="/phase-3" element={<Phase3Page />} />
                <Route path="/phase-4" element={<Phase4Page />} />
                
                {/* Redirect jika rute peserta tidak ditemukan */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;
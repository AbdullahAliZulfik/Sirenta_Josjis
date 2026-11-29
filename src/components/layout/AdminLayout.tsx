import AdminSidebar from './AdminSidebar';
import { ArrowLeftRight } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  onSwitchToUser: () => void; // Fungsi untuk kembali ke Peserta
}

export default function AdminLayout({ children, onSwitchToUser }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B1120] flex">
      <AdminSidebar />
      
      <div className="flex-1 ml-64 flex flex-col">
        {/* Topbar Admin */}
        <header className="h-16 border-b border-slate-800 bg-[#0F172A] flex items-center justify-between px-6 sticky top-0 z-40">
           <div className="text-sm text-slate-400">Admin Panel</div>
           
           {/* Tombol untuk balik ke tampilan peserta */}
           <button 
             onClick={onSwitchToUser}
             className="flex items-center gap-2 text-sm text-slate-300 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-md transition-colors"
           >
             <ArrowLeftRight size={16} /> Switch to User Mode
           </button>
        </header>

        {/* Konten Admin */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
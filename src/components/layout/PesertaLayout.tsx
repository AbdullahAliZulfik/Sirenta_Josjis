import ProfileDropdown from './ProfileDropdown';
// Ganti dengan import sidebar peserta Anda jika ada
// import Sidebar from './Sidebar'; 

interface PesertaLayoutProps {
  children: React.ReactNode;
  onSwitchToAdmin: () => void;
  onLogout: () => void;
}

export default function PesertaLayout({ children, onSwitchToAdmin, onLogout }: PesertaLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B1120] flex">
      {/* Sidebar Peserta Anda (jika ada) */}
      {/* <Sidebar /> */}

      <div className="flex-1 flex flex-col">
        {/* Topbar Peserta */}
        <header className="h-16 border-b border-slate-800 bg-[#0F172A] flex items-center justify-end px-6 sticky top-0 z-40">
           <ProfileDropdown 
             onSwitchToAdmin={onSwitchToAdmin} 
             onLogout={onLogout} 
           />
        </header>

        {/* Konten Halaman */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
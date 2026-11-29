import ProfileDropdown from './ProfileDropdown';

// Tambahkan interface untuk menerima props dari App.tsx
interface TopbarProps {
  onSwitchToAdmin: () => void;
  onLogout: () => void;
}

export default function Topbar({ onSwitchToAdmin, onLogout }: TopbarProps) {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-sireta-dark border-b border-slate-800 flex items-center justify-between px-6 z-50">
      
      {/* Bagian Kiri Topbar (Judul / Breadcrumb) */}
      <div>
        {/* ... isi topbar kiri Anda ... */}
      </div>

      {/* Bagian Kanan Topbar (Profil) */}
      <div className="flex items-center gap-4">
        {/* Masukkan ProfileDropdown di sini */}
        <ProfileDropdown 
          onSwitchToAdmin={onSwitchToAdmin} 
          onLogout={onLogout} 
        />
      </div>
      
    </header>
  );
}
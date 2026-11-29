import { useState, useRef, useEffect } from 'react';
import { User, LayoutDashboard, LogOut, ChevronDown } from 'lucide-react';

interface ProfileDropdownProps {
  onSwitchToAdmin: () => void;
  onLogout: () => void;
}

export default function ProfileDropdown({ onSwitchToAdmin, onLogout }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 hover:bg-slate-800/50 p-1.5 rounded-lg transition-colors"
      >
        <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
          <User size={18} className="text-slate-300" />
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-sm font-bold text-white leading-tight">Abdullah Ali Zulfik</p>
          <p className="text-xs text-slate-400">Peserta</p>
        </div>
        <ChevronDown size={16} className="text-slate-400 ml-2" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-slate-700 bg-slate-800/50">
            <p className="text-sm font-bold text-white truncate">Abdullah Ali Zulfik</p>
            <p className="text-xs text-slate-400">Peserta</p>
          </div>
          
          <div className="p-2">
            <button 
              onClick={() => { setIsOpen(false); onSwitchToAdmin(); }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white rounded-md transition-colors text-left"
            >
              <LayoutDashboard size={16} className="text-slate-400" />
              Switch to Admin
            </button>
          </div>
          
          <div className="border-t border-slate-700 p-2">
            <button 
              onClick={() => { setIsOpen(false); onLogout(); }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-md transition-colors text-left"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
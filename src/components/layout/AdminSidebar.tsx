import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FolderKanban, Users, FileText, ChevronDown, ChevronUp, Home } from 'lucide-react';

export default function AdminSidebar() {
  const [isPhaseOpen, setIsPhaseOpen] = useState(true);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
      isActive ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <aside className="w-64 bg-[#0F172A] border-r border-slate-800 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      {/* LOGO */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-white text-xl">S</div>
        <div>
          <h1 className="text-xl font-bold text-white leading-none">Sirenta</h1>
          <p className="text-[10px] text-slate-400 mt-1">Sistem Rekrutmen Asisten Lab.</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {/* Dashboard */}
        <NavLink to="/admin" end className={navLinkClass}>
          <Home size={18} /> Dashboard
        </NavLink>

        {/* Menu Phase (Dropdown) */}
        <div>
          <button 
            onClick={() => setIsPhaseOpen(!isPhaseOpen)}
            className="w-full flex items-center justify-between px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors font-medium"
          >
            <div className="flex items-center gap-3">
              <FolderKanban size={18} /> Phase
            </div>
            {isPhaseOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          {isPhaseOpen && (
            <div className="mt-1 ml-4 pl-4 border-l border-slate-700 space-y-1">
              <NavLink 
                to="/admin/phase-management" 
                className={({isActive}) => `block px-4 py-2.5 text-sm rounded-lg transition-colors ${isActive ? 'text-orange-500 font-medium' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
              >
                Phase Management
              </NavLink>
              <NavLink 
                to="/admin/schedule" 
                className={({isActive}) => `block px-4 py-2.5 text-sm rounded-lg transition-colors ${isActive ? 'text-orange-500 font-medium' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
              >
                Schedule
              </NavLink>
            </div>
          )}
        </div>

        {/* Manage Judges */}
        <NavLink to="/admin/manage-judges" className={navLinkClass}>
          <Users size={18} /> Manage Judges
        </NavLink>

        {/* Question Bank */}
        <NavLink to="/admin/question-bank" className={navLinkClass}>
          <FileText size={18} /> Question Bank
        </NavLink>
      </nav>
    </aside>
  );
}
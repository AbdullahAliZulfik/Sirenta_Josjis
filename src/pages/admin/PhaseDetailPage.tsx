import { ArrowLeft, Search, ChevronDown } from 'lucide-react';

interface PhaseDetailPageProps {
  phaseName: string;
  onBack: () => void;
}

export default function PhaseDetailPage({ phaseName, onBack }: PhaseDetailPageProps) {
  return (
    <div className="space-y-6">
      
      {/* HEADER & TOMBOL BACK */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack} 
          className="p-2 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors text-slate-300"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-white">{phaseName}</h1>
      </div>

      {/* ========================================================= */}
      {/* SECTION 1: PHASE INFORMATION                              */}
      {/* ========================================================= */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-lg font-bold text-white mb-4">Phase Information</h2>
        
        {/* Grid Tabel Info */}
        <div className="border border-slate-700 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-700">
            
            {/* Baris 1 */}
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Phase Name</div>
            <div className="p-4 text-sm text-white font-medium">{phaseName}</div>
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Phase Type</div>
            <div className="p-4 text-sm">
              <span className="bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded text-xs border border-blue-500/30">Phase 1</span>
            </div>

            {/* Baris 2 */}
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Status</div>
            <div className="p-4 text-sm">
              <span className="bg-red-500/10 text-red-400 px-2.5 py-1 rounded text-xs border border-red-500/20">Inactive</span>
            </div>
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Open Time</div>
            <div className="p-4 text-sm text-white">21 Nov 2026, 09:24</div>

            {/* Baris 3 */}
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Countdown Title</div>
            <div className="p-4 text-sm flex items-center gap-2 text-white">
              Phase 1 <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs border border-slate-600">Ended</span>
            </div>
            <div className="p-4 bg-[#1E293B]/50 text-sm text-slate-400">Close Time</div>
            <div className="p-4 text-sm text-white">21 Nov 2026, 13:24</div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 2: ANNOUNCEMENTS                                  */}
      {/* ========================================================= */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-lg font-bold text-white mb-6 border-b border-slate-700 pb-2">Announcements</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white mb-1">Before Phase:</h3>
            <p className="text-sm text-slate-300">c xv</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-1">After Phase:</h3>
            <p className="text-sm text-slate-300">xvcxcv</p>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 3: PARTICIPANTS                                   */}
      {/* ========================================================= */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-lg font-bold text-white mb-4">Participants (0)</h2>
        
        {/* Search Bar */}
        <div className="relative w-72 mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Search participants..." 
            className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* Tabel Peserta */}
        <div className="border border-slate-800 rounded-lg overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-semibold">No</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold text-center">NIM</th>
                <th className="px-6 py-4 font-semibold text-center">Generation</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {/* Kosong karena Participants (0) */}
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  No participants found for this phase.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
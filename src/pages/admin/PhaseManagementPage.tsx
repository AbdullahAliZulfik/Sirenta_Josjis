import { ChevronDown, Plus } from 'lucide-react';

export default function PhaseManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500 mb-2">Dashboard / Phase Management</div>
          <h1 className="text-3xl font-bold text-white mb-1">Phase Management</h1>
        </div>
        <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors">
          <Plus size={18} /> Create Phase
        </button>
      </div>

      <div className="space-y-4">
        {/* PHASE 1 Accordion */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-6 flex justify-between items-center bg-[#1E293B]/50 cursor-pointer">
            <h2 className="text-lg font-bold text-white flex items-center gap-3">
              <ChevronDown size={20} className="text-slate-400" /> Phase 1 - Registration
            </h2>
          </div>
          <div className="p-6 border-t border-slate-800">
            <p className="text-slate-400 italic mb-6">This is a registration phase. No subphases required.</p>
            <div className="flex gap-3">
              <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">Edit Phase</button>
              <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">View Participant</button>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">Delete Phase</button>
            </div>
          </div>
        </div>

        {/* CBT Accordion */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-6 flex justify-between items-center bg-[#1E293B]/50 cursor-pointer">
            <h2 className="text-lg font-bold text-white flex items-center gap-3">
              <ChevronDown size={20} className="text-slate-400" /> Cbt
            </h2>
          </div>
          <div className="p-6 border-t border-slate-800">
            <p className="text-sm text-slate-400 mb-4">Categories from: <span className="text-white">Test Collection</span></p>
            
            <div className="space-y-3 mb-6">
              {/* List Kategori */}
              {[
                { name: 'Pengetahuan Umum', weight: '30%' },
                { name: 'Logic Reasoning', weight: '30%' },
                { name: 'Coding-2025', weight: '40%' },
              ].map((item, idx) => (
                <div key={idx} className="border-l-4 border-yellow-500 bg-[#0B1120] border-y-slate-800 border-r-slate-800 p-4 rounded-r-lg">
                  <p className="text-white font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-400">Weight: {item.weight}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">Edit Phase</button>
              <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">View Participant</button>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">Delete Phase</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

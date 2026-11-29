import { Search } from 'lucide-react';

export default function ManageJudgesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm text-slate-500 mb-2">Dashboard / Manage Judges</div>
        <h1 className="text-3xl font-bold text-white mb-1">Judgers Management</h1>
        <p className="text-slate-400">Manage and assign judgers</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-slate-800">
        <button className="pb-3 text-orange-500 border-b-2 border-orange-500 font-medium">Assistant</button>
        <button className="pb-3 text-slate-400 hover:text-white font-medium">Instructor</button>
        <button className="pb-3 text-slate-400 hover:text-white font-medium">Judger</button>
      </div>

      {/* Search */}
      <div className="relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input 
          type="text" 
          placeholder="Search by name or NIM..." 
          className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* Table */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1E293B] text-slate-300 border-b border-slate-700">
            <tr>
              <th className="px-6 py-4 font-semibold">No</th>
              <th className="px-6 py-4 font-semibold">NIM</th>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[
              { nim: '201610370311047', name: 'Yudanty Dwi Setya Wardhani' },
              { nim: '201610370311089', name: 'Mohammad Zidan' },
              { nim: '201610370311090', name: 'Oxicusa Gugi Housman' },
              { nim: '201710370311067', name: 'Byas Ageng Haqiqie' },
            ].map((item, index) => (
              <tr key={index} className="hover:bg-slate-800/30">
                <td className="px-6 py-4 text-slate-400">{index + 1}</td>
                <td className="px-6 py-4 text-slate-300">{item.nim}</td>
                <td className="px-6 py-4 text-white">{item.name}</td>
                <td className="px-6 py-4">
                  <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded border border-slate-600">Not Set</span>
                </td>
                <td className="px-6 py-4">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded text-xs font-medium transition-colors">
                    Set Judger
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
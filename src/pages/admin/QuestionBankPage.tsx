import { Search, Eye, Edit, Trash2, Plus } from 'lucide-react';

export default function QuestionBankPage() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb & Header */}
      <div>
        <div className="text-sm text-slate-500 mb-2">Dashboard / Question Bank</div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Question Bank</h1>
            <p className="text-slate-400">Manage question bank collections here.</p>
          </div>
          <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors">
            Create Collection
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input 
          type="text" 
          placeholder="Search by collection na..." 
          className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* Table */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1E293B] text-slate-300 border-b border-slate-700">
            <tr>
              <th className="px-6 py-4 font-semibold">No</th>
              <th className="px-6 py-4 font-semibold">Collection</th>
              <th className="px-6 py-4 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            <tr className="hover:bg-slate-800/30">
              <td className="px-6 py-4 text-slate-400">1</td>
              <td className="px-6 py-4 text-white">Test Collection</td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button className="p-1.5 bg-orange-500 text-white rounded hover:bg-orange-600"><Eye size={16} /></button>
                  <button className="p-1.5 bg-orange-500 text-white rounded hover:bg-orange-600"><Edit size={16} /></button>
                  <button className="p-1.5 bg-red-500 text-white rounded hover:bg-red-600"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        {/* Pagination Footer */}
        <div className="px-6 py-4 flex justify-end items-center gap-4 text-sm text-slate-400 border-t border-slate-800">
          <span>1-1 of 1 items</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-700 rounded hover:bg-slate-800 disabled:opacity-50" disabled>&lt;</button>
            <button className="px-3 py-1 border border-orange-500 text-orange-500 rounded bg-orange-500/10">1</button>
            <button className="px-3 py-1 border border-slate-700 rounded hover:bg-slate-800 disabled:opacity-50" disabled>&gt;</button>
          </div>
          <select className="bg-[#0B1120] border border-slate-700 rounded px-2 py-1 outline-none">
            <option>10 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
}
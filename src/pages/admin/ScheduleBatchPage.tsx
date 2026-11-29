import { useState } from 'react';
import { Search, Eye, Edit, Trash2, Power, Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScheduleDetailPage from './ScheduleDetailPage';

// =========================================================================
// TIPE DATA & DUMMY DATA
// =========================================================================
interface ScheduleBatch {
  id: string;
  name: string;
  timeStart: string;
  timeEnd: string;
  status: 'Active' | 'Inactive';
}

const initialBatches: ScheduleBatch[] = [
  { id: '1', name: 'Test Batch', timeStart: '2026-04-05T16:42', timeEnd: '2026-04-05T16:43', status: 'Inactive' },
  { id: '2', name: 'Batch 2026 Gelombang 1', timeStart: '2026-05-01T08:00', timeEnd: '2026-05-10T23:59', status: 'Active' }
];

export default function ScheduleBatchPage() {
  const [batches, setBatches] = useState<ScheduleBatch[]>(initialBatches);
  
  // State Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewingBatchName, setViewingBatchName] = useState<string | null>(null);

  const [formData, setFormData] = useState({ name: '', timeStart: '', timeEnd: '' });

  // =========================================================================
  // FUNGSI HANDLER
  // =========================================================================
  const handleOpenCreate = () => {
    setModalMode('create');
    setFormData({ name: '', timeStart: '', timeEnd: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (batch: ScheduleBatch) => {
    setModalMode('edit');
    setSelectedId(batch.id);
    setFormData({ name: batch.name, timeStart: batch.timeStart, timeEnd: batch.timeEnd });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'create') {
      const newBatch: ScheduleBatch = {
        id: Date.now().toString(),
        name: formData.name,
        timeStart: formData.timeStart,
        timeEnd: formData.timeEnd,
        status: 'Inactive'
      };
      setBatches([...batches, newBatch]);
    } else if (modalMode === 'edit' && selectedId) {
      setBatches(prev => prev.map(b => 
        b.id === selectedId ? { ...b, name: formData.name, timeStart: formData.timeStart, timeEnd: formData.timeEnd } : b
      ));
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus schedule batch ini?')) {
      setBatches(batches.filter(b => b.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setBatches(prev => prev.map(b => 
      b.id === id ? { ...b, status: b.status === 'Active' ? 'Inactive' : 'Active' } : b
    ));
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', '');
  };

  // Jika mode detail dibuka
  if (viewingBatchName) {
    return <ScheduleDetailPage batchName={viewingBatchName} onBack={() => setViewingBatchName(null)} />;
  }

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500 mb-2">Dashboard / Schedule Batch</div>
          <h1 className="text-3xl font-bold text-white mb-1">Schedule Batch</h1>
          <p className="text-slate-400">Manage schedule batch here.</p>
        </div>
        <button 
          onClick={handleOpenCreate}
          className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors shadow-lg shadow-orange-500/20"
        >
          <Plus size={18} /> Create Schedule Batch
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input 
          type="text" 
          placeholder="search by name" 
          className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden flex flex-col">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold w-16">No</th>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Time Start Active</th>
              <th className="px-6 py-4 font-semibold">Time End Active</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {batches.map((batch, index) => (
              <tr key={batch.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 text-slate-400">{index + 1}</td>
                <td className="px-6 py-4 text-white font-medium">{batch.name}</td>
                <td className="px-6 py-4 text-slate-300">{formatDate(batch.timeStart)}</td>
                <td className="px-6 py-4 text-slate-300">{formatDate(batch.timeEnd)}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded border font-medium ${
                    batch.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {batch.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => setViewingBatchName(batch.name)} className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors shadow-lg shadow-orange-500/20" title="View Detail"><Eye size={16} /></button>
                    <button onClick={() => handleOpenEdit(batch)} className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors shadow-lg shadow-orange-500/20" title="Edit"><Edit size={16} /></button>
                    <button onClick={() => handleDelete(batch.id)} className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors shadow-lg shadow-red-500/20" title="Delete"><Trash2 size={16} /></button>
                    <button onClick={() => handleToggleStatus(batch.id)} className={`p-2 text-white rounded-md transition-colors shadow-lg ${batch.status === 'Active' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-orange-500 hover:bg-orange-600'}`} title="Toggle Status"><Power size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINATION FOOTER (TAMBAHAN BARU)                         */}
   
        <div className="px-6 py-4 flex flex-col sm:flex-row justify-end items-center gap-4 text-sm text-slate-400 border-t border-slate-800 mt-auto">
          <span>1-{batches.length} of {batches.length} items</span>
          
          <div className="flex items-center gap-1">
            <button className="p-1.5 border border-slate-700 rounded-md hover:bg-slate-800 disabled:opacity-50" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="px-3.5 py-1.5 border border-orange-500 text-orange-500 rounded-md bg-orange-500/10 font-medium">
              1
            </button>
            <button className="p-1.5 border border-slate-700 rounded-md hover:bg-slate-800 disabled:opacity-50" disabled>
              <ChevronRight size={16} />
            </button>
          </div>

          <select className="bg-[#0B1120] border border-slate-700 rounded-md px-3 py-1.5 outline-none focus:border-orange-500 cursor-pointer">
            <option>10 / page</option>
            <option>25 / page</option>
            <option>50 / page</option>
          </select>
        </div>

      </div>

     
      {/* MODAL CREATE / EDIT                                       */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">{modalMode === 'create' ? 'Create Schedule Batch' : 'Edit Schedule Batch'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Name</label>
                <input type="text" placeholder="e.g. Schedule Batch 202xx" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Time Start Active</label>
                <input type="datetime-local" value={formData.timeStart} onChange={(e) => setFormData({...formData, timeStart: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 [color-scheme:dark]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Time End Active</label>
                <input type="datetime-local" value={formData.timeEnd} onChange={(e) => setFormData({...formData, timeEnd: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 [color-scheme:dark]" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 text-sm">
                  {modalMode === 'create' ? 'Submit' : 'Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
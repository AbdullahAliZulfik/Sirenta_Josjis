import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, X, Bold, Italic, Strikethrough, AlignLeft, AlignCenter, AlignRight, List, ListOrdered, Undo, Redo, Link, Image as ImageIcon } from 'lucide-react';
import PhaseDetailPage from './PhaseDetailPage';

interface Phase {
  id: string;
  name: string;
  openTime: string;
  activeTime: string;
  closeTime: string;
  type: string;
}

const initialPhases: Phase[] = [
  { id: '1', name: 'Phase 1 - Registration', openTime: '-', activeTime: '-', closeTime: '-', type: 'Registration' },
  { id: '2', name: 'Cbt', openTime: '14 Nov 2026, 00:00', activeTime: '14 Nov 2026, 00:00', closeTime: '15 Nov 2026, 23:00', type: 'CBT' },
];

export default function PhaseManagementPage() {
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('1');
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null);

  // TAMBAHAN UNTUK EDIT: State untuk membedakan mode Create vs Edit
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '', phaseName: '', openTime: '', phaseType: '', activeTime: '', closeTime: '', announcementBefore: '', announcementAfter: ''
  });

  // TAMBAHAN UNTUK EDIT: Fungsi membuka modal Edit
  const handleOpenEdit = (phase: Phase) => {
    setModalMode('edit');
    setEditingId(phase.id);
    
    // Isi form dengan data yang ada
    setFormData({
      title: phase.name, // Asumsi title = name untuk simplifikasi
      phaseName: phase.name,
      openTime: phase.openTime === '-' ? '' : phase.openTime,
      phaseType: phase.type,
      activeTime: phase.activeTime === '-' ? '' : phase.activeTime,
      closeTime: phase.closeTime === '-' ? '' : phase.closeTime,
      announcementBefore: '',
      announcementAfter: ''
    });
    
    setIsModalOpen(true);
  };

  // Fungsi membuka modal Create (Reset form)
  const handleOpenCreate = () => {
    setModalMode('create');
    setEditingId(null);
    setFormData({ title: '', phaseName: '', openTime: '', phaseType: '', activeTime: '', closeTime: '', announcementBefore: '', announcementAfter: '' });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode === 'create') {
      // Logika Create
      const newPhase: Phase = {
        id: Date.now().toString(),
        name: formData.phaseName || formData.title || 'Untitled Phase',
        openTime: formData.openTime || '-',
        activeTime: formData.activeTime || '-',
        closeTime: formData.closeTime || '-',
        type: formData.phaseType || 'Custom',
      };
      setPhases([...phases, newPhase]);
    } else {
      // Logika Edit (Update data berdasarkan ID)
      setPhases(prev => prev.map(p => 
        p.id === editingId 
          ? { 
              ...p, 
              name: formData.phaseName || formData.title || 'Untitled Phase',
              openTime: formData.openTime || '-',
              activeTime: formData.activeTime || '-',
              closeTime: formData.closeTime || '-',
              type: formData.phaseType || 'Custom',
            } 
          : p
      ));
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if(confirm('Apakah Anda yakin ingin menghapus phase ini?')) {
      setPhases(phases.filter(p => p.id !== id));
    }
  };

  if (selectedPhase) {
    return <PhaseDetailPage phaseName={selectedPhase.name} onBack={() => setSelectedPhase(null)} />;
  }

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500 mb-2">Dashboard / Phase Management</div>
          <h1 className="text-3xl font-bold text-white mb-1">Phase Management</h1>
        </div>
        <button 
          onClick={handleOpenCreate} // Menggunakan handleOpenCreate
          className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors shadow-lg shadow-orange-500/20"
        >
          <Plus size={18} /> Create Phase
        </button>
      </div>

      {/* LIST PHASE (ACCORDION) */}
      <div className="space-y-3">
        {phases.map((phase) => (
          <div key={phase.id} className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
            <button onClick={() => setOpenAccordion(openAccordion === phase.id ? null : phase.id)} className="w-full p-5 flex justify-between items-center hover:bg-slate-800/30 transition-colors text-left">
              <h2 className="text-lg font-bold text-white flex items-center gap-3">
                {openAccordion === phase.id ? <ChevronDown size={20} className="text-slate-400" /> : <ChevronRight size={20} className="text-slate-400" />}
                {phase.name}
              </h2>
            </button>

            {openAccordion === phase.id && (
              <div className="px-5 pb-5 pt-2 border-t border-slate-800/50">
                <p className="text-sm text-slate-400 italic mb-4">
                  {phase.type === 'Registration' ? 'This is a registration phase. No subphases required.' : 'Manage phase details and participants.'}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {/* TAMBAHAN UNTUK EDIT: Menambahkan onClick */}
                  <button 
                    onClick={() => handleOpenEdit(phase)}
                    className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Edit Phase
                  </button>
                  <button onClick={() => setSelectedPhase(phase)} className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2 rounded-md text-sm font-medium transition-colors">
                    View Participant
                  </button>
                  <button onClick={() => handleDelete(phase.id)} className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-md text-sm font-medium transition-colors">
                    Delete Phase
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ========================================================= */}
      {/* MODAL CREATE / EDIT PHASE                                 */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1E293B] border border-slate-700 rounded-xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* TAMBAHAN UNTUK EDIT: Judul Modal Dinamis */}
            <div className="flex justify-between items-center p-5 border-b border-slate-700 bg-[#0F172A]">
              <h3 className="text-lg font-bold text-white">
                {modalMode === 'create' ? 'Create Phase' : 'Edit Phase'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6 custom-scrollbar">
              <form id="phaseForm" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Form Inputs (Sama persis seperti sebelumnya) */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Phase Name</label>
                  <input type="text" placeholder="e.g., Screening Test" value={formData.phaseName} onChange={(e) => setFormData({...formData, phaseName: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Open Time</label>
                  <input type="datetime-local" value={formData.openTime} onChange={(e) => setFormData({...formData, openTime: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 [color-scheme:dark]" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Phase Type</label>
                  <select value={formData.phaseType} onChange={(e) => setFormData({...formData, phaseType: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select phase type</option>
                    <option value="Registration">Registration</option>
                    <option value="CBT">CBT</option>
                    <option value="Microteaching">Microteaching</option>
                    <option value="Project">Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Active Time</label>
                  <input type="datetime-local" value={formData.activeTime} onChange={(e) => setFormData({...formData, activeTime: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 [color-scheme:dark]" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Close Time</label>
                  <input type="datetime-local" value={formData.closeTime} onChange={(e) => setFormData({...formData, closeTime: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 [color-scheme:dark]" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Title Countdown</label>
                  <input type="text" placeholder="e.g., Phase Countdown" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500" />
                </div>

                {/* Announcement Before */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Announcement Before</label>
                  <div className="border border-slate-700 rounded-md overflow-hidden bg-[#0B1120]">
                    <div className="bg-[#1E293B] border-b border-slate-700 p-2 flex flex-wrap gap-2 items-center">
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Undo size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Redo size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <select className="bg-transparent text-sm text-slate-300 outline-none border border-slate-600 rounded px-2 py-1"><option>Paragraph</option></select>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Bold size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Italic size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Strikethrough size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignLeft size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignCenter size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignRight size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><List size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><ListOrdered size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Link size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><ImageIcon size={16} /></button>
                    </div>
                    <textarea rows={5} value={formData.announcementBefore} onChange={(e) => setFormData({...formData, announcementBefore: e.target.value})} className="w-full bg-transparent p-3 text-sm text-white focus:outline-none resize-none" />
                  </div>
                </div>

                {/* Announcement After */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Announcement After</label>
                  <div className="border border-slate-700 rounded-md overflow-hidden bg-[#0B1120]">
                    <div className="bg-[#1E293B] border-b border-slate-700 p-2 flex flex-wrap gap-2 items-center">
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Undo size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Redo size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <select className="bg-transparent text-sm text-slate-300 outline-none border border-slate-600 rounded px-2 py-1"><option>Paragraph</option></select>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Bold size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Italic size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Strikethrough size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignLeft size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignCenter size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><AlignRight size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><List size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><ListOrdered size={16} /></button>
                      <div className="w-px h-5 bg-slate-600 mx-1"></div>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Link size={16} /></button>
                      <button type="button" className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><ImageIcon size={16} /></button>
                    </div>
                    <textarea rows={5} value={formData.announcementAfter} onChange={(e) => setFormData({...formData, announcementAfter: e.target.value})} className="w-full bg-transparent p-3 text-sm text-white focus:outline-none resize-none" />
                  </div>
                </div>

              </form>
            </div>

            <div className="flex justify-end gap-3 p-5 border-t border-slate-700 bg-[#0F172A]">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium">
                Cancel
              </button>
              <button type="submit" form="phaseForm" className="px-6 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 text-sm">
                {modalMode === 'create' ? 'Submit' : 'Update'} {/* TAMBAHAN UNTUK EDIT: Teks tombol dinamis */}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
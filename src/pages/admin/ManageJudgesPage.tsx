import { useState } from 'react';
import { Search, ChevronDown, Edit, X } from 'lucide-react';

// =========================================================================
// DATA DUMMY
// =========================================================================
const initialAssistantData = [
  { id: 1, nim: '201610370311047', name: 'Yudanty Dwi Setya Wardhani', status: 'Not Set' },
  { id: 2, nim: '201610370311089', name: 'Mohammad Zidan', status: 'Not Set' },
  { id: 3, nim: '201610370311090', name: 'Oxicusa Gugi Housman', status: 'Not Set' },
  { id: 4, nim: '201710370311067', name: 'Byas Ageng Haqiqie', status: 'Not Set' },
  { id: 5, nim: '201710370311079', name: 'Kharisma Muzaki Ghufron', status: 'Not Set' },
];

const initialInstructorData = [
  { id: 1, nim: '198203102008011005', name: 'Dr. Eng. Ir. Ahmad Fauzi, M.T.', status: 'Not Set' },
  { id: 2, nim: '198507122012121001', name: 'Budi Santoso, S.Kom., M.Kom.', status: 'Not Set' },
  { id: 3, nim: '199001152015041002', name: 'Siti Aminah, S.T., M.T.', status: 'Not Set' },
];

const initialJudgerData = [
  { id: 1, name: 'Muhammad Aunul Hakim', nim: '202210370311073', type: 'Mentor' },
  { id: 2, name: 'Haidar Dimas Heryanto', nim: '202210370311088', type: 'Mentor' },
  { id: 3, name: "AHMAD NUR MU'MININ", nim: '202310370311089', type: 'Mentor' },
  { id: 4, name: 'Muhammad Ibrahim Al-Ayubi', nim: '202410370110123', type: 'Mentor' },
  { id: 5, name: 'Ahmad Fahmy Ghifariel Akbar', nim: '202410370110022', type: 'UE' },
];

const judgeTypeOptions = ['Mentor', 'Microteaching', 'Interview', 'UE', 'Project'];

export default function ManageJudgesPage() {
  const [activeTab, setActiveTab] = useState('assistant');
  
  // State untuk menyimpan data
  const [assistantData, setAssistantData] = useState(initialAssistantData);
  const [instructorData, setInstructorData] = useState(initialInstructorData); // State Baru
  const [judgerData, setJudgerData] = useState(initialJudgerData);

  // State untuk Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Tambahkan 'instructor' ke tipe modalMode
  const [modalMode, setModalMode] = useState<'assistant' | 'instructor' | 'judger'>('assistant'); 
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');
  const [selectedValue, setSelectedValue] = useState('');

  // FUNGSI HANDLER
  
  const getTabClass = (tabName: string) => {
    return `pb-3 px-1 font-medium transition-colors border-b-2 ${
      activeTab === tabName 
        ? 'text-orange-500 border-orange-500' 
        : 'text-slate-400 border-transparent hover:text-white'
    }`;
  };

  // Update handleOpenModal agar menerima mode 'instructor'
  const handleOpenModal = (mode: 'assistant' | 'instructor' | 'judger', item: any) => {
    setModalMode(mode);
    setEditingId(item.id);
    setEditingName(item.name);
    
    if (mode === 'judger') {
      setSelectedValue(item.type);
    } else {
      setSelectedValue(item.status === 'Not Set' ? '' : item.status);
    }
    
    setIsModalOpen(true);
  };

  // Update handleSave untuk menangani mode 'instructor'
  const handleSave = () => {
    if (!selectedValue) {
      alert('Silakan pilih tipe terlebih dahulu.');
      return;
    }

    if (modalMode === 'assistant') {
      setAssistantData(prev => prev.map(item => 
        item.id === editingId ? { ...item, status: selectedValue } : item
      ));
    } else if (modalMode === 'instructor') {
      // Logika update untuk Instructor
      setInstructorData(prev => prev.map(item => 
        item.id === editingId ? { ...item, status: selectedValue } : item
      ));
    } else {
      setJudgerData(prev => prev.map(item => 
        item.id === editingId ? { ...item, type: selectedValue } : item
      ));
    }
    
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div>
        <div className="text-sm text-slate-500 mb-2">Dashboard / Manage Judges</div>
        <h1 className="text-3xl font-bold text-white mb-1">Judgers Management</h1>
        <p className="text-slate-400">Manage and assign judgers</p>
      </div>

      {/* TABS */}
      <div className="flex gap-8 border-b border-slate-800">
        <button onClick={() => setActiveTab('assistant')} className={getTabClass('assistant')}>Assistant</button>
        <button onClick={() => setActiveTab('instructor')} className={getTabClass('instructor')}>Instructor</button>
        <button onClick={() => setActiveTab('judger')} className={getTabClass('judger')}>Judger</button>
      </div>

      {/* ========================================================= */}
      {/* KONTEN TAB: ASSISTANT                                     */}
      {/* ========================================================= */}
      {activeTab === 'assistant' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input type="text" placeholder="Search by name or NIM..." className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500" />
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold w-16">No</th>
                  <th className="px-6 py-4 font-semibold">NIM</th>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {assistantData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-slate-400">{index + 1}</td>
                    <td className="px-6 py-4 text-slate-300">{item.nim}</td>
                    <td className="px-6 py-4 text-white">{item.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded border font-medium ${
                        item.status === 'Not Set' 
                          ? 'bg-slate-800 text-slate-300 border-slate-600' 
                          : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleOpenModal('assistant', item)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-md text-xs font-semibold transition-colors shadow-lg shadow-orange-500/20"
                      >
                        {item.status === 'Not Set' ? 'Set Judger' : 'Edit'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* KONTEN TAB: INSTRUCTOR (TAMBAHAN BARU)                    */}
      {/* ========================================================= */}
      {activeTab === 'instructor' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input type="text" placeholder="Search by name or NIDN..." className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500" />
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold w-16">No</th>
                  <th className="px-6 py-4 font-semibold">NIDN</th>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {instructorData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-slate-400">{index + 1}</td>
                    <td className="px-6 py-4 text-slate-300">{item.nim}</td> {/* NIDN disimpan di properti nim agar konsisten */}
                    <td className="px-6 py-4 text-white">{item.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded border font-medium ${
                        item.status === 'Not Set' 
                          ? 'bg-slate-800 text-slate-300 border-slate-600' 
                          : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleOpenModal('instructor', item)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-md text-xs font-semibold transition-colors shadow-lg shadow-orange-500/20"
                      >
                        {item.status === 'Not Set' ? 'Set Judger' : 'Edit'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* KONTEN TAB: JUDGER                                        */}
      {/* ========================================================= */}
      {activeTab === 'judger' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex gap-3">
            <div className="relative w-40">
              <select className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                <option value="">Filter by type</option>
                {judgeTypeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
            </div>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="text" placeholder="Search by name or type..." className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500" />
            </div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold w-16">No</th>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">NIM</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {judgerData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-slate-400">{index + 1}</td>
                    <td className="px-6 py-4 text-white">{item.name}</td>
                    <td className="px-6 py-4 text-slate-300">{item.nim}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded font-medium border ${
                        item.type === 'Mentor' 
                          ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' 
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleOpenModal('judger', item)}
                        className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-md transition-colors shadow-lg shadow-orange-500/20"
                      >
                        <Edit size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL EDIT / SET JUDGER                                   */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">
                {modalMode === 'judger' ? 'Edit Judger' : 'Set Judger'} - {editingName}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <span className="text-red-500 mr-1">*</span> Judger Type
              </label>
              
              <div className="relative">
                <select 
                  value={selectedValue}
                  onChange={(e) => setSelectedValue(e.target.value)}
                  className="w-full bg-[#0B1120] border border-orange-500 rounded-md px-4 py-3 text-sm text-white focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="" disabled>-- Pilih Tipe --</option>
                  {judgeTypeOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
              </div>
            </div>

            <div className="flex justify-end gap-3 p-5 border-t border-slate-800">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium">
                Cancel
              </button>
              <button onClick={handleSave} className="px-5 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 text-sm">
                Update
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
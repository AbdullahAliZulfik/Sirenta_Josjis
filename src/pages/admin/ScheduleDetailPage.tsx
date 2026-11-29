import { useState } from 'react';
import { ArrowLeft, Search, Plus, X, Inbox } from 'lucide-react';

interface ScheduleDetailPageProps {
  batchName: string;
  onBack: () => void;
}

// Tipe Data Jadwal (Kosong di awal)
interface ScheduleData {
  id: string;
  generation: string;
  className: string;
  time: string;
  location: string;
  co: string;
  contact: string;
}

export default function ScheduleDetailPage({ batchName, onBack }: ScheduleDetailPageProps) {
  const [schedules, setSchedules] = useState<ScheduleData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State Form Add Schedule
  const [formData, setFormData] = useState({
    name: '',
    generation: '',
    co: '',
    lab: '',
    timeFrom: '',
    timeUntil: '',
    day: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi menyimpan data ke tabel
    const newSchedule: ScheduleData = {
      id: Date.now().toString(),
      generation: formData.generation,
      className: formData.name,
      time: `${formData.timeFrom} - ${formData.timeUntil}`,
      location: formData.lab,
      co: formData.co,
      contact: '-'
    };
    setSchedules([...schedules, newSchedule]);
    setIsModalOpen(false);
    setFormData({ name: '', generation: '', co: '', lab: '', timeFrom: '', timeUntil: '', day: '' });
  };

  return (
    <div className="space-y-6">
      
      {/* BREADCRUMB & HEADER */}
      <div>
        <div className="text-sm text-slate-500 mb-2 flex gap-2">
          <span className="cursor-pointer hover:text-white" onClick={onBack}>Dashboard</span>
          <span>/</span>
          <span className="cursor-pointer hover:text-white" onClick={onBack}>Schedule Batch</span>
          <span>/</span>
          <span className="text-slate-300">Detail {batchName}</span>
        </div>
        
        <div className="flex justify-between items-start mt-4">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-md text-slate-300">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-bold text-white">{batchName}</h1>
          </div>
          
          <div className="flex gap-3">
            <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium transition-colors">
              Generate Schedule
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Add schedule
            </button>
          </div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input 
          type="text" 
          placeholder="Search by CO name ..." 
          className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* TABLE JADWAL */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden min-h-[400px]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1E293B]/50 text-slate-300 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold">Internship Generation</th>
              <th className="px-6 py-4 font-semibold">Class Name</th>
              <th className="px-6 py-4 font-semibold">Time</th>
              <th className="px-6 py-4 font-semibold">Location</th>
              <th className="px-6 py-4 font-semibold">CO</th>
              <th className="px-6 py-4 font-semibold">Contact</th>
              <th className="px-6 py-4 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {schedules.length === 0 ? (
              /* TAMPILAN JIKA DATA KOSONG (Sesuai Gambar 1) */
              <tr>
                <td colSpan={7} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-500">
                    <Inbox size={48} className="mb-4 opacity-50" />
                    <p>No data</p>
                  </div>
                </td>
              </tr>
            ) : (
              /* TAMPILAN JIKA ADA DATA */
              schedules.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-800/30">
                  <td className="px-6 py-4 text-slate-300">{item.generation}</td>
                  <td className="px-6 py-4 text-white">{item.className}</td>
                  <td className="px-6 py-4 text-slate-300">{item.time}</td>
                  <td className="px-6 py-4 text-slate-300">{item.location}</td>
                  <td className="px-6 py-4 text-slate-300">{item.co}</td>
                  <td className="px-6 py-4 text-slate-300">{item.contact}</td>
                  <td className="px-6 py-4 text-center text-slate-500">-</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ========================================================= */}
      {/* MODAL ADD SCHEDULE                                        */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add Schedule</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Body Modal (Scrollable) */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <form id="addScheduleForm" onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Name</label>
                  <input type="text" placeholder="e.g Struktur Data A" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500" />
                </div>

                {/* Generation */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Generation</label>
                  <input type="text" placeholder="e.g 2023" value={formData.generation} onChange={(e) => setFormData({...formData, generation: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500" />
                </div>

                {/* CO */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> CO</label>
                  <select value={formData.co} onChange={(e) => setFormData({...formData, co: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select CO</option>
                    <option value="CO 1">CO 1</option>
                    <option value="CO 2">CO 2</option>
                    <option value="CO 3">CO 3</option>
                  </select>
                </div>

                {/* Lab */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Lab</label>
                  <select value={formData.lab} onChange={(e) => setFormData({...formData, lab: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select Lab</option>
                    <option value="Lab A">Lab A</option>
                    <option value="Lab B">Lab B</option>
                    <option value="Lab C">Lab C</option>
                  </select>
                </div>

                {/* Time From */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Time From</label>
                  <select value={formData.timeFrom} onChange={(e) => setFormData({...formData, timeFrom: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select Time</option>
                    <option value="08:00">08:00</option>
                    <option value="10:00">10:00</option>
                    <option value="13:00">13:00</option>
                  </select>
                </div>

                {/* Time Until */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Time Until</label>
                  <select value={formData.timeUntil} onChange={(e) => setFormData({...formData, timeUntil: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select Time</option>
                    <option value="10:00">10:00</option>
                    <option value="12:00">12:00</option>
                    <option value="15:00">15:00</option>
                  </select>
                </div>

                {/* Day */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Day</label>
                  <select value={formData.day} onChange={(e) => setFormData({...formData, day: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 focus:outline-none focus:border-orange-500 appearance-none cursor-pointer">
                    <option value="" disabled>Select Day</option>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                  </select>
                </div>

              </form>
            </div>

            <div className="flex justify-end gap-3 p-5 border-t border-slate-800">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium">
                Cancel
              </button>
              <button type="submit" form="addScheduleForm" className="px-6 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 text-sm">
                Submit
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
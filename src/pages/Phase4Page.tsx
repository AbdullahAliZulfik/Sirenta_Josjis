import { useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import Phase4JournalPage from './Phase4JournalPage';

interface InternshipSchedule {
  id: string;
  class: string;
  day: string;
  time: string;
  location: string;
  mentor: string;
  whatsapp: string;
}

const AVAILABLE_SCHEDULES: InternshipSchedule[] = [
  {
    id: '1',
    class: 'Sistem Operasi R',
    day: 'Friday',
    time: '08:40 - 10:20',
    location: 'Lab A',
    mentor: 'Shofwan Alif Alfani',
    whatsapp: '081348580189',
  },
  {
    id: '2',
    class: 'Sistem Operasi S',
    day: 'Monday',
    time: '13:00 - 14:40',
    location: 'Lab B',
    mentor: 'Budi Santoso',
    whatsapp: '081234567890',
  },
  {
    id: '3',
    class: 'Basis Data A',
    day: 'Tuesday',
    time: '10:30 - 12:10',
    location: 'Lab C',
    mentor: 'Siti Aminah',
    whatsapp: '089876543210',
  },
];

// Komponen accordion reusable untuk tiap seksi Phase 4
function AccordionSection({
  title,
  badge,
  defaultOpen = false,
  children,
}: {
  title: string;
  badge?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden shadow-lg mb-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 bg-[#111827] hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          {badge}
        </div>
        <ChevronDown
          className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          size={20}
        />
      </button>

      {isOpen && (
        <div className="p-6 pt-0 border-t border-slate-800/50">
          {children}
        </div>
      )}
    </div>
  );
}

export default function Phase4Page() {
  // State untuk berpindah antara halaman Phase 4 dan halaman jurnal
  const [isJournalOpen, setIsJournalOpen] = useState(false);

  // State untuk fitur Change Shift
  const [isModalShiftOpen, setIsModalShiftOpen] = useState(false);
  const [currentSchedule, setCurrentSchedule] = useState<InternshipSchedule>(
    AVAILABLE_SCHEDULES[0]
  );
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>(AVAILABLE_SCHEDULES[0].id);

  const handleOpenShiftModal = () => {
    setSelectedScheduleId(currentSchedule.id);
    setIsModalShiftOpen(true);
  };

  const handleSaveShift = () => {
    const selected = AVAILABLE_SCHEDULES.find((sch) => sch.id === selectedScheduleId);
    if (selected) {
      setCurrentSchedule(selected);
      setIsModalShiftOpen(false);
    }
  };

  // Render halaman jurnal jika tombol "Go to Journal Page" diklik
  if (isJournalOpen) {
    return <Phase4JournalPage onBack={() => setIsJournalOpen(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans pb-20">
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* Navigasi breadcrumb */}
        <div className="text-sm text-slate-500 flex gap-2">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-slate-300">Phase 4</span>
        </div>

        {/* Ringkasan informasi dan jadwal Phase 4 */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            Phase 4 - Internship, Project, Upgrading Event, &amp; Final Interview
          </h1>
          <p className="text-slate-400 mb-6 text-sm">
            Demonstrate your teaching skills, technical mastery, and personality.
          </p>

          <div className="flex flex-wrap gap-3 text-xs">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
              Phase 4 - Internship, Project, Upgrading Event, &amp; Final Interview
            </span>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
              Start: 7 Apr 2026, 15:00
            </span>
            <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-md">
              End: 14 Jun 2026, 23:59
            </span>
          </div>
        </div>

        {/* Seksi A: Detail jadwal shift magang mingguan */}
        <AccordionSection
          title="A. Weekly Internship Shift"
          defaultOpen={true}
          badge={
            <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded border border-emerald-500/30">
              Approve
            </span>
          }
        >
          <div className="bg-[#0F172A] border border-blue-500/30 rounded-lg p-4 mb-6 mt-4">
            <p className="text-sm text-slate-300 font-medium mb-1">Change deadline</p>
            <p className="text-sm text-slate-400">Thursday, 16 April 2026 at 14.00 WIB</p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Status</span>
              <div className="sm:col-span-2">
                <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded border border-emerald-500/30 mb-2 inline-block">
                  Approve
                </span>
                <p className="text-slate-300">
                  Your internship shift has been approved by the mentor. You&apos;re all set!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Class</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.class}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Day</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.day}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Time</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.time}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Location</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.location}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-slate-800 pb-3">
              <span className="font-semibold text-slate-400">Mentor</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.mentor}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-3">
              <span className="font-semibold text-slate-400">WhatsApp</span>
              <span className="sm:col-span-2 text-slate-200">: {currentSchedule.whatsapp}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-orange-400 text-sm">
              Pastikan pilihan shift Anda sudah benar sebelum disimpan.
            </p>
            <button
              type="button"
              onClick={handleOpenShiftModal}
              className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-md font-medium transition-colors shadow-lg shadow-orange-500/20 cursor-pointer"
            >
              Change Your Shift
            </button>
          </div>
        </AccordionSection>

        {/* Seksi B: Panduan dan tombol navigasi ke halaman jurnal harian */}
        <AccordionSection title="B. Daily Journal">
          <div className="mt-4">
            <p className="text-sm text-slate-300 mb-4">
              Please record your daily activities here. All tasks related to your Internship Shift, Project, and UE Committee must be logged regularly.
            </p>

            <p className="text-sm font-semibold text-white mb-2">How it works:</p>
            <ol className="list-decimal list-inside text-sm text-slate-400 space-y-1 mb-6 ml-2">
              <li>Select the activity category.</li>
              <li>Document your tasks and upload evidence (photos).</li>
              <li>Wait for your Mentor&apos;s approval/feedback.</li>
            </ol>

            <p className="text-sm text-red-400 mb-6 font-medium">
              Note: Only &quot;Approved&quot; journals contribute to your final score.
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsJournalOpen(true)}
                className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2.5 rounded-md font-medium transition-colors shadow-lg shadow-orange-500/20 cursor-pointer"
              >
                Go to Journal Page
              </button>
            </div>
          </div>
        </AccordionSection>

        {/* Seksi C: Pembagian kelompok Project Team dan panitia UE */}
        <AccordionSection title="C. Group Allocations">
          <div className="mt-4 space-y-8">
            {/* Sub-bagian Project Team */}
            <div>
              <h3 className="text-md font-bold text-white mb-4">Project Team</h3>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Team Name</span>
                  <span className="sm:col-span-2 text-slate-200">
                    : 3. 3D Game MBG Delivery (Marvel, Alifia)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Member</span>
                  <span className="sm:col-span-2">
                    : <a href="#" className="text-blue-400 hover:underline">Click Here</a>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Information</span>
                  <div className="sm:col-span-2 text-slate-300 leading-relaxed">
                    <p className="mb-2">
                      Selamat! Kamu telah lolos tahap Interview &amp; Microteaching dan memasuki Tahap 4 (Project).
                    </p>
                    <p className="mb-2">
                      Pada tahap ini, seluruh kegiatan project harus diselesaikan maksimal pada <strong>14 Juni</strong>. Setiap kelompok diwajibkan untuk melaksanakan minimal <strong>4 kali pertemuan/rapat</strong> selama proses berlangsung.
                    </p>
                    <p className="mb-2">
                      Pastikan kamu berpartisipasi aktif, menjaga kerja sama tim, dan mengatur waktu dengan baik. Informasi lebih lanjut akan disampaikan melalui grup.
                    </p>
                    <p>Tetap semangat dan berikan yang terbaik! 🚀</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-bagian UE Committee */}
            <div className="pt-6 border-t border-slate-800">
              <h3 className="text-md font-bold text-white mb-4">UE Committee (Upgrading Event)</h3>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Team Name</span>
                  <span className="sm:col-span-2 text-slate-200">: Group 3 (Dimas, Nayla)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Member</span>
                  <span className="sm:col-span-2">
                    : <a href="#" className="text-blue-400 hover:underline">Click Here</a>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="font-semibold text-slate-400">Information</span>
                  <div className="sm:col-span-2 text-slate-300 leading-relaxed">
                    <p className="mb-2">
                      Selamat! Kamu telah lolos tahap Interview &amp; Microteaching dan memasuki Tahap 4 (Upgrading Event).
                    </p>
                    <p className="mb-2">
                      Pada tahap ini, seluruh kegiatan Upgrading Event harus diselesaikan maksimal pada <strong>14 Juni</strong>. Setiap kelompok diwajibkan untuk melaksanakan minimal <strong>4 kali pertemuan/rapat</strong> selama proses berlangsung.
                    </p>
                    <p className="mb-2">
                      Pastikan kamu berpartisipasi aktif dan menjaga koordinasi yang baik dengan tim. Informasi lebih lanjut akan disampaikan melalui grup.
                    </p>
                    <p>Tetap semangat dan berikan yang terbaik! 🚀</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AccordionSection>

        {/* Seksi D: Status jadwal wawancara akhir */}
        <AccordionSection title="D. Final Interview">
          <div className="mt-4">
            <p className="text-sm text-slate-300">
              The schedule for the Final Interview has not been released yet. Please focus on completing your Internship and Project tasks first. We will notify you once the schedule is available.
            </p>
          </div>
        </AccordionSection>
      </main>

      {/* MODAL CHANGE SHIFT */}
      {isModalShiftOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h3 className="text-xl font-bold text-white">Change Internship Shift</h3>
              <button
                type="button"
                onClick={() => setIsModalShiftOpen(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm text-slate-400">
                Pilih kelas shift yang tersedia di bawah ini. Jadwal, ruangan, dan mentor akan menyesuaikan secara otomatis.
              </p>

              <div className="space-y-3">
                {AVAILABLE_SCHEDULES.map((schedule) => (
                  <label
                    key={schedule.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedScheduleId === schedule.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-slate-700 bg-slate-800/30 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="shift"
                      value={schedule.id}
                      checked={selectedScheduleId === schedule.id}
                      onChange={(e) => setSelectedScheduleId(e.target.value)}
                      className="mt-1 w-4 h-4 accent-orange-500 cursor-pointer"
                    />
                    <div>
                      <p className="text-white font-bold">{schedule.class}</p>
                      <p className="text-sm text-slate-400">
                        {schedule.day}, {schedule.time} &bull; {schedule.location}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Mentor: {schedule.mentor} ({schedule.whatsapp})
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-slate-800 bg-[#0B1120]/50">
              <button
                type="button"
                onClick={() => setIsModalShiftOpen(false)}
                className="px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveShift}
                disabled={!selectedScheduleId}
                className="px-5 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Save Shift
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
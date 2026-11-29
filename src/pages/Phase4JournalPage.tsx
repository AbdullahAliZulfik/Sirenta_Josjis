// Tambahkan import untuk halaman detail dan tipe datanya
import { ArrowLeft } from 'lucide-react';
import Phase4JournalDetailPage from './Phase4JournalDetailPage';
import type { JournalType } from './Phase4JournalDetailPage';import { useState } from 'react';

interface Phase4JournalPageProps {
  onBack: () => void;
}

export default function Phase4JournalPage({ onBack }: Phase4JournalPageProps) {
  // State untuk menyimpan tipe jurnal yang dipilih (null jika belum memilih)
  const [selectedJournal, setSelectedJournal] = useState<JournalType | null>(null);

  // Jika ada jurnal yang dipilih, tampilkan halaman detailnya
  if (selectedJournal) {
    return (
      <Phase4JournalDetailPage 
        type={selectedJournal} 
        onBack={() => setSelectedJournal(null)} // Kembali ke menu pilihan
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans pb-20">
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        
        {/* BREADCRUMB */}
        <div className="text-sm text-slate-500 flex gap-2 items-center">
          <span>Dashboard</span>
          <span>/</span>
          <span>Phase 4</span>
          <span>/</span>
          <span className="text-slate-300">Journal</span>
        </div>

        {/* HEADER INFO */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg">
          <h1 className="text-2xl font-bold text-white mb-2">Phase 4 - Internship, Project, Upgrading Event, & Final Interview</h1>
          <p className="text-slate-400 mb-6 text-sm">Demonstrate your teaching skills, technical mastery, and personality.</p>
          
          <div className="flex flex-wrap gap-3 text-xs">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
              Phase 4 - Internship, Project, Upgrading Event, & Final Interview
            </span>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
              Start: 7 Apr 2026, 15:00
            </span>
            <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-md">
              End: 14 Jun 2026, 23:59
            </span>
          </div>
        </div>

        {/* SUB-HEADER */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg mb-2">
          <h2 className="text-xl font-bold text-white mb-1">My Activity Journals</h2>
          <p className="text-sm text-slate-400">Select a category below to document your progress and view past submissions.</p>
        </div>

        {/* KARTU 1: INTERNSHIP */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg flex flex-col justify-between min-h-[200px]">
          <div>
            <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-3 py-1 rounded-md mb-4 font-medium">
              Internship Journal
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Weekly Shift Reports</h3>
            <p className="text-sm text-slate-400">Document your daily tasks, technical troubleshooting, and lab maintenance activities.</p>
          </div>
          <div className="flex justify-end mt-6">
            <button 
              onClick={() => setSelectedJournal('internship')}
              className="bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors shadow-lg shadow-orange-500/20"
            >
              Open Internship Journal
            </button>
          </div>
        </div>

        {/* KARTU 2: PROJECT */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg flex flex-col justify-between min-h-[200px]">
          <div>
            <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-3 py-1 rounded-md mb-4 font-medium">
              Project Journal
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Team Development Progress</h3>
            <p className="text-sm text-slate-400">Record milestones, coding updates, and contributions to your team's final project.</p>
          </div>
          <div className="flex justify-end mt-6">
            <button 
              onClick={() => setSelectedJournal('project')}
              className="bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors shadow-lg shadow-orange-500/20"
            >
              Open Project Journal
            </button>
          </div>
        </div>

        {/* KARTU 3: UE */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg flex flex-col justify-between min-h-[200px]">
          <div>
            <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-3 py-1 rounded-md mb-4 font-medium">
              UE Journal
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Upgrading Event Committee</h3>
            <p className="text-sm text-slate-400">Track your preparation tasks, meetings, and contributions to the event organization.</p>
          </div>
          <div className="flex justify-end mt-6">
            <button 
              onClick={() => setSelectedJournal('ue')}
              className="bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors shadow-lg shadow-orange-500/20"
            >
              Open UE Journal
            </button>
          </div>
        </div>

        {/* TOMBOL KEMBALI */}
        <div className="pt-4 flex justify-start">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} /> Back to Phase 4 Dashboard
          </button>
        </div>

      </main>
    </div>
  );
}
import { useState } from 'react';
import Phase2CbtPage from './Phase2CbtPage';

export default function Phase2Page() {
  // Alur state: false menampilkan halaman persiapan, true mengalihkan ke Phase2CbtPage
  const [isStarted, setIsStarted] = useState(false);

  // State countdown penutupan portal (saat ini masih nilai awal/dummy)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  // Alur render: jika sudah dimulai, langsung tampilkan halaman soal dan hentikan render bagian bawah
  if (isStarted) {
    return <Phase2CbtPage onFinish={() => setIsStarted(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans">
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-6">
        
        {/* Info ujian dan countdown */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-lg">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Phase 2 - Cbt</h2>
            <p className="text-slate-400 mb-6">Please review the assessment details below before starting.</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
                Phase 2 - Cbt
              </span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-md">
                Start: 14 Nov 2026, 00:00
              </span>
              <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-md">
                End: 15 Nov 2026, 23:00
              </span>
            </div>
          </div>
          
          {/* Countdown timer */}
          <div className="text-center md:text-right">
            <p className="text-sm text-slate-300 mb-3">The Computer Based Test portal will Close in:</p>
            <div className="flex items-center gap-3">
              {/* Loop tiap unit waktu dan padStart agar selalu minimal 2 digit */}
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="flex flex-col items-center">
                  <span className="text-2xl font-mono text-emerald-400 font-bold">
                    {String(value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-slate-500 uppercase mt-1">{unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ringkasan materi ujian */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg">
          <h3 className="inline-block text-lg font-semibold text-orange-500 mb-6 bg-orange-500/10 px-4 py-2 rounded-md">
            Assessment Overview
          </h3>
          
          <div className="space-y-4 max-w-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">General Knowledge</span>
              <span className="sm:col-span-2 text-slate-300">: Current events & basic technology insights.</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Logic & Reasoning</span>
              <span className="sm:col-span-2 text-slate-300">: Analytical thinking and pattern recognition.</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Technical</span>
              <span className="sm:col-span-2 text-slate-300">: Programming logic and syntax understanding.</span>
            </div>
          </div>
        </div>

        {/* Aturan ujian */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg">
          <h3 className="inline-block text-lg font-semibold text-orange-500 mb-6 bg-orange-500/10 px-4 py-2 rounded-md">
            Rules & Requirements
          </h3>
          
          <div className="space-y-4 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Single Attempt</span>
              <span className="sm:col-span-2 text-slate-300">: You only have one chance to take this test.</span>
            </div>
            {/* Aturan tambahan bisa diletakkan di sini */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Stable Connection</span>
              <span className="sm:col-span-2 text-slate-300">: Ensure your internet is reliable.</span>
            </div>
          </div>
        </div>

        {/* Tombol mulai ujian */}
        <div className="pt-4">
          <button 
            // Klik tombol mengubah isStarted jadi true -> trigger re-render -> masuk ke if (isStarted)
            onClick={() => setIsStarted(true)}
            className="w-full bg-[#a52a2a] hover:bg-slate-700 text-slate-300 font-medium py-4 rounded-lg border border-slate-700 transition-colors"
          >
            Start Assessment
          </button>
        </div>

      </main>
    </div>
  );
}
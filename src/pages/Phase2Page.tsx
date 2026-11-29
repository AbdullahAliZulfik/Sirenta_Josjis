import { useState } from 'react';
import Phase2CbtPage, { type CbtQuestion } from './Phase2CbtPage';

const CBT_QUESTIONS: CbtQuestion[] = [
  {
    id: 1,
    text: 'What does GPU stand for?',
    options: [
      { id: 'A', text: 'General Processing Utility' },
      { id: 'B', text: 'Graphical Program Unit' },
      { id: 'C', text: 'Graphics Processing Unit' },
      { id: 'D', text: 'Graphic Performance Unit' },
    ],
  },
  {
    id: 2,
    text: 'Which of the following is the correct way to declare a variable in JavaScript that cannot be reassigned?',
    options: [
      { id: 'A', text: 'var x = 10;' },
      { id: 'B', text: 'let x = 10;' },
      { id: 'C', text: 'const x = 10;' },
      { id: 'D', text: 'static x = 10;' },
    ],
  },
  {
    id: 3,
    text: 'In React, which hook is used to perform side effects?',
    options: [
      { id: 'A', text: 'useState' },
      { id: 'B', text: 'useContext' },
      { id: 'C', text: 'useEffect' },
      { id: 'D', text: 'useReducer' },
    ],
  },
  {
    id: 4,
    text: 'Which CSS property is used to change the text color of an element?',
    options: [
      { id: 'A', text: 'font-color' },
      { id: 'B', text: 'text-color' },
      { id: 'C', text: 'color' },
      { id: 'D', text: 'background-color' },
    ],
  },
  {
    id: 5,
    text: "What is the result of 5 + '5' in JavaScript?",
    options: [
      { id: 'A', text: '10' },
      { id: 'B', text: '55' },
      { id: 'C', text: 'Error' },
      { id: 'D', text: 'undefined' },
    ],
  },
];

const INITIAL_COUNTDOWN = {
  days: 0,
  hours: 0,
  mins: 0,
  secs: 0,
};

export default function Phase2Page() {
  // Alur state: false menampilkan halaman persiapan, true mengalihkan ke Phase2CbtPage
  const [isStarted, setIsStarted] = useState(false);

  // Alur render: jika sudah dimulai, langsung tampilkan halaman soal dan hentikan render bagian bawah
  if (isStarted) {
    return (
      <Phase2CbtPage
        onFinish={() => setIsStarted(false)}
        questions={CBT_QUESTIONS}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans">
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-6">
        {/* Info ujian dan countdown */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-lg">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Phase 2 - Cbt</h2>
            <p className="text-slate-400 mb-6">
              Please review the assessment details below before starting.
            </p>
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
            <p className="text-sm text-slate-300 mb-3">
              The Computer Based Test portal will Close in:
            </p>
            <div className="flex items-center gap-3">
              {Object.entries(INITIAL_COUNTDOWN).map(([unit, value]) => (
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
              <span className="sm:col-span-2 text-slate-300">
                : Current events &amp; basic technology insights.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Logic &amp; Reasoning</span>
              <span className="sm:col-span-2 text-slate-300">
                : Analytical thinking and pattern recognition.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Technical</span>
              <span className="sm:col-span-2 text-slate-300">
                : Programming logic and syntax understanding.
              </span>
            </div>
          </div>
        </div>

        {/* Aturan ujian */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg">
          <h3 className="inline-block text-lg font-semibold text-orange-500 mb-6 bg-orange-500/10 px-4 py-2 rounded-md">
            Rules &amp; Requirements
          </h3>

          <div className="space-y-4 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Single Attempt</span>
              <span className="sm:col-span-2 text-slate-300">
                : You only have one chance to take this test.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="font-semibold text-white">Stable Connection</span>
              <span className="sm:col-span-2 text-slate-300">
                : Ensure your internet is reliable.
              </span>
            </div>
          </div>
        </div>

        {/* Tombol mulai ujian */}
        <div className="pt-4">
          <button
            type="button"
            onClick={() => setIsStarted(true)}
            className="w-full bg-[#a52a2a] hover:bg-slate-700 text-slate-300 font-medium py-4 rounded-lg border border-slate-700 transition-colors cursor-pointer"
          >
            Start Assessment
          </button>
        </div>
      </main>
    </div>
  );
}
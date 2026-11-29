import { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle } from 'lucide-react';

// Data soal simulasi untuk kebutuhan tampilan dan pengujian
const dummyQuestions = [
  { id: 1, text: "Which of the following is the correct way to declare a variable in JavaScript that cannot be reassigned?", options: [{ id: 'A', text: 'var x = 10;' }, { id: 'B', text: 'let x = 10;' }, { id: 'C', text: 'const x = 10;' }, { id: 'D', text: 'static x = 10;' }] },
  { id: 2, text: "What does HTML stand for?", options: [{ id: 'A', text: 'Hyper Text Markup Language' }, { id: 'B', text: 'Home Tool Markup Language' }, { id: 'C', text: 'Hyperlinks and Text Markup Language' }, { id: 'D', text: 'High Text Machine Language' }] },
  { id: 3, text: "In React, which hook is used to perform side effects?", options: [{ id: 'A', text: 'useState' }, { id: 'B', text: 'useContext' }, { id: 'C', text: 'useEffect' }, { id: 'D', text: 'useReducer' }] },
  { id: 4, text: "Which CSS property is used to change the text color of an element?", options: [{ id: 'A', text: 'font-color' }, { id: 'B', text: 'text-color' }, { id: 'C', text: 'color' }, { id: 'D', text: 'background-color' }] },
  { id: 5, text: "What is the result of 5 + '5' in JavaScript?", options: [{ id: 'A', text: '10' }, { id: 'B', text: '55' }, { id: 'C', text: 'Error' }, { id: 'D', text: 'undefined' }] }
];

// Callback onFinish dipanggil saat waktu habis atau user menekan tombol submit di modal
interface Phase2CbtPageProps {
  onFinish: () => void;
}

export default function Phase2CbtPage({ onFinish }: Phase2CbtPageProps) {
  // Index soal yang sedang aktif ditampilkan
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Menyimpan jawaban user per ID soal
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  // Durasi dalam detik di konversi ke menit
  const [timeLeft, setTimeLeft] = useState(100); 
  
  // Mengontrol tampil/tidaknya modal konfirmasi sebelum menyelesaikan ujian
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);

  // Alur timer: kurangi sisa waktu tiap detik; jika mencapai 0, otomatis selesaikan ujian
  useEffect(() => {
    if (timeLeft <= 0) {
      onFinish(); 
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onFinish]);

  // Format sisa detik ke HH:MM:SS
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQuestion = dummyQuestions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestion.id];

  // Simpan pilihan jawaban untuk soal aktif
  const handleSelectAnswer = (optionId: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: optionId });
  };

  // Navigasi antar-soal (prev, next, dan lompat langsung ke index tertentu)
  const handlePrev = () => { if (currentQuestionIndex > 0) setCurrentQuestionIndex(currentQuestionIndex - 1); };
  const handleNext = () => { if (currentQuestionIndex < dummyQuestions.length - 1) setCurrentQuestionIndex(currentQuestionIndex + 1); };
  const handleJumpToQuestion = (index: number) => setCurrentQuestionIndex(index);

  // Alur submit manual: tutup modal lalu kembali ke halaman sebelumnya via onFinish
  const handleManualSubmit = () => {
    alert("Ujian Selesai! Jawaban Anda telah disimpan.");
    setShowConfirmFinish(false);
    onFinish();
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans flex flex-col">
      
      {/* Header ujian dan timer */}
      <header className="border-b border-slate-800 bg-[#111827] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold text-white">Phase 2 - CBT</h1>
          <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded text-xs font-mono">Technical Section</span>
        </div>
        
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-md border ${timeLeft < 300 ? 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse' : 'bg-orange-500/10 border-orange-500/20 text-orange-400'}`}>
          <Clock size={16} />
          <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-4 gap-6">
        
        {/* Area soal dan opsi jawaban */}
        <div className="flex-1 bg-[#111827] border border-slate-800 rounded-xl p-6 lg:p-8 flex flex-col shadow-lg">
          <div className="mb-6 pb-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">
              Question {currentQuestionIndex + 1} <span className="text-sm text-slate-500 font-normal"> / {dummyQuestions.length}</span>
            </h2>
            <span className="text-sm text-slate-400">Multiple Choice</span>
          </div>

          <div className="flex-1">
            <p className="text-slate-200 text-lg leading-relaxed mb-8">{currentQuestion.text}</p>
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswer === opt.id;
                return (
                  <label key={opt.id} className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${isSelected ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800 hover:border-slate-500'}`}>
                    <input type="radio" name={`question-${currentQuestion.id}`} checked={isSelected} onChange={() => handleSelectAnswer(opt.id)} className="w-5 h-5 accent-orange-500 cursor-pointer" />
                    <span className={`text-slate-200 ${isSelected ? 'font-medium' : ''}`}><span className="font-bold mr-2">{opt.id}.</span> {opt.text}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between items-center">
            <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <ChevronLeft size={18} /> Previous
            </button>
            <button onClick={handleNext} disabled={currentQuestionIndex === dummyQuestions.length - 1} className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none">
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Sidebar navigasi nomor soal */}
        <div className="w-full lg:w-80 bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg h-fit sticky top-24">
          <h3 className="text-white font-semibold mb-4">Question Navigation</h3>
          <div className="grid grid-cols-5 gap-2 mb-8">
            {dummyQuestions.map((q, index) => {
              const isAnswered = answers[q.id] !== undefined;
              const isActive = index === currentQuestionIndex;
              return (
                <button key={q.id} onClick={() => handleJumpToQuestion(index)} className={`h-10 rounded-md font-mono text-sm border transition-colors ${isActive ? 'bg-orange-600 border-orange-500 text-white font-bold shadow-lg shadow-orange-500/20' : isAnswered ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                  {index + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-2 text-xs text-slate-400 mb-6">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-orange-600"></div> Current Question</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-emerald-600/40 border border-emerald-500"></div> Answered</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-slate-800 border border-slate-600"></div> Unanswered</div>
          </div>
          <button onClick={() => setShowConfirmFinish(true)} className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-emerald-500/20">
            <CheckCircle2 size={20} /> Finish Test
          </button>
        </div>
      </div>

      {/* Modal konfirmasi akhir ujian */}
      {showConfirmFinish && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 text-orange-500 mb-4">
              <AlertTriangle size={28} />
              <h3 className="text-xl font-bold text-white">Finish Assessment?</h3>
            </div>
            <p className="text-slate-300 mb-6">
              Anda telah menjawab <strong className="text-white">{Object.keys(answers).length}</strong> dari <strong className="text-white">{dummyQuestions.length}</strong> soal. 
              Yakin ingin menyelesaikan ujian?
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowConfirmFinish(false)} className="px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors">
                Cancel
              </button>
              <button onClick={handleManualSubmit} className="px-5 py-2.5 rounded-md bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition-colors">
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
import { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle } from 'lucide-react';

export interface CbtQuestionOption {
  id: string;
  text: string;
}

export interface CbtQuestion {
  id: number;
  text: string;
  options: CbtQuestionOption[];
}

// Callback onFinish dipanggil saat waktu habis atau user menekan tombol submit di modal
interface Phase2CbtPageProps {
  onFinish: () => void;
  questions: CbtQuestion[];
}

export default function Phase2CbtPage({ onFinish, questions }: Phase2CbtPageProps) {
  // Index soal yang sedang aktif ditampilkan
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Menyimpan jawaban user per ID soal
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Durasi dalam detik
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

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans flex items-center justify-center p-6">
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 max-w-md w-full text-center space-y-4 shadow-lg">
          <h1 className="text-xl font-bold text-white">Phase 2 - CBT</h1>
          <p className="text-sm text-slate-400">Belum ada soal yang tersedia untuk ujian ini.</p>
          <button
            type="button"
            onClick={onFinish}
            className="px-5 py-2.5 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(currentQuestionIndex, questions.length - 1);
  const currentQuestion = questions[safeIndex];
  const selectedAnswer = answers[currentQuestion.id];

  // Simpan pilihan jawaban untuk soal aktif
  const handleSelectAnswer = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  // Navigasi antar-soal (prev, next, dan lompat langsung ke index tertentu)
  const handlePrev = () => {
    if (safeIndex > 0) setCurrentQuestionIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (safeIndex < questions.length - 1) setCurrentQuestionIndex(safeIndex + 1);
  };

  const handleJumpToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  // Alur submit manual: tutup modal lalu kembali ke halaman sebelumnya via onFinish
  const handleManualSubmit = () => {
    alert('Ujian Selesai! Jawaban Anda telah disimpan.');
    setShowConfirmFinish(false);
    onFinish();
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans flex flex-col">
      {/* Header ujian dan timer */}
      <header className="border-b border-slate-800 bg-[#111827] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold text-white">Phase 2 - CBT</h1>
          <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded text-xs font-mono">
            Technical Section
          </span>
        </div>

        <div
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md border ${
            timeLeft < 300
              ? 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse'
              : 'bg-orange-500/10 border-orange-500/20 text-orange-400'
          }`}
        >
          <Clock size={16} />
          <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-4 gap-6">
        {/* Area soal dan opsi jawaban */}
        <div className="flex-1 bg-[#111827] border border-slate-800 rounded-xl p-6 lg:p-8 flex flex-col shadow-lg">
          <div className="mb-6 pb-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">
              Question {safeIndex + 1}{' '}
              <span className="text-sm text-slate-500 font-normal"> / {questions.length}</span>
            </h2>
            <span className="text-sm text-slate-400">Multiple Choice</span>
          </div>

          <div className="flex-1">
            <p className="text-slate-200 text-lg leading-relaxed mb-8">{currentQuestion.text}</p>
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswer === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      checked={isSelected}
                      onChange={() => handleSelectAnswer(opt.id)}
                      className="w-5 h-5 accent-orange-500 cursor-pointer"
                    />
                    <span className={`text-slate-200 ${isSelected ? 'font-medium' : ''}`}>
                      <span className="font-bold mr-2">{opt.id}.</span> {opt.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between items-center">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeIndex === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={safeIndex === questions.length - 1}
              className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Sidebar navigasi nomor soal */}
        <div className="w-full lg:w-80 bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg h-fit sticky top-24">
          <h3 className="text-white font-semibold mb-4">Question Navigation</h3>
          <div className="grid grid-cols-5 gap-2 mb-8">
            {questions.map((q, index) => {
              const isAnswered = answers[q.id] !== undefined;
              const isActive = index === safeIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleJumpToQuestion(index)}
                  className={`h-10 rounded-md font-mono text-sm border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-orange-600 border-orange-500 text-white font-bold shadow-lg shadow-orange-500/20'
                      : isAnswered
                        ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-400'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-2 text-xs text-slate-400 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-orange-600" /> Current Question
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-600/40 border border-emerald-500" />{' '}
              Answered
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-slate-800 border border-slate-600" /> Unanswered
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirmFinish(true)}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-emerald-500/20 cursor-pointer"
          >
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
              Anda telah menjawab{' '}
              <strong className="text-white">{Object.keys(answers).length}</strong> dari{' '}
              <strong className="text-white">{questions.length}</strong> soal. Yakin ingin
              menyelesaikan ujian?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmFinish(false)}
                className="px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleManualSubmit}
                className="px-5 py-2.5 rounded-md bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition-colors cursor-pointer"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
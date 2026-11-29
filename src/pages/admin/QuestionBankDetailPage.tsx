import { useState } from 'react';
import { ArrowLeft, Upload, Ban, Edit, Trash2, CheckCircle2, X, ChevronDown, ChevronRight, AlertTriangle, Plus } from 'lucide-react';

// =========================================================================
// TIPE DATA
// =========================================================================
interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: string;
  text: string;
  points: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  options: QuestionOption[];
}

interface Category {
  id: string;
  name: string;
  weight: string;
  generation: string;
  questions: Question[];
}

interface QuestionBankDetailPageProps {
  collectionName: string;
  onBack: () => void;
}

export default function QuestionBankDetailPage({ collectionName, onBack }: QuestionBankDetailPageProps) {
  // =========================================================================
  // STATE DATA (Sekarang bisa di-update)
  // =========================================================================
  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Pengetahuan Umum',
      weight: '30%',
      generation: '-',
      questions: [
        {
          id: 'q1', text: 'What does GPU stand for?', points: 5, difficulty: 'Easy',
          options: [
            { id: '1', text: 'General Processing Utility', isCorrect: false },
            { id: '2', text: 'Graphical Program Unit', isCorrect: false },
            { id: '3', text: 'Graphics Processing Unit', isCorrect: true },
            { id: '4', text: 'Graphic Performance Unit', isCorrect: false },
          ]
        },
      ]
    },
  ]);

  // State Accordion
  const [expandedCategory, setExpandedCategory] = useState<string | null>('1');

  // State Modal & Popover
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isDeactivatePopoverOpen, setIsDeactivatePopoverOpen] = useState(false);
  const [isEditQuestionModalOpen, setIsEditQuestionModalOpen] = useState(false);
  const [isCreateQuestionModalOpen, setIsCreateQuestionModalOpen] = useState(false);
  const [isEditCategoryModalOpen, setIsEditCategoryModalOpen] = useState(false);
  
  // State Target ID (Untuk Edit/Delete/Create)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  // =========================================================================
  // STATE FORM (Untuk menangkap inputan user)
  // =========================================================================
  const [categoryForm, setCategoryForm] = useState({ name: '', weight: '', generation: '' });
  const [questionForm, setQuestionForm] = useState({ text: '', options: ['', '', '', ''] });

  // =========================================================================
  // HANDLER: CREATE CATEGORY
  // =========================================================================
  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name || !categoryForm.weight) return alert('Name dan Weight wajib diisi!');

    const newCategory: Category = {
      id: Date.now().toString(),
      name: categoryForm.name,
      weight: `${categoryForm.weight}%`,
      generation: categoryForm.generation || '-',
      questions: []
    };

    setCategories([...categories, newCategory]);
    setIsCategoryModalOpen(false);
    setCategoryForm({ name: '', weight: '', generation: '' });
  };

  // =========================================================================
  // HANDLER: CREATE QUESTION
  // =========================================================================
  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionForm.text) return alert('Pertanyaan wajib diisi!');
    if (!activeCategoryId) return;

    const newQuestion: Question = {
      id: Date.now().toString(),
      text: questionForm.text,
      points: 5,
      difficulty: 'Easy',
      options: questionForm.options.map((opt, idx) => ({
        id: (idx + 1).toString(),
        text: opt || `Option ${idx + 1}`,
        isCorrect: idx === 0 // Default jawaban benar opsi pertama
      }))
    };

    setCategories(prev => prev.map(cat => 
      cat.id === activeCategoryId 
        ? { ...cat, questions: [...cat.questions, newQuestion] } 
        : cat
    ));

    setIsCreateQuestionModalOpen(false);
    setQuestionForm({ text: '', options: ['', '', '', ''] });
  };

  // =========================================================================
  // HANDLER: EDIT CATEGORY
  // =========================================================================
  const handleOpenEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryForm({ 
      name: category.name, 
      weight: category.weight.replace('%', ''), 
      generation: category.generation === '-' ? '' : category.generation 
    });
    setIsEditCategoryModalOpen(true);
  };

  const handleSaveEditCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;

    setCategories(prev => prev.map(cat => 
      cat.id === editingCategory.id 
        ? { ...cat, name: categoryForm.name, weight: `${categoryForm.weight}%`, generation: categoryForm.generation || '-' } 
        : cat
    ));
    setIsEditCategoryModalOpen(false);
  };

  // =========================================================================
  // HANDLER: DELETE CATEGORY
  // =========================================================================
  const handleDeleteCategory = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini beserta seluruh soalnya?')) {
      setCategories(prev => prev.filter(cat => cat.id !== id));
    }
  };

  return (
    <div className="space-y-6 relative">
      
      {/* HEADER */}
      <div>
        <div className="text-sm text-slate-500 mb-2 flex gap-2">
          <span className="cursor-pointer hover:text-white" onClick={onBack}>Dashboard</span> / 
          <span className="cursor-pointer hover:text-white" onClick={onBack}>Question Bank</span> / 
          <span className="text-slate-300">{collectionName}</span>
        </div>
        
        <div className="flex justify-between items-start mt-4">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-md text-slate-300">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-bold text-white">{collectionName}</h1>
          </div>

          <div className="flex gap-3 relative">
            <button onClick={() => setIsImportModalOpen(true)} className="flex items-center gap-2 px-4 py-2 border border-slate-600 text-slate-300 rounded-md hover:bg-slate-800 transition-colors text-sm font-medium">
              <Upload size={16} /> Import Questions
            </button>
            
            <div className="relative">
              <button onClick={() => setIsDeactivatePopoverOpen(!isDeactivatePopoverOpen)} className="flex items-center gap-2 px-4 py-2 border border-red-500/50 text-red-400 rounded-md hover:bg-red-500/10 transition-colors text-sm font-medium">
                <Ban size={16} /> Deactivate
              </button>
              {isDeactivatePopoverOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-[#1E293B] border border-slate-700 rounded-xl shadow-2xl p-5 z-50">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertTriangle className="text-yellow-500 shrink-0" size={24} />
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Deactivate Question Bank</h3>
                      <p className="text-sm text-slate-300">Are you sure you want to deactivate this question bank manually?</p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setIsDeactivatePopoverOpen(false)} className="px-3 py-1.5 text-sm border border-slate-600 text-slate-300 rounded hover:bg-slate-700">Cancel</button>
                    <button onClick={() => { alert('Deactivated'); setIsDeactivatePopoverOpen(false); }} className="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded font-medium">Yes, Deactivate</button>
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => setIsCategoryModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-md transition-colors text-sm font-medium shadow-lg shadow-orange-500/20">
              Create New Category
            </button>
          </div>
        </div>
      </div>

      {/* INFORMATION TABLE */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-lg font-bold text-white mb-4">Information</h2>
        <div className="border border-slate-700 rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 text-sm">
          <div className="flex border-b border-slate-700"><div className="w-1/3 p-4 bg-[#1E293B]/50 text-slate-400">Start Time</div><div className="w-2/3 p-4 text-white">01 Apr 2026, 06:30</div></div>
          <div className="flex border-b border-slate-700 md:border-l border-slate-700"><div className="w-1/3 p-4 bg-[#1E293B]/50 text-slate-400">End Time</div><div className="w-2/3 p-4 text-white">01 Apr 2026, 06:59</div></div>
          <div className="flex border-b border-slate-700"><div className="w-1/3 p-4 bg-[#1E293B]/50 text-slate-400">Min Score</div><div className="w-2/3 p-4 text-white">0</div></div>
          <div className="flex border-b border-slate-700 md:border-l border-slate-700"><div className="w-1/3 p-4 bg-[#1E293B]/50 text-slate-400">Max Score</div><div className="w-2/3 p-4 text-white">0</div></div>
          <div className="flex md:col-span-2"><div className="w-1/6 p-4 bg-[#1E293B]/50 text-slate-400">Status</div><div className="w-5/6 p-4"><span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded text-xs border border-emerald-500/30 font-medium">Active</span></div></div>
        </div>
      </div>

      {/* CATEGORY LIST (ACCORDION) */}
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.id} className="bg-[#111827] border border-slate-800 rounded-xl shadow-lg overflow-hidden">
            <button onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)} className="w-full flex items-center justify-between p-5 bg-[#111827] hover:bg-slate-800/50 transition-colors text-left">
              <div className="flex items-center gap-3">
                <div className="text-slate-400">{expandedCategory === category.id ? <ChevronDown size={20} /> : <ChevronRight size={20} />}</div>
                <h2 className="text-lg font-bold text-white">{category.name} <span className="text-slate-400 font-normal">({category.questions.length} questions)</span></h2>
              </div>
            </button>

            {expandedCategory === category.id && (
              <div className="border-t border-slate-800">
                {/* Metadata Tabel */}
                <div className="p-5 border-b border-slate-800">
                  <div className="border border-slate-700 rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 text-sm">
                    <div className="flex border-b border-slate-700"><div className="w-1/3 p-3 bg-[#1E293B]/50 text-slate-400">Weight</div><div className="w-2/3 p-3 text-white">{category.weight}</div></div>
                    <div className="flex border-b border-slate-700 md:border-l border-slate-700"><div className="w-1/3 p-3 bg-[#1E293B]/50 text-slate-400">Generation</div><div className="w-2/3 p-3 text-white">{category.generation}</div></div>
                  </div>
                </div>

                {/* List Soal */}
                <div className="p-5 space-y-6">
                  <h3 className="text-center text-white font-semibold mb-4">Questions</h3>
                  {category.questions.length === 0 ? (
                    <p className="text-center text-slate-500 py-4">Belum ada soal di kategori ini.</p>
                  ) : (
                    category.questions.map((q, qIndex) => (
                      <div key={q.id} className="border-b border-slate-800 pb-6 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-start gap-3">
                            <div className="bg-[#1E293B] text-blue-400 text-xs px-2.5 py-1 rounded border border-blue-500/20 mt-0.5 shrink-0">{qIndex + 1}</div>
                            <div>
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <p className="text-white text-base">{q.text}</p>
                                <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-xs border border-emerald-500/20 font-medium">{q.points} pts</span>
                                <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded text-xs border border-blue-500/20 font-medium">{q.difficulty}</span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {q.options.map((opt) => (
                                  <div key={opt.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-sm ${opt.isCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-[#1E293B] border-slate-700 text-slate-300'}`}>
                                    {opt.isCorrect && <CheckCircle2 size={14} />} {opt.text}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button onClick={() => { setEditingQuestion(q); setIsEditQuestionModalOpen(true); }} className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors shadow-lg shadow-orange-500/20"><Edit size={16} /></button>
                            <button onClick={() => alert('Fitur hapus soal belum diimplementasikan di demo ini')} className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors shadow-lg shadow-red-500/20"><Trash2 size={16} /></button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* CATEGORY FOOTER ACTION BAR */}
                <div className="p-5 bg-[#1E293B]/30 border-t border-slate-800 flex flex-wrap gap-3">
                  <button onClick={() => { setActiveCategoryId(category.id); setIsCreateQuestionModalOpen(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-md text-sm font-medium transition-colors shadow-lg shadow-orange-500/20">
                    <Plus size={16} /> Add Question
                  </button>
                  <button onClick={() => handleOpenEditCategory(category)} className="flex items-center gap-2 px-5 py-2.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500/20 rounded-md text-sm font-medium transition-colors">
                    <Edit size={16} /> Edit Category
                  </button>
                  <button onClick={() => handleDeleteCategory(category.id)} className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-md text-sm font-medium transition-colors">
                    <Trash2 size={16} /> Delete Category
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* MODAL CREATE CATEGORY */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Create Category</h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Name</label>
                <input type="text" value={categoryForm.name} onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})} placeholder="e.g. coding" required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Weight</label>
                <input type="number" value={categoryForm.weight} onChange={(e) => setCategoryForm({...categoryForm, weight: e.target.value})} placeholder="e.g. 30" required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Generation</label>
                <input type="text" value={categoryForm.generation} onChange={(e) => setCategoryForm({...categoryForm, generation: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button type="button" onClick={() => setIsCategoryModalOpen(false)} className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 text-sm">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CREATE QUESTION */}
      {isCreateQuestionModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Create Question</h3>
              <button onClick={() => setIsCreateQuestionModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateQuestion} className="p-6 overflow-y-auto custom-scrollbar space-y-5">
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Question</label>
                <textarea rows={4} value={questionForm.text} onChange={(e) => setQuestionForm({...questionForm, text: e.target.value})} placeholder="e.g., what is the result of 2 + 2?" required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 resize-none" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm text-slate-300">Answer Options</label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Text Area Mode</span>
                    <div className="w-8 h-4 bg-orange-500 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div></div>
                  </div>
                </div>
                <div className="space-y-3">
                  {questionForm.options.map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-slate-400 text-sm w-4">{idx + 1}.</span>
                      <input type="text" value={opt} onChange={(e) => { const newOpts = [...questionForm.options]; newOpts[idx] = e.target.value; setQuestionForm({...questionForm, options: newOpts}); }} placeholder={`Option ${idx + 1}`} className="flex-1 bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500" />
                      <button type="button" onClick={() => { const newOpts = questionForm.options.filter((_, i) => i !== idx); setQuestionForm({...questionForm, options: newOpts}); }} className="p-1.5 border border-slate-600 text-slate-400 rounded-full hover:bg-slate-800 hover:text-red-400"><X size={14} /></button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button type="button" onClick={() => setIsCreateQuestionModalOpen(false)} className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 text-sm">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT CATEGORY */}
      {isEditCategoryModalOpen && editingCategory && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Edit Category {editingCategory.name}</h3>
              <button onClick={() => setIsEditCategoryModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveEditCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Name</label>
                <input type="text" value={categoryForm.name} onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Weight</label>
                <input type="number" value={categoryForm.weight} onChange={(e) => setCategoryForm({...categoryForm, weight: e.target.value})} required className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Generation</label>
                <input type="text" value={categoryForm.generation} onChange={(e) => setCategoryForm({...categoryForm, generation: e.target.value})} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500" />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button type="button" onClick={() => setIsEditCategoryModalOpen(false)} className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 text-sm">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL IMPORT QUESTIONS (Tetap UI) */}
      {isImportModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Import Questions</h3>
              <button onClick={() => setIsImportModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-8 relative">
                <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-700 -z-10"></div>
                {['Select Collection', 'Select Questions', 'Select Target Category'].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-[#111827] px-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${idx === 0 ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-400'}`}>{idx + 1}</div>
                    <span className={`text-sm ${idx === 0 ? 'text-white font-medium' : 'text-slate-400'}`}>{step}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <label className="block text-sm text-slate-300">Select source collection:</label>
                <div className="relative">
                  <select className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-slate-400 appearance-none focus:outline-none focus:border-orange-500"><option value="">Choose a collection...</option></select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
                </div>
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                  <p className="text-sm">No other collections available</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-slate-800">
              <button onClick={() => setIsImportModalOpen(false)} className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 text-sm">Cancel</button>
              <button disabled className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium text-sm opacity-50 cursor-not-allowed">Next</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDIT QUESTION (Tetap UI) */}
      {isEditQuestionModalOpen && editingQuestion && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Edit Question</h3>
              <button onClick={() => setIsEditQuestionModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar space-y-5">
              <div>
                <label className="block text-sm text-slate-300 mb-2"><span className="text-red-500 mr-1">*</span> Question</label>
                <textarea rows={4} defaultValue={editingQuestion.text} className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 resize-none" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm text-slate-300">Answer Options</label>
                  <div className="flex items-center gap-2"><span className="text-xs text-slate-400">Text Area Mode</span><div className="w-8 h-4 bg-orange-500 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div></div></div>
                </div>
                <div className="space-y-3">
                  {editingQuestion.options.map((opt, idx) => (
                    <div key={opt.id} className="flex items-center gap-3">
                      <span className="text-slate-400 text-sm w-4">{idx + 1}.</span>
                      <input type="text" defaultValue={opt.text} className={`flex-1 bg-[#0B1120] border rounded-md px-4 py-2 text-sm text-white focus:outline-none ${opt.isCorrect ? 'border-orange-500' : 'border-slate-700'}`} />
                      <button className="p-1.5 border border-slate-600 text-slate-400 rounded-full hover:bg-slate-800 hover:text-red-400"><X size={14} /></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-slate-800">
              <button onClick={() => setIsEditQuestionModalOpen(false)} className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 text-sm">Cancel</button>
              <button className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 text-sm">Save Changes</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, Trash2, Edit, Plus, X } from 'lucide-react';

export type JournalType = 'internship' | 'project' | 'ue';

interface Phase4JournalDetailPageProps {
  type: JournalType;
  onBack: () => void;
}

// Tipe data untuk Jurnal
interface JournalEntry {
  id: number;
  title: string;
  date: string;
  content: string;
  driveLink: string;
  status: 'Approved' | 'Pending' | 'Rejected';
}

export default function Phase4JournalDetailPage({ type, onBack }: Phase4JournalDetailPageProps) {
  // =========================================================================
  // STATE MANAGEMENT
  // =========================================================================

  // State untuk Modal Create/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State untuk menyimpan jurnal (Dummy data awal disesuaikan dengan tipe)
  const [journals, setJournals] = useState<JournalEntry[]>([
    {
      id: 1,
      title:
        type === 'internship'
          ? 'Weekly Report #1'
          : type === 'project'
            ? 'General meeting #4'
            : 'Committee Meeting #1',
      date: 'May 29, 2026',
      content:
        "improve level 1 until 3 because team found bug some point level impact can't playing and road distant",
      driveLink: 'https://drive.google.com/file/d/1a3yOvo0sVMHeVjVavAK3L3gr1v9h_Isr/view?usp=sharing',
      status: 'Approved',
    },
  ]);

  // State untuk Form Input
  const [formData, setFormData] = useState({ title: '', date: '', content: '', driveLink: '' });

  // State untuk Accordion (jurnal mana yang sedang terbuka)
  const [openAccordion, setOpenAccordion] = useState<number | null>(1);

  // =========================================================================
  // KONFIGURASI DINAMIS (Berdasarkan tipe)
  // =========================================================================
  const config = {
    internship: {
      breadcrumb: 'Internship Journal',
      title: 'Internship Journals',
      subtitle: 'A history of your submitted journals and mentor feedback.',
      groupName: 'System Operasi R',
    },
    project: {
      breadcrumb: 'Project Journal',
      title: 'Project Journals',
      subtitle:
        'Document your coding milestones, feature updates, and contributions to the team project.',
      groupName: '3. 3D Game MBG Delivery (Marvel, Alifia)',
    },
    ue: {
      breadcrumb: 'UE Journal',
      title: 'UE Journals',
      subtitle: 'Record your committee tasks, meeting results, and event preparation progress.',
      groupName: 'Group 3 (Dimas, Nayla)',
    },
  };

  const data = config[type];

  // =========================================================================
  // FUNGSI HANDLER
  // =========================================================================

  const handleCreateJournal = (e: React.FormEvent) => {
    e.preventDefault();
    const newJournal: JournalEntry = {
      id: Date.now(),
      title: formData.title,
      date:
        formData.date ||
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      content: formData.content,
      driveLink: formData.driveLink,
      status: 'Pending',
    };

    setJournals([newJournal, ...journals]);
    setIsModalOpen(false);
    setFormData({ title: '', date: '', content: '', driveLink: '' });
    setOpenAccordion(newJournal.id);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus jurnal ini?')) {
      setJournals(journals.filter((j) => j.id !== id));
    }
  };

  const toggleAccordion = (id: number) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  // =========================================================================
  // RENDER UI
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans pb-20">
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* BREADCRUMB */}
        <div className="text-sm text-slate-500 flex gap-2 items-center">
          <span>Dashboard</span> <span>/</span> <span>Phase 4</span> <span>/</span>{' '}
          <span>Journal</span> <span>/</span>{' '}
          <span className="text-slate-300">{data.breadcrumb}</span>
        </div>

        {/* HEADER INFO */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg">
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

        {/* SUB-HEADER */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-8 shadow-lg mb-2">
          <h2 className="text-xl font-bold text-white mb-1">{data.title}</h2>
          <p className="text-sm text-slate-400">{data.subtitle}</p>
        </div>

        {/* ========================================================= */}
        {/* TOMBOL CREATE DIPINDAHKAN KE SINI (ATAS LIST)             */}
        {/* ========================================================= */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-slate-800 border border-slate-600 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors text-sm font-medium"
          >
            <Plus size={16} /> Create New Journal
          </button>
        </div>

        {/* LIST JURNAL (ACCORDION) */}
        <div className="space-y-4">
          {journals.map((journal) => (
            <div
              key={journal.id}
              className="bg-[#111827] border border-slate-800 rounded-xl shadow-lg overflow-hidden"
            >
              {/* HEADER ACCORDION */}
              <div
                className="p-6 cursor-pointer hover:bg-slate-800/30 transition-colors"
                onClick={() => toggleAccordion(journal.id)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{journal.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <span>{journal.date}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="text-emerald-400 cursor-pointer hover:underline"
                      >
                        Check Note
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs px-3 py-1 rounded border font-medium ${
                        journal.status === 'Approved'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : journal.status === 'Pending'
                            ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}
                    >
                      {journal.status}
                    </span>
                    {openAccordion === journal.id ? (
                      <ChevronUp size={20} className="text-slate-400" />
                    ) : (
                      <ChevronDown size={20} className="text-slate-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* ISI ACCORDION */}
              {openAccordion === journal.id && (
                <div className="p-6 pt-0 border-t border-slate-800/50">
                  <p className="text-slate-300 text-sm mb-4 mt-4 leading-relaxed">
                    {journal.content}
                  </p>

                  <div className="mb-6">
                    <p className="text-sm font-semibold text-white mb-1">
                      Documentation Link (Google Drive):
                    </p>
                    <a
                      href={journal.driveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 text-sm break-all hover:underline"
                    >
                      {journal.driveLink}
                    </a>
                  </div>

                  {/* TOMBOL EDIT & HAPUS */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-800/50">
                    <button
                      type="button"
                      className="flex items-center gap-2 px-4 py-2 rounded-md border border-slate-700 text-slate-400 hover:bg-slate-800 transition-colors text-sm"
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(journal.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-md border border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors text-sm"
                    >
                      <Trash2 size={16} /> Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* JIKA BELUM ADA JURNAL */}
          {journals.length === 0 && (
            <div className="text-center py-12 bg-[#111827] border border-slate-800 rounded-xl">
              <p className="text-slate-500">Belum ada jurnal yang dibuat.</p>
            </div>
          )}
        </div>

        {/* TOMBOL KEMBALI (TETAP DI BAWAH) */}
        <div className="pt-8 flex justify-start border-t border-slate-800 mt-8">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} /> Back to Journal Selection
          </button>
        </div>
      </main>

      {/* ========================================================= */}
      {/* MODAL FORM CREATE NEW JOURNAL                             */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden">
            {/* Header Modal */}
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h3 className="text-xl font-bold text-white">Create New Journal</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form Modal */}
            <form onSubmit={handleCreateJournal} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Journal Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g. General Meeting #5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Activity Content
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 resize-none"
                  placeholder="Describe your activities..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Documentation Link (Google Drive)
                </label>
                <input
                  type="url"
                  required
                  value={formData.driveLink}
                  onChange={(e) => setFormData({ ...formData, driveLink: e.target.value })}
                  className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                  placeholder="https://drive.google.com/..."
                />
              </div>

              {/* Tombol Aksi Modal */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20"
                >
                  Submit Journal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Search, Eye, Edit, Trash2, Plus, X } from 'lucide-react';
import QuestionBankDetailPage from './QuestionBankDetailPage';

interface QuestionCollection {
  id: string;
  name: string;
}

const initialCollections: QuestionCollection[] = [
  { id: '1', name: 'Test Collection' },
];

export default function QuestionBankPage() {
  const [collections, setCollections] = useState<QuestionCollection[]>(initialCollections);
  const [searchQuery, setSearchQuery] = useState('');

  // State untuk menyimpan nama koleksi yang detailnya sedang dibuka
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

  // State untuk Modal Create / Edit Collection
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [collectionNameInput, setCollectionNameInput] = useState('');

  // State untuk Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, pageSize]);

  if (selectedCollection) {
    return (
      <QuestionBankDetailPage
        collectionName={selectedCollection}
        onBack={() => setSelectedCollection(null)}
      />
    );
  }

  const handleOpenCreate = () => {
    setModalMode('create');
    setEditingId(null);
    setCollectionNameInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: QuestionCollection) => {
    setModalMode('edit');
    setEditingId(item.id);
    setCollectionNameInput(item.name);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus koleksi "${name}"?`)) {
      setCollections((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleSubmitModal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = collectionNameInput.trim();
    if (!trimmedName) return;

    if (modalMode === 'create') {
      const newItem: QuestionCollection = {
        id: Date.now().toString(),
        name: trimmedName,
      };
      setCollections((prev) => [...prev, newItem]);
    } else if (modalMode === 'edit' && editingId) {
      setCollections((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, name: trimmedName } : item
        )
      );
    }

    setIsModalOpen(false);
    setCollectionNameInput('');
    setEditingId(null);
  };

  const filteredCollections = collections.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const totalItems = filteredCollections.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const paginatedCollections = filteredCollections.slice(
    startIndex,
    startIndex + pageSize
  );

  const rangeStart = totalItems === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + pageSize, totalItems);

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Header */}
      <div>
        <div className="text-sm text-slate-500 mb-2">Dashboard / Question Bank</div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Question Bank</h1>
            <p className="text-slate-400">Manage question bank collections here.</p>
          </div>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors shadow-lg shadow-orange-500/20 cursor-pointer"
          >
            <Plus size={18} /> Create Collection
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative w-72">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          size={18}
        />
        <input
          type="text"
          placeholder="Search by collection na..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#0B1120] border border-slate-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* Table */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1E293B] text-slate-300 border-b border-slate-700">
            <tr>
              <th className="px-6 py-4 font-semibold w-20">No</th>
              <th className="px-6 py-4 font-semibold">Collection</th>
              <th className="px-6 py-4 font-semibold text-center w-44">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {paginatedCollections.map((item, idx) => (
              <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 text-slate-400">{startIndex + idx + 1}</td>
                <td className="px-6 py-4 text-white">
                  <button
                    type="button"
                    onClick={() => setSelectedCollection(item.name)}
                    className="hover:text-orange-500 transition-colors font-medium text-left cursor-pointer"
                  >
                    {item.name}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCollection(item.name)}
                      className="p-1.5 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors cursor-pointer"
                      title="View Questions"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(item)}
                      className="p-1.5 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors cursor-pointer"
                      title="Edit Collection"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.name)}
                      className="p-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors cursor-pointer"
                      title="Delete Collection"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {paginatedCollections.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                  No collections found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        <div className="px-6 py-4 flex justify-end items-center gap-4 text-sm text-slate-400 border-t border-slate-800">
          <span>
            {rangeStart}-{rangeEnd} of {totalItems} items
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage <= 1}
              className="px-3 py-1 border border-slate-700 rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              &lt;
            </button>
            <button
              type="button"
              className="px-3 py-1 border border-orange-500 text-orange-500 rounded bg-orange-500/10"
            >
              {safeCurrentPage}
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage >= totalPages}
              className="px-3 py-1 border border-slate-700 rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              &gt;
            </button>
          </div>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="bg-[#0B1120] border border-slate-700 rounded px-2 py-1 text-slate-300 outline-none focus:border-orange-500 cursor-pointer"
          >
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>
      </div>

      {/* Modal Create / Edit Collection */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">
                {modalMode === 'create' ? 'Create Collection' : 'Edit Collection'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <span className="text-red-500 mr-1">*</span> Collection Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Basic Programming CBT"
                  value={collectionNameInput}
                  onChange={(e) => setCollectionNameInput(e.target.value)}
                  className="w-full bg-[#0B1120] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-500/20 text-sm cursor-pointer"
                >
                  {modalMode === 'create' ? 'Submit' : 'Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
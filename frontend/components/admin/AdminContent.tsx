import React, { useState } from 'react';
import { LibraryItem } from '../../types';
import { Plus, Edit2, Trash2, X, ExternalLink } from 'lucide-react';

interface AdminContentProps {
  libraryItems: LibraryItem[];
  onUpdateLibrary: (items: LibraryItem[]) => void;
}

const AdminContent: React.FC<AdminContentProps> = ({ libraryItems, onUpdateLibrary }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingStep] = useState<LibraryItem | null>(null);

  // Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'Cultura' | 'Benefícios' | 'Estrutura' | 'Negócio' | 'Geral'>('Cultura');
  const [type, setType] = useState<'video' | 'pdf' | 'link'>('video');
  const [url, setUrl] = useState('');

  const handleOpenAddModal = () => {
    setEditingStep(null);
    setTitle('');
    setDescription('');
    setCategory('Cultura');
    setType('video');
    setUrl('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: LibraryItem) => {
    setEditingStep(item);
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category);
    setType(item.type);
    setUrl(item.url);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingItem) {
      const updated = libraryItems.map(item => 
        item.id === editingItem.id 
          ? { ...item, title, description, category, type, url }
          : item
      );
      onUpdateLibrary(updated);
    } else {
      const newItem: LibraryItem = {
        id: Date.now().toString(),
        title,
        description,
        category,
        type,
        url,
        thumbnail: `https://picsum.photos/seed/${Date.now()}/400/250`
      };
      onUpdateLibrary([...libraryItems, newItem]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este conteúdo da biblioteca?')) {
      const updated = libraryItems.filter(item => item.id !== id);
      onUpdateLibrary(updated);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-brand-slate-700 pb-4">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white">Gestão de Conteúdos</h3>
        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center space-x-1.5 shadow-sm"
        >
          <Plus size={16} />
          <span>Novo Conteúdo</span>
        </button>
      </div>

      {/* Content List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {libraryItems.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-brand-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-brand-slate-700 flex flex-col justify-between"
          >
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <span className="px-2.5 py-1 bg-brand-light/20 text-brand-dark dark:text-brand-accent text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {item.type}
                </span>
              </div>
              <h4 className="font-bold text-base text-slate-800 dark:text-white mb-2 line-clamp-1">{item.title}</h4>
              <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 line-clamp-2 leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 border-t border-slate-100 dark:border-brand-slate-700 flex justify-between items-center">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-brand-dark dark:text-brand-accent flex items-center space-x-1 hover:underline"
              >
                <span>Visualizar</span>
                <ExternalLink size={12} />
              </a>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleOpenEditModal(item)}
                  className="p-2 text-slate-500 hover:text-brand-dark dark:hover:text-brand-accent hover:bg-slate-100 dark:hover:bg-brand-slate-800 rounded-xl transition-colors"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-brand-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 border border-slate-100 dark:border-brand-slate-700">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-brand-slate-700 bg-slate-50 dark:bg-brand-slate-900">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                {editingItem ? 'Editar Conteúdo' : 'Adicionar Novo Conteúdo'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-brand-slate-700 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Título</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Código de Conduta e Ética"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Descrição</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Nossas diretrizes para garantir um ambiente..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Categoria</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  >
                    <option value="Cultura">Cultura</option>
                    <option value="Benefícios">Benefícios</option>
                    <option value="Estrutura">Estrutura</option>
                    <option value="Negócio">Negócio</option>
                    <option value="Geral">Geral</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Tipo</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  >
                    <option value="video">Vídeo</option>
                    <option value="pdf">PDF</option>
                    <option value="link">Link Externo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">URL do Conteúdo</label>
                <input
                  type="text"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: https://brasiltecpar.com.br/documento.pdf"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-brand-slate-700 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-brand-slate-700 hover:bg-slate-200 dark:hover:bg-brand-slate-600 text-slate-700 dark:text-white font-semibold rounded-xl transition-colors text-xs sm:text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl transition-colors text-xs sm:text-sm"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContent;
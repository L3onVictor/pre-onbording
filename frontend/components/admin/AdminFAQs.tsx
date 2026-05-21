import React, { useState } from 'react';
import { FAQItem } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

interface AdminFAQsProps {
  faqItems: FAQItem[];
  onUpdateFAQs: (items: FAQItem[]) => void;
}

const AdminFAQs: React.FC<AdminFAQsProps> = ({ faqItems, onUpdateFAQs }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingStep] = useState<FAQItem | null>(null);

  // Form States
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('');

  const handleOpenAddModal = () => {
    setEditingStep(null);
    setQuestion('');
    setAnswer('');
    setCategory('Primeiro Dia');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: FAQItem) => {
    setEditingStep(item);
    setQuestion(item.question);
    setAnswer(item.answer);
    setCategory(item.category);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingItem) {
      const updated = faqItems.map(item => 
        item.id === editingItem.id 
          ? { ...item, question, answer, category }
          : item
      );
      onUpdateFAQs(updated);
    } else {
      const newItem: FAQItem = {
        id: Date.now().toString(),
        question,
        answer,
        category
      };
      onUpdateFAQs([...faqItems, newItem]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta pergunta frequente?')) {
      const updated = faqItems.filter(item => item.id !== id);
      onUpdateFAQs(updated);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-brand-slate-700 pb-4">
        <h3 className="font-bold text-lg text-slate-800 dark:text-white">Gestão de FAQs</h3>
        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center space-x-1.5 shadow-sm"
        >
          <Plus size={16} />
          <span>Nova Pergunta</span>
        </button>
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        {faqItems.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-brand-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-brand-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 bg-brand-light/20 text-brand-dark dark:text-brand-accent text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="font-bold text-slate-800 dark:text-white">{item.question}</h4>
              </div>
              <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 leading-relaxed">
                {item.answer}
              </p>
            </div>

            <div className="flex items-center space-x-2 self-end sm:self-auto">
              <button
                onClick={() => handleOpenEditModal(item)}
                className="p-2 text-slate-500 hover:text-brand-dark dark:hover:text-brand-accent hover:bg-slate-50 dark:hover:bg-brand-slate-700 rounded-xl transition-colors"
                title="Editar"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
                title="Excluir"
              >
                <Trash2 size={16} />
              </button>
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
                {editingItem ? 'Editar Pergunta' : 'Adicionar Nova Pergunta'}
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
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Pergunta</label>
                <input
                  type="text"
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Que horas começa meu primeiro dia?"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Resposta</label>
                <textarea
                  required
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all resize-none"
                  placeholder="Resposta detalhada..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Categoria</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Primeiro Dia, Benefícios, Equipamentos"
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

export default AdminFAQs;
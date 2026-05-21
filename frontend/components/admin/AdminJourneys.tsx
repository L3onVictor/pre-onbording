import React, { useState } from 'react';
import { JourneyStep, UserRole } from '../../types';
import { Plus, Edit2, Trash2, X, CheckCircle2 } from 'lucide-react';

interface AdminJourneysProps {
  collaboratorJourney: JourneyStep[];
  leaderJourney: JourneyStep[];
  onUpdateCollaborator: (journey: JourneyStep[]) => void;
  onUpdateLeader: (journey: JourneyStep[]) => void;
}

const AdminJourneys: React.FC<AdminJourneysProps> = ({
  collaboratorJourney,
  leaderJourney,
  onUpdateCollaborator,
  onUpdateLeader
}) => {
  const [activeTab, setActiveTab] = useState<UserRole>(UserRole.COLLABORATOR);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStep, setEditingStep] = useState<JourneyStep | null>(null);

  // Form States
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [whatIsExpected, setWhatIsExpected] = useState('');
  const [whatToDoInput, setWhatToDoInput] = useState('');

  const currentJourney = activeTab === UserRole.COLLABORATOR ? collaboratorJourney : leaderJourney;

  const handleOpenAddModal = () => {
    setEditingStep(null);
    setTitle('');
    setSubtitle('');
    setDescription('');
    setContent('');
    setWhatIsExpected('');
    setWhatToDoInput('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (step: JourneyStep) => {
    setEditingStep(step);
    setTitle(step.title);
    setSubtitle(step.subtitle);
    setDescription(step.description);
    setContent(step.content);
    setWhatIsExpected(step.whatIsExpected);
    setWhatToDoInput(step.whatToDo.join('\n'));
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const whatToDoArray = whatToDoInput.split('\n').filter(item => item.trim() !== '');

    if (editingStep) {
      // Edit existing step
      const updated = currentJourney.map(step => 
        step.id === editingStep.id 
          ? { ...step, title, subtitle, description, content, whatIsExpected, whatToDo: whatToDoArray }
          : step
      );
      if (activeTab === UserRole.COLLABORATOR) {
        onUpdateCollaborator(updated);
      } else {
        onUpdateLeader(updated);
      }
    } else {
      // Add new step
      const newStep: JourneyStep = {
        id: Date.now().toString(),
        title,
        subtitle,
        description,
        content,
        whatIsExpected,
        whatToDo: whatToDoArray,
        iconType: 'info',
        colorTheme: {
          bg: 'bg-slate-50 dark:bg-slate-800/40',
          border: 'border-slate-200 dark:border-slate-700',
          text: 'text-slate-700 dark:text-slate-300',
          badgeBg: 'bg-slate-200 dark:bg-slate-700',
          badgeText: 'text-slate-800 dark:text-slate-200'
        }
      };
      if (activeTab === UserRole.COLLABORATOR) {
        onUpdateCollaborator([...collaboratorJourney, newStep]);
      } else {
        onUpdateLeader([...leaderJourney, newStep]);
      }
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta etapa da jornada?')) {
      const updated = currentJourney.filter(step => step.id !== id);
      if (activeTab === UserRole.COLLABORATOR) {
        onUpdateCollaborator(updated);
      } else {
        onUpdateLeader(updated);
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Profile Tabs */}
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-brand-slate-700 pb-4">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab(UserRole.COLLABORATOR)}
            className={`px-4 py-2 font-bold text-sm rounded-xl transition-all
              ${activeTab === UserRole.COLLABORATOR
                ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark'
                : 'text-slate-500 hover:text-brand-dark'}`}
          >
            Jornada do Colaborador
          </button>
          <button
            onClick={() => setActiveTab(UserRole.LEADER)}
            className={`px-4 py-2 font-bold text-sm rounded-xl transition-all
              ${activeTab === UserRole.LEADER
                ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark'
                : 'text-slate-500 hover:text-brand-dark'}`}
          >
            Jornada do Líder
          </button>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center space-x-1.5 shadow-sm"
        >
          <Plus size={16} />
          <span>Nova Etapa</span>
        </button>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {currentJourney.map((step, index) => (
          <div
            key={step.id}
            className="bg-white dark:bg-brand-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-brand-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex items-start space-x-4">
              <span className="w-8 h-8 rounded-full bg-brand-light/20 text-brand-dark dark:text-brand-accent flex items-center justify-center font-bold text-sm flex-shrink-0">
                {index + 1}
              </span>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2 py-0.5 bg-slate-100 dark:bg-brand-slate-700 text-slate-600 dark:text-brand-slate-300 text-[10px] font-bold rounded-full uppercase">
                    {step.subtitle}
                  </span>
                  <h4 className="font-bold text-slate-800 dark:text-white">{step.title}</h4>
                </div>
                <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 line-clamp-2 max-w-xl">
                  {step.description}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 self-end sm:self-auto">
              <button
                onClick={() => handleOpenEditModal(step)}
                className="p-2 text-slate-500 hover:text-brand-dark dark:hover:text-brand-accent hover:bg-slate-50 dark:hover:bg-brand-slate-700 rounded-xl transition-colors"
                title="Editar"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(step.id)}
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
                {editingStep ? 'Editar Etapa' : 'Adicionar Nova Etapa'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-brand-slate-700 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Título</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                    placeholder="Ex: Cultura e Integração"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Subtítulo / Badge</label>
                  <input
                    type="text"
                    required
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                    placeholder="Ex: DIA 2 ou PASSO 2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Breve Descrição</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Aprofunde-se nos nossos valores..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Conteúdo Detalhado</label>
                <textarea
                  required
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all resize-none"
                  placeholder="Conteúdo completo que aparecerá no modal..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">O que fazer (uma tarefa por linha)</label>
                <textarea
                  required
                  rows={3}
                  value={whatToDoInput}
                  onChange={(e) => setWhatToDoInput(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all resize-none"
                  placeholder="Ex:&#10;Conhecer o time&#10;Avançar trilha"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">O que é esperado</label>
                <input
                  type="text"
                  required
                  value={whatIsExpected}
                  onChange={(e) => setWhatIsExpected(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Ex: Entender funcionamento do time"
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

export default AdminJourneys;
import React, { useState } from 'react';
import { LayoutDashboard, Compass, BookOpen, HelpCircle, Sparkles, Lock } from 'lucide-react';
import { JourneyStep, LibraryItem, FAQItem, AIQuestion, DashboardMetrics } from '../../types';
import AdminDashboard from './AdminDashboard';
import AdminJourneys from './AdminJourneys';
import AdminContent from './AdminContent';
import AdminFAQs from './AdminFAQs';
import AdminAIInsights from './AdminAIInsights';

interface AdminPanelProps {
  collaboratorJourney: JourneyStep[];
  leaderJourney: JourneyStep[];
  libraryItems: LibraryItem[];
  faqItems: FAQItem[];
  aiQuestions: AIQuestion[];
  metrics: DashboardMetrics;
  onUpdateCollaborator: (journey: JourneyStep[]) => void;
  onUpdateLeader: (journey: JourneyStep[]) => void;
  onUpdateLibrary: (items: LibraryItem[]) => void;
  onUpdateFAQs: (items: FAQItem[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
  collaboratorJourney,
  leaderJourney,
  libraryItems,
  faqItems,
  aiQuestions,
  metrics,
  onUpdateCollaborator,
  onUpdateLeader,
  onUpdateLibrary,
  onUpdateFAQs
}) => {
  const [activeModule, setActiveModule] = useState<'dashboard' | 'journeys' | 'content' | 'faqs' | 'ai'>('dashboard');

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mx-auto pb-20 animate-in fade-in duration-500">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 flex-shrink-0">
        <div className="bg-white dark:bg-brand-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-brand-slate-700 space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-brand-slate-700 pb-4">
            <Lock className="text-brand-dark dark:text-brand-accent" size={20} />
            <div>
              <h2 className="font-extrabold text-base text-slate-800 dark:text-white">Painel Admin</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Brasil TecPar</p>
            </div>
          </div>

          <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            <button
              onClick={() => setActiveModule('dashboard')}
              className={`flex items-center space-x-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap w-full text-left
                ${activeModule === 'dashboard'
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-brand-slate-700/50'}`}
            >
              <LayoutDashboard size={18} />
              <span>Visão Geral</span>
            </button>

            <button
              onClick={() => setActiveModule('journeys')}
              className={`flex items-center space-x-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap w-full text-left
                ${activeModule === 'journeys'
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-brand-slate-700/50'}`}
            >
              <Compass size={18} />
              <span>Gestão de Jornadas</span>
            </button>

            <button
              onClick={() => setActiveModule('content')}
              className={`flex items-center space-x-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap w-full text-left
                ${activeModule === 'content'
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-brand-slate-700/50'}`}
            >
              <BookOpen size={18} />
              <span>Gestão de Conteúdos</span>
            </button>

            <button
              onClick={() => setActiveModule('faqs')}
              className={`flex items-center space-x-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap w-full text-left
                ${activeModule === 'faqs'
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-brand-slate-700/50'}`}
            >
              <HelpCircle size={18} />
              <span>Gestão de FAQs</span>
            </button>

            <button
              onClick={() => setActiveModule('ai')}
              className={`flex items-center space-x-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap w-full text-left
                ${activeModule === 'ai'
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-brand-slate-700/50'}`}
            >
              <Sparkles size={18} />
              <span>Perguntas da IA</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Active Module Content */}
      <div className="flex-grow">
        {activeModule === 'dashboard' && <AdminDashboard metrics={metrics} />}
        {activeModule === 'journeys' && (
          <AdminJourneys
            collaboratorJourney={collaboratorJourney}
            leaderJourney={leaderJourney}
            onUpdateCollaborator={onUpdateCollaborator}
            onUpdateLeader={onUpdateLeader}
          />
        )}
        {activeModule === 'content' && (
          <AdminContent libraryItems={libraryItems} onUpdateLibrary={onUpdateLibrary} />
        )}
        {activeModule === 'faqs' && <AdminFAQs faqItems={faqItems} onUpdateFAQs={onUpdateFAQs} />}
        {activeModule === 'ai' && <AdminAIInsights aiQuestions={aiQuestions} />}
      </div>
    </div>
  );
};

export default AdminPanel;
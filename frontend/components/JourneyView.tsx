import React, { useState } from 'react';
import { UserRole, JourneyStep } from '../types';
import { PlayCircle, FileText, Calendar, Info, CheckCircle2, ArrowLeft, ChevronRight, X, Award, ExternalLink, Users, Clipboard, BarChart2, Flag, BookOpen, MessageSquare, Shield } from 'lucide-react';
import InteractiveVideoPlayer from './InteractiveVideoPlayer';
import DocumentSummary from './DocumentSummary';

interface JourneyViewProps {
  userRole: UserRole;
  steps: JourneyStep[];
  onResetRole: () => void;
}

const JourneyView: React.FC<JourneyViewProps> = ({ userRole, steps, onResetRole }) => {
  // Track completed steps in state
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(`bt_completed_${userRole}`);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [selectedStep, setSelectedStep] = useState<JourneyStep | null>(null);

  const handleStepClick = (step: JourneyStep) => {
    setSelectedStep(step);
  };

  const toggleStepCompletion = (stepId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal when clicking checkbox
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      localStorage.setItem(`bt_completed_${userRole}`, JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  };

  const getIcon = (type: string, isCompleted: boolean) => {
    const colorClass = isCompleted ? "text-brand-accent" : "text-brand-light";
    switch (type) {
      case 'video': return <PlayCircle className={colorClass} size={24} />;
      case 'document': return <FileText className={colorClass} size={24} />;
      case 'meeting': return <Calendar className={colorClass} size={24} />;
      case 'info': return <Info className={colorClass} size={24} />;
      case 'team': return <Users className={colorClass} size={24} />;
      case 'clipboard': return <Clipboard className={colorClass} size={24} />;
      case 'chart': return <BarChart2 className={colorClass} size={24} />;
      case 'flag': return <Flag className={colorClass} size={24} />;
      case 'book': return <BookOpen className={colorClass} size={24} />;
      case 'chat': return <MessageSquare className={colorClass} size={24} />;
      case 'chess': return <Shield className={colorClass} size={24} />;
      default: return <Info className={colorClass} size={24} />;
    }
  };

  const progressPercentage = Math.round((completedSteps.size / steps.length) * 100);

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto pb-20 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="mb-8">
        <button 
          onClick={onResetRole}
          className="flex items-center text-sm text-brand-slate-500 hover:text-brand-dark dark:hover:text-brand-accent mb-4 transition-colors"
        >
          <ArrowLeft size={16} className="mr-1" /> Alterar Perfil ({userRole === UserRole.LEADER ? 'Líder' : 'Colaborador'})
        </button>
        
        <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark dark:text-white mb-2 tracking-tight">
          Sua Trilha de Ambientação
        </h2>
        <p className="text-sm sm:text-base text-brand-slate-600 dark:text-brand-slate-300 mb-6">
          Explore as etapas abaixo para se preparar para o seu início. Marque as concluídas para acompanhar sua evolução!
        </p>

        {/* Progress Bar & Gamification */}
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="w-full sm:w-2/3">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-bold text-slate-700 dark:text-white">Progresso da Jornada</span>
              <span className="text-sm font-extrabold text-brand-dark dark:text-brand-accent">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-brand-slate-700 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-brand-dark dark:bg-brand-accent h-3 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 bg-brand-light/10 dark:bg-brand-accent/10 px-4 py-3 rounded-xl border border-brand-light/20 w-full sm:w-auto justify-center">
            <Award className="text-brand-dark dark:text-brand-accent" size={28} />
            <div>
              <h4 className="text-xs font-bold text-brand-dark dark:text-white uppercase tracking-wider">Status</h4>
              <p className="text-sm font-extrabold text-slate-800 dark:text-brand-accent">
                {progressPercentage === 100 ? 'Pronto para o Dia 1! 🚀' : `${completedSteps.size} de ${steps.length} concluídos`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Roadmap (Horizontal Scroll on Desktop, Stacked on Mobile) */}
      <div className="mb-12 overflow-x-auto pb-6 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex flex-col md:flex-row gap-6 min-w-full md:min-w-[1000px]">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.has(step.id);
            return (
              <div 
                key={step.id} 
                onClick={() => handleStepClick(step)}
                className={`flex-1 bg-white dark:bg-brand-slate-800 rounded-2xl shadow-sm border-2 p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between relative group hover:shadow-md hover:border-brand-light dark:hover:border-brand-accent
                  ${isCompleted 
                    ? 'border-brand-light/50 dark:border-brand-accent/30 bg-brand-light/5 dark:bg-brand-accent/5' 
                    : 'border-slate-100 dark:border-brand-slate-700'} ${step.colorTheme.bg} ${step.colorTheme.border}`}
              >
                {/* Step Badge */}
                <div className="flex justify-between items-center mb-4">
                  <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full uppercase tracking-wider ${step.colorTheme.badgeBg} ${step.colorTheme.badgeText}`}>
                    {step.subtitle || `Etapa ${index + 1}`}
                  </span>
                  
                  {/* Checkbox */}
                  <button
                    onClick={(e) => toggleStepCompletion(step.id, e)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                      ${isCompleted 
                        ? 'bg-brand-dark border-brand-dark dark:bg-brand-accent dark:border-brand-accent text-white dark:text-brand-dark' 
                        : 'border-slate-300 dark:border-brand-slate-600 hover:border-brand-dark'}`}
                  >
                    {isCompleted && <CheckCircle2 size={16} />}
                  </button>
                </div>

                {/* Title & Description */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    {getIcon(step.iconType, isCompleted)}
                    <h3 className="font-bold text-base text-slate-800 dark:text-white group-hover:text-brand-dark dark:group-hover:text-brand-accent transition-colors">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 line-clamp-3 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* What to do & Expected */}
                <div className="space-y-3 border-t border-slate-100 dark:border-brand-slate-700 pt-4 mt-auto">
                  <div>
                    <h4 className="text-[10px] font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider mb-1">O que fazer:</h4>
                    <ul className="text-[11px] text-brand-slate-600 dark:text-brand-slate-300 space-y-1 list-disc list-inside">
                      {step.whatToDo.map((item, i) => (
                        <li key={i} className="truncate">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/50 dark:bg-brand-slate-900/50 p-2.5 rounded-xl border border-slate-100 dark:border-brand-slate-700">
                    <h4 className="text-[10px] font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider mb-0.5">O que é esperado:</h4>
                    <p className="text-[11px] text-brand-slate-500 dark:text-brand-slate-400 italic">
                      "{step.whatIsExpected}"
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-brand-slate-700 flex items-center justify-between text-xs font-bold text-brand-dark dark:text-brand-accent">
                  <span>Acessar Conteúdo</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for Step Content */}
      {selectedStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-brand-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 border border-slate-100 dark:border-brand-slate-700">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-brand-slate-700 bg-slate-50 dark:bg-brand-slate-900">
              <div className="flex items-center space-x-3">
                <span className={`px-2.5 py-1 text-xs font-extrabold rounded-full uppercase tracking-wider ${selectedStep.colorTheme.badgeBg} ${selectedStep.colorTheme.badgeText}`}>
                  {selectedStep.subtitle}
                </span>
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">{selectedStep.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedStep(null)}
                className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-brand-slate-700 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Video Embed Placeholder if applicable */}
              {selectedStep.iconType === 'video' && (
                <div className="w-full">
                  <InteractiveVideoPlayer 
                    title={selectedStep.title} 
                    chapters={[
                      { time: 0, title: 'Introdução' },
                      { time: 15, title: 'Nossa História' },
                      { time: 35, title: 'Cultura & Valores' },
                      { time: 55, title: 'Próximos Passos' }
                    ]}
                  />
                </div>
              )}

              {/* Document Summary if applicable */}
              {selectedStep.documentSummary && (
                <div className="w-full">
                  <DocumentSummary summary={selectedStep.documentSummary} />
                </div>
              )}

              {/* Detailed Content */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider">Sobre esta etapa:</h4>
                <p className="text-sm text-brand-slate-600 dark:text-brand-slate-300 leading-relaxed">
                  {selectedStep.content}
                </p>
              </div>

              {/* Checklist */}
              <div className="bg-slate-50 dark:bg-brand-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
                <h4 className="text-xs font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider mb-3">Sua Lista de Tarefas:</h4>
                <ul className="space-y-2.5">
                  {selectedStep.whatToDo.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-brand-slate-700 dark:text-brand-slate-300">
                      <CheckCircle2 className="text-brand-dark dark:text-brand-accent mt-0.5 flex-shrink-0" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expected Outcome */}
              <div className="border-l-4 border-brand-dark dark:border-brand-accent pl-4 py-1">
                <h4 className="text-xs font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider mb-1">O que é esperado ao final:</h4>
                <p className="text-xs sm:text-sm text-brand-slate-600 dark:text-brand-slate-400 italic">
                  "{selectedStep.whatIsExpected}"
                </p>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="p-5 border-t border-slate-100 dark:border-brand-slate-700 bg-slate-50 dark:bg-brand-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                onClick={(e) => {
                  toggleStepCompletion(selectedStep.id, e);
                  setSelectedStep(null);
                }}
                className={`w-full sm:w-auto px-6 py-2.5 font-bold rounded-xl transition-colors flex items-center justify-center space-x-2
                  ${completedSteps.has(selectedStep.id)
                    ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    : 'bg-brand-dark hover:bg-brand-slate-800 text-white'}`}
              >
                <CheckCircle2 size={18} />
                <span>{completedSteps.has(selectedStep.id) ? 'Marcar como Não Concluído' : 'Concluir Etapa'}</span>
              </button>

              {selectedStep.linkLabel && (
                <a
                  href={selectedStep.linkUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 bg-white dark:bg-brand-slate-800 border border-slate-200 dark:border-brand-slate-700 text-brand-dark dark:text-brand-accent font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-brand-slate-700 transition-colors flex items-center justify-center space-x-2 text-sm"
                >
                  <span>{selectedStep.linkLabel}</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JourneyView;
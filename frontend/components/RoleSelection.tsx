import React, { useState } from 'react';
import { UserRole } from '../types';
import { Users, Briefcase, ShieldCheck, Smartphone, Compass, HelpCircle, Play, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';
import InteractiveVideoPlayer from './InteractiveVideoPlayer';

interface RoleSelectionProps {
  onSelectRole: (role: UserRole) => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelectRole }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.UNKNOWN);

  const handleGenerateJourney = () => {
    if (selectedRole !== UserRole.UNKNOWN) {
      onSelectRole(selectedRole);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center flex-grow py-4 sm:py-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex justify-center mb-6">
          <Logo size={80} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark dark:text-white mb-4 tracking-tight leading-tight">
          Bem-vindo à sua jornada na <span className="text-brand-light dark:text-brand-accent">Brasil TecPar</span>
        </h2>
        <p className="text-base sm:text-lg text-brand-slate-600 dark:text-brand-slate-300 max-w-xl mx-auto mb-8">
          Prepare-se para conhecer nossa cultura, pessoas, negócio e os primeiros passos antes do seu primeiro dia de trabalho.
        </p>

        {/* Quick Action Buttons - Giant, High-Contrast, One-Click Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto w-full px-4 mb-8">
          {/* Collaborator Card */}
          <button
            onClick={() => setSelectedRole(UserRole.COLLABORATOR)}
            className={`group relative flex flex-col items-center p-8 bg-white dark:bg-brand-slate-800 rounded-3xl shadow-md border-2 transition-all duration-200 text-left w-full focus:outline-none focus:ring-4 focus:ring-brand-light
              ${selectedRole === UserRole.COLLABORATOR 
                ? 'border-brand-dark dark:border-brand-accent ring-2 ring-brand-dark dark:ring-brand-accent' 
                : 'border-slate-100 dark:border-brand-slate-700 hover:border-brand-dark dark:hover:border-brand-accent hover:shadow-xl'}`}
          >
            <div className="absolute top-4 right-4">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                ${selectedRole === UserRole.COLLABORATOR 
                  ? 'bg-brand-dark border-brand-dark dark:bg-brand-accent dark:border-brand-accent text-white dark:text-brand-dark' 
                  : 'border-slate-300 dark:border-brand-slate-600'}`}>
                {selectedRole === UserRole.COLLABORATOR && <CheckCircle2 size={16} />}
              </div>
            </div>

            <div className="w-16 h-16 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
              <Users size={32} />
            </div>
            <h3 className="text-2xl font-extrabold text-brand-dark dark:text-white mb-3 text-center">
              Sou Colaborador
            </h3>
            <p className="text-sm text-brand-slate-500 dark:text-brand-slate-400 text-center mb-6 leading-relaxed">
              Vou atuar na operação, atendimento, trabalhos em campo ou áreas administrativas, sem equipe direta sob minha gestão.
            </p>
          </button>

          {/* Leader Card */}
          <button
            onClick={() => setSelectedRole(UserRole.LEADER)}
            className={`group relative flex flex-col items-center p-8 bg-white dark:bg-brand-slate-800 rounded-3xl shadow-md border-2 transition-all duration-200 text-left w-full focus:outline-none focus:ring-4 focus:ring-brand-light
              ${selectedRole === UserRole.LEADER 
                ? 'border-brand-dark dark:border-brand-accent ring-2 ring-brand-dark dark:ring-brand-accent' 
                : 'border-slate-100 dark:border-brand-slate-700 hover:border-brand-dark dark:hover:border-brand-accent hover:shadow-xl'}`}
          >
            <div className="absolute top-4 right-4">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                ${selectedRole === UserRole.LEADER 
                  ? 'bg-brand-dark border-brand-dark dark:bg-brand-accent dark:border-brand-accent text-white dark:text-brand-dark' 
                  : 'border-slate-300 dark:border-brand-slate-600'}`}>
                {selectedRole === UserRole.LEADER && <CheckCircle2 size={16} />}
              </div>
            </div>

            <div className="w-16 h-16 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
              <Briefcase size={32} />
            </div>
            <h3 className="text-2xl font-extrabold text-brand-dark dark:text-white mb-3 text-center">
              Sou Líder
            </h3>
            <p className="text-sm text-brand-slate-500 dark:text-brand-slate-400 text-center mb-6 leading-relaxed">
              Vou atuar como Coordenador, Gerente, Diretor ou terei uma equipe direta sob minha responsabilidade.
            </p>
          </button>
        </div>

        {/* Single Action Button to Generate Journey */}
        <div className="max-w-md mx-auto px-4">
          <button
            onClick={handleGenerateJourney}
            disabled={selectedRole === UserRole.UNKNOWN}
            className={`w-full py-4 font-extrabold rounded-2xl text-lg shadow-lg transition-all duration-200 flex items-center justify-center space-x-2
              ${selectedRole !== UserRole.UNKNOWN 
                ? 'bg-brand-dark hover:bg-brand-slate-800 text-white hover:scale-[1.02]' 
                : 'bg-slate-200 text-slate-400 dark:bg-brand-slate-800 dark:text-brand-slate-600 cursor-not-allowed'}`}
          >
            <span>Gerar Minha Trilha</span>
          </button>
        </div>
      </div>

      {/* Institutional Video Section */}
      <div className="w-full max-w-3xl bg-white dark:bg-brand-slate-800 rounded-2xl shadow-md border border-slate-100 dark:border-brand-slate-700 p-6 mb-12">
        <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-4 flex items-center space-x-2">
          <Play size={20} className="text-brand-accent" />
          <span>Conheça Nosso Negócio</span>
        </h3>
        <InteractiveVideoPlayer 
          title="Vídeo Institucional Brasil TecPar" 
          chapters={[
            { time: 0, title: 'Introdução' },
            { time: 15, title: 'Nossa História' },
            { time: 35, title: 'Cultura & Valores' },
            { time: 55, title: 'Próximos Passos' }
          ]}
        />
      </div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mb-12">
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <div className="w-12 h-12 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl flex items-center justify-center mb-4">
            <Compass size={24} />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-2">Pré-Onboarding</h4>
          <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">
            Acesso antecipado a conteúdos essenciais para você começar com segurança.
          </p>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <div className="w-12 h-12 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl flex items-center justify-center mb-4">
            <Users size={24} />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-2">Primeira Semana</h4>
          <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">
            Cronograma detalhado dia a dia para você saber exatamente o que esperar.
          </p>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <div className="w-12 h-12 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl flex items-center justify-center mb-4">
            <Smartphone size={24} />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-2">Fácil pelo Celular</h4>
          <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">
            Interface leve e otimizada para carregar rápido em qualquer smartphone.
          </p>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <div className="w-12 h-12 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl flex items-center justify-center mb-4">
            <HelpCircle size={24} />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-2">Canal de Dúvidas</h4>
          <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">
            Assistente virtual inteligente pronto para responder suas perguntas 24h.
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-brand-dark text-white rounded-3xl p-8 sm:p-12 w-full max-w-5xl shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-light/10 rounded-full blur-2xl"></div>
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl sm:text-3xl font-bold mb-6">Por que fazer o Pré-Onboarding?</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <ShieldCheck className="text-brand-accent mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Menos ansiedade no primeiro dia</h4>
                <p className="text-xs sm:text-sm text-brand-slate-300">Saber o que vai acontecer ajuda você a chegar mais tranquilo e confiante.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck className="text-brand-accent mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Autonomia e clareza</h4>
                <p className="text-xs sm:text-sm text-brand-slate-300">Entenda a complexidade da empresa no seu próprio ritmo, sem pressa.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck className="text-brand-accent mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Conexão imediata</h4>
                <p className="text-xs sm:text-sm text-brand-slate-300">Sinta-se parte do time Brasil TecPar desde o momento do sim!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
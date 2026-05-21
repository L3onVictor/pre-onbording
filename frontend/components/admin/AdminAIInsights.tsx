import React from 'react';
import { AIQuestion, UserRole } from '../../types';
import { MessageSquare, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

interface AdminAIInsightsProps {
  aiQuestions: AIQuestion[];
}

const AdminAIInsights: React.FC<AdminAIInsightsProps> = ({ aiQuestions }) => {
  const totalQueries = aiQuestions.length;
  const resolvedQueries = aiQuestions.filter(q => q.resolved).length;
  const unresolvedQueries = totalQueries - resolvedQueries;
  const resolutionRate = totalQueries > 0 ? Math.round((resolvedQueries / totalQueries) * 100) : 100;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* AI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl">
            <MessageSquare size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Total de Perguntas</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{totalQueries}</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-green-100 dark:bg-green-950/40 text-green-600 rounded-xl">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Resolvidas por IA</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{resolvedQueries} ({resolutionRate}%)</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-red-100 dark:bg-red-950/40 text-red-600 rounded-xl">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Encaminhadas ao RH</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{unresolvedQueries}</h4>
          </div>
        </div>
      </div>

      {/* AI Insights & Topics */}
      <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
        <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-6 flex items-center space-x-2">
          <Sparkles size={20} className="text-brand-accent" />
          <span>Tópicos Mais Procurados</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">Equipamentos</h4>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">35% das dúvidas</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">Horários</h4>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">28% das dúvidas</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">Benefícios</h4>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">22% das dúvidas</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">Documentação</h4>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400">15% das dúvidas</p>
          </div>
        </div>
      </div>

      {/* Recent Questions Table */}
      <div className="bg-white dark:bg-brand-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-brand-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-brand-slate-700">
          <h3 className="text-lg font-bold text-brand-dark dark:text-white">Perguntas Recentes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-brand-slate-900 text-xs font-bold text-slate-500 dark:text-brand-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-brand-slate-700">
                <th className="p-4">Data/Hora</th>
                <th className="p-4">Perfil</th>
                <th className="p-4">Pergunta</th>
                <th className="p-4">Tópico</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-brand-slate-700 text-xs sm:text-sm">
              {aiQuestions.map(q => (
                <tr key={q.id} className="hover:bg-slate-50/50 dark:hover:bg-brand-slate-700/30 transition-colors">
                  <td className="p-4 text-slate-500 dark:text-brand-slate-400 whitespace-nowrap">{q.timestamp}</td>
                  <td className="p-4 font-semibold text-slate-700 dark:text-white">
                    {q.userRole === UserRole.LEADER ? 'Líder' : 'Colaborador'}
                  </td>
                  <td className="p-4 text-slate-600 dark:text-brand-slate-300 max-w-xs truncate" title={q.question}>
                    {q.question}
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-brand-slate-700 text-slate-600 dark:text-brand-slate-300 rounded-full text-[10px] font-bold">
                      {q.topic}
                    </span>
                  </td>
                  <td className="p-4">
                    {q.resolved ? (
                      <span className="inline-flex items-center space-x-1 text-green-600 dark:text-green-400 font-bold">
                        <CheckCircle size={14} />
                        <span>Resolvido</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-red-600 dark:text-red-400 font-bold">
                        <AlertCircle size={14} />
                        <span>Falar com RH</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAIInsights;
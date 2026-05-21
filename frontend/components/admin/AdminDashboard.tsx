import React from 'react';
import { Users, CheckCircle, TrendingUp, Smartphone, Laptop, Award } from 'lucide-react';
import { DashboardMetrics } from '../../types';

interface AdminDashboardProps {
  metrics: DashboardMetrics;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ metrics }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Total Ativos</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{metrics.totalCollaborators}</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-950/40 text-blue-600 rounded-xl">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Iniciaram Trilha</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{metrics.startedJourney}</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-green-100 dark:bg-green-950/40 text-green-600 rounded-xl">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Concluíram</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{metrics.completedJourney}</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-slate-700 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-950/40 text-purple-600 rounded-xl">
            <Award size={24} />
          </div>
          <div>
            <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 font-bold uppercase tracking-wider">Progresso Médio</p>
            <h4 className="text-2xl font-extrabold text-slate-800 dark:text-white">{metrics.progressPercentage}%</h4>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Access by Device (Donut Chart) */}
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-6">Dispositivos de Acesso</h3>
          <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
            {/* Custom SVG Donut Chart */}
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-100 dark:text-brand-slate-700"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-brand-dark dark:text-brand-accent"
                  strokeDasharray={`${metrics.deviceMobilePercentage}, 100`}
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{metrics.deviceMobilePercentage}%</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Mobile</span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-brand-light/20 text-brand-dark dark:text-brand-accent rounded-lg">
                  <Smartphone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold">Celular / Tablet</p>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-white">{metrics.deviceMobilePercentage}% ({Math.round(metrics.totalCollaborators * (metrics.deviceMobilePercentage / 100))} acessos)</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 dark:bg-brand-slate-700 text-slate-500 dark:text-slate-300 rounded-lg">
                  <Laptop size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold">Computador / Notebook</p>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-white">{100 - metrics.deviceMobilePercentage}% ({Math.round(metrics.totalCollaborators * ((100 - metrics.deviceMobilePercentage) / 100))} acessos)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Journey Access Comparison (Bar Chart) */}
        <div className="bg-white dark:bg-brand-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-brand-slate-700">
          <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-6">Acessos por Perfil</h3>
          <div className="space-y-6">
            {/* Collaborator Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-brand-slate-300">Colaboradores Gerais</span>
                <span className="text-brand-dark dark:text-brand-accent">98 acessos (66%)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-brand-slate-700 h-4 rounded-full overflow-hidden">
                <div className="bg-brand-dark dark:bg-brand-accent h-full rounded-full" style={{ width: '66%' }}></div>
              </div>
            </div>

            {/* Leader Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-brand-slate-300">Líderes</span>
                <span className="text-brand-dark dark:text-brand-accent">50 acessos (34%)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-brand-slate-700 h-4 rounded-full overflow-hidden">
                <div className="bg-brand-light dark:bg-brand-light/40 h-full rounded-full" style={{ width: '34%' }}></div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-brand-slate-700 text-xs text-brand-slate-500 dark:text-brand-slate-400 leading-relaxed">
              💡 <span className="font-semibold">Insight:</span> O alto volume de acessos via dispositivos móveis (82%) reforça a necessidade de manter as páginas leves, com botões grandes e textos objetivos para garantir a melhor experiência no campo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
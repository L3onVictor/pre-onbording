import React from 'react';
import Logo from './Logo';
import { Sun, Moon, PhoneCall, Mail, ShieldAlert } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenContactModal: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, darkMode, onToggleDarkMode, onOpenContactModal }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-brand-slate-900 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-brand-slate-800 border-b border-slate-200 dark:border-brand-slate-700 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Logo size={40} />
            <div>
              <h1 className="text-lg font-extrabold text-brand-dark dark:text-white tracking-tight">
                Brasil TecPar
              </h1>
              <p className="text-[10px] font-semibold text-brand-light dark:text-brand-accent tracking-widest uppercase">
                Pré-Onboarding
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Contact RH Button */}
            <button
              onClick={onOpenContactModal}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-brand-dark dark:text-brand-light hover:bg-slate-100 dark:hover:bg-brand-slate-700 rounded-lg transition-colors"
            >
              <PhoneCall size={14} />
              <span>Falar com RH</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-brand-slate-500 dark:text-brand-slate-400 hover:bg-slate-100 dark:hover:bg-brand-slate-700 rounded-lg transition-colors"
              aria-label="Alternar tema"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-brand-dark" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col w-full max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-white py-8 border-t border-brand-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Logo size={36} />
              <div>
                <h4 className="font-bold text-sm">Brasil TecPar</h4>
                <p className="text-xs text-brand-light">Pré-Onboarding</p>
              </div>
            </div>
            <p className="text-xs text-brand-slate-300 max-w-xs">
              Plataforma de pré-ambientação inteligente para novos colaboradores e líderes.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-semibold text-sm text-brand-light">Canais de Suporte</h5>
            <div className="space-y-1.5 text-xs text-brand-slate-300">
              <a href="mailto:talentos@brasiltecpar.com.br" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Mail size={14} />
                <span>talentos@brasiltecpar.com.br</span>
              </a>
              <button onClick={onOpenContactModal} className="flex items-center space-x-2 hover:text-white transition-colors text-left">
                <PhoneCall size={14} />
                <span>Fale Conosco via WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-semibold text-sm text-brand-light">Links Úteis</h5>
            <div className="flex flex-col space-y-1 text-xs text-brand-slate-300">
              <a href="https://brasiltecpar.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Site Institucional
              </a>
              <a href="#" className="hover:text-white transition-colors flex items-center space-x-1">
                <span>Políticas de Privacidade</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-brand-slate-800 text-center text-xs text-brand-slate-400">
          <p>© {new Date().getFullYear()} Brasil TecPar. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
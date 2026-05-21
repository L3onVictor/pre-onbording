import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import RoleSelection from './components/RoleSelection';
import JourneyView from './components/JourneyView';
import Library from './components/Library';
import FirstWeek from './components/FirstWeek';
import FAQSection from './components/FAQSection';
import Chatbot from './components/Chatbot';
import ContactModal from './components/ContactModal';
import AdminPanel from './components/admin/AdminPanel';
import { UserRole, JourneyStep, LibraryItem, FAQItem, AIQuestion, DashboardMetrics } from './types';
import { COLLABORATOR_JOURNEY, LEADER_JOURNEY, LIBRARY_ITEMS, FAQ_ITEMS, MOCK_AI_QUESTIONS } from './constants';
import { Compass, BookOpen, Calendar, HelpCircle, Lock } from 'lucide-react';

const AppContent: React.FC = () => {
  const location = useLocation();
  
  // Persist role in localStorage to survive reloads during the session
  const [userRole, setUserRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('bt_user_role');
    return (saved as UserRole) || UserRole.UNKNOWN;
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('bt_dark_mode');
    return saved === 'true';
  });

  // Contact Modal State
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Lifted States for Admin Panel Management
  const [collaboratorJourney, setCollaboratorJourney] = useState<JourneyStep[]>(() => {
    const saved = localStorage.getItem('bt_collab_journey');
    return saved ? JSON.parse(saved) : COLLABORATOR_JOURNEY;
  });

  const [leaderJourney, setLeaderJourney] = useState<JourneyStep[]>(() => {
    const saved = localStorage.getItem('bt_leader_journey');
    return saved ? JSON.parse(saved) : LEADER_JOURNEY;
  });

  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>(() => {
    const saved = localStorage.getItem('bt_library_items');
    return saved ? JSON.parse(saved) : LIBRARY_ITEMS;
  });

  const [faqItems, setFaqItems] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('bt_faq_items');
    return saved ? JSON.parse(saved) : FAQ_ITEMS;
  });

  const [aiQuestions, setAiQuestions] = useState<AIQuestion[]>(() => {
    const saved = localStorage.getItem('bt_ai_questions');
    return saved ? JSON.parse(saved) : MOCK_AI_QUESTIONS;
  });

  // Mock Dashboard Metrics
  const [metrics] = useState<DashboardMetrics>({
    totalCollaborators: 148,
    startedJourney: 124,
    completedJourney: 86,
    progressPercentage: 69,
    deviceMobilePercentage: 82
  });

  useEffect(() => {
    if (userRole !== UserRole.UNKNOWN) {
      localStorage.setItem('bt_user_role', userRole);
    } else {
      localStorage.removeItem('bt_user_role');
    }
  }, [userRole]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('bt_dark_mode', String(darkMode));
  }, [darkMode]);

  // Save changes to localStorage to persist admin edits
  const handleUpdateCollaborator = (updated: JourneyStep[]) => {
    setCollaboratorJourney(updated);
    localStorage.setItem('bt_collab_journey', JSON.stringify(updated));
  };

  const handleUpdateLeader = (updated: JourneyStep[]) => {
    setLeaderJourney(updated);
    localStorage.setItem('bt_leader_journey', JSON.stringify(updated));
  };

  const handleUpdateLibrary = (updated: LibraryItem[]) => {
    setLibraryItems(updated);
    localStorage.setItem('bt_library_items', JSON.stringify(updated));
  };

  const handleUpdateFAQs = (updated: FAQItem[]) => {
    setFaqItems(updated);
    localStorage.setItem('bt_faq_items', JSON.stringify(updated));
  };

  const handleResetRole = () => {
    setUserRole(UserRole.UNKNOWN);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const isInsideAdmin = location.pathname.startsWith('/admin');

  return (
    <Layout 
      darkMode={darkMode} 
      onToggleDarkMode={toggleDarkMode} 
      onOpenContactModal={() => setIsContactOpen(true)}
    >
      {/* Navigation Tabs (Only visible after role selection and not inside admin) */}
      {userRole !== UserRole.UNKNOWN && !isInsideAdmin && (
        <div className="flex justify-center mb-8 border-b border-slate-200 dark:border-brand-slate-700 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex space-x-1 sm:space-x-4">
            <Link
              to="/journey"
              className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 font-bold text-xs sm:text-sm transition-all whitespace-nowrap
                ${location.pathname === '/journey'
                  ? 'border-brand-dark dark:border-brand-accent text-brand-dark dark:text-brand-accent'
                  : 'border-transparent text-slate-500 dark:text-brand-slate-400 hover:text-brand-dark dark:hover:text-brand-accent'}`}
            >
              <Compass size={16} />
              <span>Minha Trilha</span>
            </Link>
            <Link
              to="/first-week"
              className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 font-bold text-xs sm:text-sm transition-all whitespace-nowrap
                ${location.pathname === '/first-week'
                  ? 'border-brand-dark dark:border-brand-accent text-brand-dark dark:text-brand-accent'
                  : 'border-transparent text-slate-500 dark:text-brand-slate-400 hover:text-brand-dark dark:hover:text-brand-accent'}`}
            >
              <Calendar size={16} />
              <span>Primeira Semana</span>
            </Link>
            <Link
              to="/library"
              className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 font-bold text-xs sm:text-sm transition-all whitespace-nowrap
                ${location.pathname === '/library'
                  ? 'border-brand-dark dark:border-brand-accent text-brand-dark dark:text-brand-accent'
                  : 'border-transparent text-slate-500 dark:text-brand-slate-400 hover:text-brand-dark dark:hover:text-brand-accent'}`}
            >
              <BookOpen size={16} />
              <span>Biblioteca</span>
            </Link>
            <Link
              to="/faq"
              className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 font-bold text-xs sm:text-sm transition-all whitespace-nowrap
                ${location.pathname === '/faq'
                  ? 'border-brand-dark dark:border-brand-accent text-brand-dark dark:text-brand-accent'
                  : 'border-transparent text-slate-500 dark:text-brand-slate-400 hover:text-brand-dark dark:hover:text-brand-accent'}`}
            >
              <HelpCircle size={16} />
              <span>Dúvidas</span>
            </Link>
          </div>
        </div>
      )}

      {/* Admin Panel Link (Subtle link in the top area if logged in or just for demo) */}
      {!isInsideAdmin && (
        <div className="flex justify-end mb-4">
          <Link
            to="/admin"
            className="flex items-center space-x-1 text-xs font-bold text-slate-400 hover:text-brand-dark dark:hover:text-brand-accent transition-colors"
          >
            <Lock size={12} />
            <span>Acessar Painel Admin</span>
          </Link>
        </div>
      )}

      {isInsideAdmin && (
        <div className="flex justify-start mb-6">
          <Link
            to="/"
            className="flex items-center space-x-1 text-xs font-bold text-slate-400 hover:text-brand-dark dark:hover:text-brand-accent transition-colors"
          >
            <Compass size={12} />
            <span>Voltar para a Área do Colaborador</span>
          </Link>
        </div>
      )}

      <Routes>
        <Route 
          path="/" 
          element={
            userRole === UserRole.UNKNOWN ? (
              <RoleSelection onSelectRole={setUserRole} />
            ) : (
              <Navigate to="/journey" replace />
            )
          } 
        />
        <Route 
          path="/journey" 
          element={
            userRole !== UserRole.UNKNOWN ? (
              <JourneyView 
                userRole={userRole} 
                steps={userRole === UserRole.LEADER ? leaderJourney : collaboratorJourney}
                onResetRole={handleResetRole} 
              />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/first-week" 
          element={
            userRole !== UserRole.UNKNOWN ? (
              <FirstWeek />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/library" 
          element={
            userRole !== UserRole.UNKNOWN ? (
              <Library libraryItems={libraryItems} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/faq" 
          element={
            userRole !== UserRole.UNKNOWN ? (
              <FAQSection faqItems={faqItems} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/admin" 
          element={
            <AdminPanel
              collaboratorJourney={collaboratorJourney}
              leaderJourney={leaderJourney}
              libraryItems={libraryItems}
              faqItems={faqItems}
              aiQuestions={aiQuestions}
              metrics={metrics}
              onUpdateCollaborator={handleUpdateCollaborator}
              onUpdateLeader={handleUpdateLeader}
              onUpdateLibrary={handleUpdateLibrary}
              onUpdateFAQs={handleUpdateFAQs}
            />
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      {/* Chatbot is only available after role selection */}
      {userRole !== UserRole.UNKNOWN && !isInsideAdmin && (
        <Chatbot userRole={userRole} onOpenContactModal={() => setIsContactOpen(true)} />
      )}

      {/* Contact RH Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
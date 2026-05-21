import React, { useState } from 'react';
import { X, PhoneCall, Mail, Send, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending message to RH
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-brand-slate-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 border border-slate-100 dark:border-brand-slate-700">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-brand-slate-700 bg-slate-50 dark:bg-brand-slate-900">
          <div className="flex items-center space-x-2 text-brand-dark dark:text-brand-accent">
            <PhoneCall size={20} />
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">Falar com o RH</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-brand-slate-700 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="flex justify-center">
                <CheckCircle2 className="text-green-500 animate-bounce" size={48} />
              </div>
              <h4 className="font-bold text-lg text-slate-800 dark:text-white">Mensagem Enviada!</h4>
              <p className="text-xs sm:text-sm text-brand-slate-500 dark:text-brand-slate-400">
                Obrigado pelo contato. Nossa equipe de Talentos responderá o mais breve possível no seu e-mail.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 mb-4">
                Preencha os dados abaixo para enviar uma mensagem direta para o time de Talentos da Brasil Techpar.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">E-mail de Contato</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
                  placeholder="seu.email@exemplo.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider mb-1">Sua Dúvida / Mensagem</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-brand-slate-900 border border-slate-200 dark:border-brand-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all resize-none"
                  placeholder="Como podemos ajudar você hoje?"
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/5551999999999" // Placeholder WhatsApp link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-xs sm:text-sm text-center transition-colors flex items-center justify-center space-x-1.5"
                >
                  <PhoneCall size={16} />
                  <span>WhatsApp Direto</span>
                </a>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm transition-colors flex items-center justify-center space-x-1.5"
                >
                  <Send size={16} />
                  <span>Enviar E-mail</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
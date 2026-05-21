import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, PhoneCall } from 'lucide-react';
import { UserRole, ChatMessage } from '../types';
import { askOnboardingQuestion } from '../services/geminiService';

interface ChatbotProps {
  userRole: UserRole;
  onOpenContactModal: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ userRole, onOpenContactModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    'Que horas começa meu primeiro dia?',
    'Vou receber equipamento de trabalho?',
    'Como acesso a plataforma Tec.ON?',
    'Preciso ir presencialmente?'
  ];

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          text: 'Olá! Sou o assistente virtual da Brasil TecPar. Tem alguma dúvida sobre o seu início na empresa? Pode perguntar ou escolher uma das dúvidas frequentes abaixo!',
          sender: 'bot',
          timestamp: new Date(),
        }
      ]);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await askOnboardingQuestion(userMsg.text, userRole);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-brand-dark text-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-slate-800 hover:scale-105 transition-all duration-200 z-50 focus:outline-none focus:ring-4 focus:ring-brand-light"
          aria-label="Abrir chat de dúvidas"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-96 h-[85vh] sm:h-[520px] bg-white dark:bg-brand-slate-800 sm:rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden border border-slate-200 dark:border-brand-slate-700 animate-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-brand-dark text-white p-4 flex justify-between items-center shadow-sm">
            <div className="flex items-center space-x-2">
              <Bot size={24} className="text-brand-accent" />
              <div>
                <h3 className="font-bold text-sm">Assistente Virtual</h3>
                <p className="text-[10px] text-brand-light">Brasil TecPar</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-brand-light hover:text-white hover:bg-brand-slate-800 p-1.5 rounded-full transition-colors"
              aria-label="Fechar chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow p-4 overflow-y-auto bg-slate-50 dark:bg-brand-slate-900 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.sender === 'user' 
                      ? 'bg-brand-dark text-white rounded-tr-sm' 
                      : 'bg-white dark:bg-brand-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-brand-slate-700 rounded-tl-sm shadow-sm'
                  }`}
                >
                  <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  <span className={`text-[9px] mt-1 block ${msg.sender === 'user' ? 'text-brand-light' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-brand-slate-800 border border-slate-200 dark:border-brand-slate-700 p-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center space-x-2">
                  <Loader2 size={14} className="animate-spin text-brand-dark dark:text-brand-accent" />
                  <span className="text-xs text-slate-500 dark:text-brand-slate-400">Digitando...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions & Fallback */}
          <div className="p-3 bg-slate-100 dark:bg-brand-slate-900 border-t border-slate-200 dark:border-brand-slate-700 space-y-2">
            {/* Quick Questions */}
            {messages.length < 4 && !isLoading && (
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(q)}
                    className="text-[10px] font-semibold bg-white dark:bg-brand-slate-800 text-brand-dark dark:text-brand-accent border border-slate-200 dark:border-brand-slate-700 px-2.5 py-1.5 rounded-full hover:bg-slate-50 dark:hover:bg-brand-slate-700 transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Falar com RH Fallback */}
            <div className="flex justify-between items-center pt-1">
              <span className="text-[10px] text-slate-500 dark:text-brand-slate-400">Não encontrou o que precisava?</span>
              <button
                onClick={onOpenContactModal}
                className="flex items-center space-x-1 text-[10px] font-bold text-brand-dark dark:text-brand-accent hover:underline"
              >
                <PhoneCall size={12} />
                <span>Falar com RH</span>
              </button>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white dark:bg-brand-slate-800 border-t border-slate-200 dark:border-brand-slate-700">
            <div className="flex items-center bg-slate-100 dark:bg-brand-slate-900 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-brand-dark dark:focus-within:ring-brand-accent focus-within:bg-white transition-all">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Digite sua dúvida..."
                className="flex-grow bg-transparent border-none focus:outline-none text-xs sm:text-sm text-slate-800 dark:text-white py-1"
                disabled={isLoading}
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className={`ml-2 p-2 rounded-full flex-shrink-0 transition-colors ${
                  inputValue.trim() && !isLoading 
                    ? 'bg-brand-dark text-white hover:bg-brand-slate-800' 
                    : 'bg-slate-200 text-slate-400 dark:bg-brand-slate-700 dark:text-brand-slate-500 cursor-not-allowed'
                }`}
                aria-label="Enviar mensagem"
              >
                <Send size={14} className={inputValue.trim() && !isLoading ? 'translate-x-0.5' : ''} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
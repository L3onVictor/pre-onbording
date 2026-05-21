import React from 'react';
import { DocumentSummaryData } from '../types';
import { FileText, Clock, BookOpen, Download, CheckCircle2 } from 'lucide-react';

interface DocumentSummaryProps {
  summary: DocumentSummaryData;
  onDownload?: () => void;
}

const DocumentSummary: React.FC<DocumentSummaryProps> = ({ summary, onDownload }) => {
  return (
    <div className="bg-white dark:bg-brand-slate-800 rounded-2xl border border-slate-100 dark:border-brand-slate-700 overflow-hidden shadow-sm">
      {/* Document Header */}
      <div className="bg-brand-dark text-white p-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-brand-light/10 rounded-xl">
            <FileText className="text-brand-accent" size={24} />
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg">{summary.title}</h4>
            <p className="text-xs text-brand-light">Resumo do Documento de Boas-Vindas</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-xs text-brand-light">
          <span className="flex items-center space-x-1">
            <BookOpen size={14} />
            <span>{summary.pagesCount} págs</span>
          </span>
          <span className="flex items-center space-x-1">
            <Clock size={14} />
            <span>{summary.readTime} leitura</span>
          </span>
        </div>
      </div>

      {/* Document Body */}
      <div className="p-6 space-y-6">
        {/* Overview */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider">Visão Geral</h5>
          <p className="text-sm text-brand-slate-600 dark:text-brand-slate-300 leading-relaxed">
            {summary.overview}
          </p>
        </div>

        {/* Highlights */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-brand-dark dark:text-brand-accent uppercase tracking-wider">Pontos de Destaque</h5>
          <div className="grid grid-cols-1 gap-3">
            {summary.highlights.map((highlight, index) => (
              <div 
                key={index}
                className="p-4 bg-slate-50 dark:bg-brand-slate-900 rounded-xl border border-slate-100 dark:border-brand-slate-700 flex items-start space-x-3"
              >
                <CheckCircle2 className="text-brand-dark dark:text-brand-accent mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h6 className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">{highlight.title}</h6>
                  <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 leading-relaxed">{highlight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Document Footer */}
      <div className="p-4 bg-slate-50 dark:bg-brand-slate-900 border-t border-slate-100 dark:border-brand-slate-700 flex justify-end">
        <button
          onClick={onDownload}
          className="px-5 py-2.5 bg-brand-dark hover:bg-brand-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm transition-colors flex items-center justify-center space-x-2 shadow-sm"
        >
          <Download size={16} />
          <span>Baixar PDF Completo</span>
        </button>
      </div>
    </div>
  );
};

export default DocumentSummary;
import React, { useState } from 'react';
import { LibraryItem } from '../types';
import { Search, Play, FileText, ExternalLink, Filter } from 'lucide-react';

interface LibraryProps {
  libraryItems: LibraryItem[];
}

const Library: React.FC<LibraryProps> = ({ libraryItems }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Cultura', 'Benefícios', 'Estrutura', 'Negócio', 'Geral'];

  const filteredItems = libraryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play size={16} className="text-red-500" />;
      case 'pdf': return <FileText size={16} className="text-blue-500" />;
      case 'link': return <ExternalLink size={16} className="text-green-500" />;
      default: return <FileText size={16} className="text-slate-500" />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark dark:text-white mb-2 tracking-tight">
          Biblioteca de Conteúdos
        </h2>
        <p className="text-sm sm:text-base text-brand-slate-600 dark:text-brand-slate-300">
          Acesse vídeos, PDFs e links institucionais para se aprofundar no ecossistema da Brasil TecPar.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search Input */}
        <div className="flex-grow relative">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar conteúdos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-brand-slate-800 border border-slate-200 dark:border-brand-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark dark:focus:ring-brand-accent transition-all"
          />
        </div>

        {/* Category Filters (Horizontal Scroll on Mobile) */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          <Filter size={16} className="text-slate-400 hidden md:block" />
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all focus:outline-none
                ${selectedCategory === category
                  ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-sm'
                  : 'bg-white dark:bg-brand-slate-800 text-slate-600 dark:text-brand-slate-300 border border-slate-200 dark:border-brand-slate-700 hover:bg-slate-50'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white dark:bg-brand-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-brand-slate-700 flex flex-col hover:shadow-md transition-shadow duration-200"
            >
              {/* Thumbnail */}
              <div className="aspect-video w-full bg-slate-100 dark:bg-brand-slate-900 relative overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/60 text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {item.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div className="mb-4">
                  <div className="flex items-center space-x-1.5 mb-2">
                    {getTypeIcon(item.type)}
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-800 dark:text-white mb-2 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-slate-500 dark:text-brand-slate-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.url}
                  className="w-full py-2.5 bg-slate-50 dark:bg-brand-slate-900 hover:bg-slate-100 dark:hover:bg-brand-slate-700 text-brand-dark dark:text-brand-accent font-bold rounded-xl text-xs text-center transition-colors border border-slate-100 dark:border-brand-slate-700 flex items-center justify-center space-x-1.5"
                >
                  <span>Acessar Conteúdo</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-brand-slate-800 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
          <p className="text-slate-500 dark:text-brand-slate-400">Nenhum conteúdo encontrado para os filtros selecionados.</p>
        </div>
      )}
    </div>
  );
};

export default Library;
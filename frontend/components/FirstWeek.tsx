import React, { useState } from 'react';
import { FIRST_WEEK_SCHEDULE } from '../constants';
import { Calendar, Clock, Users, Laptop, Briefcase, BookOpen, Smile, Settings, Eye, TrendingUp, CheckSquare, Award, MessageSquare } from 'lucide-react';

const FirstWeek: React.FC = () => {
  const [activeDay, setActiveDay] = useState(0);

  const getEventIcon = (iconName: string) => {
    const props = { size: 18, className: "text-brand-dark dark:text-brand-accent" };
    switch (iconName) {
      case 'users': return <Users {...props} />;
      case 'laptop': return <Laptop {...props} />;
      case 'briefcase': return <Briefcase {...props} />;
      case 'book-open': return <BookOpen {...props} />;
      case 'smile': return <Smile {...props} />;
      case 'settings': return <Settings {...props} />;
      case 'eye': return <Eye {...props} />;
      case 'trending-up': return <TrendingUp {...props} />;
      case 'check-square': return <CheckSquare {...props} />;
      case 'award': return <Award {...props} />;
      case 'message-square': return <MessageSquare {...props} />;
      default: return <Calendar {...props} />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark dark:text-white mb-2 tracking-tight">
          Sua Primeira Semana
        </h2>
        <p className="text-sm sm:text-base text-brand-slate-600 dark:text-brand-slate-300">
          Confira o cronograma sugerido para os seus primeiros 5 dias oficiais na Brasil Techpar.
        </p>
      </div>

      {/* Day Selector Tabs (Horizontal Scroll on Mobile) */}
      <div className="flex space-x-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
        {FIRST_WEEK_SCHEDULE.map((day, index) => (
          <button
            key={index}
            onClick={() => setActiveDay(index)}
            className={`px-5 py-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all focus:outline-none flex flex-col items-start min-w-[140px]
              ${activeDay === index
                ? 'bg-brand-dark text-white dark:bg-brand-accent dark:text-brand-dark shadow-md'
                : 'bg-white dark:bg-brand-slate-800 text-slate-600 dark:text-brand-slate-300 border border-slate-200 dark:border-brand-slate-700 hover:bg-slate-50'}`}
          >
            <span className="opacity-75 text-[10px] uppercase tracking-wider mb-0.5">Dia {index + 1}</span>
            <span className="text-sm font-extrabold">{day.day.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Active Day Timeline */}
      <div className="bg-white dark:bg-brand-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-brand-slate-700">
        <div className="mb-6 border-b border-slate-100 dark:border-brand-slate-700 pb-4">
          <h3 className="text-xl font-bold text-brand-dark dark:text-white">
            {FIRST_WEEK_SCHEDULE[activeDay].day}
          </h3>
          <p className="text-sm text-brand-slate-500 dark:text-brand-slate-400">
            Foco do dia: <span className="font-semibold text-slate-700 dark:text-white">{FIRST_WEEK_SCHEDULE[activeDay].title}</span>
          </p>
        </div>

        {/* Timeline Events */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-100 dark:border-brand-slate-700 space-y-8">
          {FIRST_WEEK_SCHEDULE[activeDay].events.map((event, index) => (
            <div key={index} className="relative">
              {/* Timeline Node */}
              <div className="absolute -left-[35px] sm:-left-[41px] top-0.5 w-8 h-8 rounded-full bg-slate-50 dark:bg-brand-slate-900 border-2 border-brand-dark dark:border-brand-accent flex items-center justify-center">
                {getEventIcon(event.icon)}
              </div>

              {/* Event Details */}
              <div className="bg-slate-50 dark:bg-brand-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-brand-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <span className="flex items-center text-xs font-bold text-brand-dark dark:text-brand-accent">
                    <Clock size={14} className="mr-1" />
                    {event.time}
                  </span>
                </div>
                <h4 className="font-bold text-base text-slate-800 dark:text-white mb-1">
                  {event.title}
                </h4>
                <p className="text-xs sm:text-sm text-brand-slate-500 dark:text-brand-slate-400 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FirstWeek;
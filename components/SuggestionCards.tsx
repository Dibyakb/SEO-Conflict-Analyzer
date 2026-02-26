import React from 'react';
import { ContentSuggestion } from '../types';
import { Lightbulb, ArrowRight, GitMerge, MoveRight, Layers, TrendingUp } from 'lucide-react';

interface SuggestionCardsProps {
  suggestions: ContentSuggestion[];
}

const SuggestionCards: React.FC<SuggestionCardsProps> = ({ suggestions }) => {
  
  const getIcon = (action: string) => {
    const a = action.toLowerCase();
    if (a.includes('merge')) return <GitMerge className="w-5 h-5" />;
    if (a.includes('pivot') || a.includes('shift')) return <MoveRight className="w-5 h-5" />;
    if (a.includes('expand') || a.includes('new')) return <Layers className="w-5 h-5" />;
    return <TrendingUp className="w-5 h-5" />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'bg-emerald-500 text-white';
        case 'Medium': return 'bg-yellow-500 text-black';
        case 'Low': return 'bg-slate-600 text-white';
        default: return 'bg-slate-600';
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="w-6 h-6 text-yellow-400" />
        <h3 className="text-xl font-bold text-white">Content Opportunities & Suggestions</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {suggestions.map((item, idx) => (
          <div key={idx} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl hover:border-slate-500 transition-all group flex flex-col h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 bg-slate-900 rounded-lg text-blue-400 border border-slate-700/50 group-hover:bg-blue-500/10 group-hover:text-blue-300 transition-colors">
                {getIcon(item.action)}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md ${getPriorityColor(item.priority)}`}>
                {item.priority} Priority
              </span>
            </div>
            
            <div className="mb-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.action}</span>
            </div>
            
            <h4 className="text-lg font-bold text-white mb-3 leading-snug">{item.title}</h4>
            
            <p className="text-slate-400 text-sm leading-relaxed flex-grow">
              {item.description}
            </p>

            <div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center text-blue-400 text-xs font-semibold uppercase tracking-wider group-hover:text-blue-300 cursor-pointer">
              <span>View Strategy</span>
              <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestionCards;
import React from 'react';
import { HistoryItem } from '../types';
import { Clock, Trash2, ArrowRight, Calendar, BarChart2 } from 'lucide-react';

interface HistoryListProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, onDelete }) => {
  if (history.length === 0) return null;

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(ts));
  };

  const getSourceDisplay = (url: string, content: string) => {
      if (url) return url;
      if (content) return `${content.substring(0, 40)}...`;
      return "Empty";
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 animate-fade-in-up pb-20">
      <div className="flex items-center gap-2 mb-4 px-2">
        <Clock className="w-5 h-5 text-slate-400" />
        <h3 className="text-lg font-semibold text-slate-300">Recent Analyses</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group relative bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 rounded-xl p-4 cursor-pointer transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2 mb-2">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-slate-700/50 text-slate-300 border-slate-600">
                        <BarChart2 className="w-3 h-3"/> SERP & Context
                    </span>

                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        item.result.serp.competitionLevel === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        item.result.serp.competitionLevel === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                        'bg-green-500/10 text-green-400 border-green-500/20'
                    }`}>
                        {item.result.serp.competitionLevel} Risk
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 ml-auto sm:ml-0">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.timestamp)}
                    </span>
                </div>
                
                <h4 className="text-white font-medium truncate pr-8">{item.result.serp.verdictTitle}</h4>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-2 text-xs text-slate-400">
                    <span className="truncate max-w-[150px] hover:text-blue-400" title={item.url1 || item.content1}>{getSourceDisplay(item.url1, item.content1)}</span>
                    <span className="hidden sm:inline opacity-30">vs</span>
                    <span className="truncate max-w-[150px] hover:text-purple-400" title={item.url2 || item.content2}>{getSourceDisplay(item.url2, item.content2)}</span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                    onClick={(e) => onDelete(item.id, e)}
                    className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors z-10"
                    title="Delete from history"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
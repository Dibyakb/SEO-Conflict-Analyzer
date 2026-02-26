import React, { useState } from 'react';
import { CompleteAnalysisResult, GroundingSource, AnalysisMode } from '../types';
import { AlertTriangle, CheckCircle, Search, ExternalLink, Zap, Layers, BarChart2, AlignLeft } from 'lucide-react';
import VennDiagram from './VennDiagram';
import SuggestionCards from './SuggestionCards';

interface ResultsDisplayProps {
  data: CompleteAnalysisResult;
  sources: GroundingSource[];
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data, sources }) => {
  const [mode, setMode] = useState<AnalysisMode>('serp');

  // Select the active data based on mode
  const currentData = mode === 'serp' ? data.serp : data.context;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Medium': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Low': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      default: return 'text-green-400 bg-green-400/10 border-green-400/20';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'High': return <AlertTriangle className="w-6 h-6" />;
      case 'Medium': return <Zap className="w-6 h-6" />;
      default: return <CheckCircle className="w-6 h-6" />;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in-up">
      
      {/* Report Toggle */}
      <div className="flex justify-center">
          <div className="bg-slate-800 p-1 rounded-xl flex items-center border border-slate-700 shadow-xl">
              <button
                  type="button"
                  onClick={() => setMode('serp')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                      mode === 'serp' 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg' 
                      : 'text-slate-400 hover:text-white'
                  }`}
              >
                  <BarChart2 className="w-4 h-4" />
                  SERP Report
              </button>
              <button
                  type="button"
                  onClick={() => setMode('context')}
                  className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                      mode === 'context' 
                      ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg' 
                      : 'text-slate-400 hover:text-white'
                  }`}
              >
                  <AlignLeft className="w-4 h-4" />
                  Context Report
              </button>
          </div>
      </div>

      {/* Executive Summary */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-slate-700 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${mode === 'serp' ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'}`}>
                    {mode === 'serp' ? 'Search Analysis' : 'Context Analysis'}
                </span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{currentData.verdictTitle}</h2>
            <p className="text-slate-400 text-sm">
                {mode === 'serp' 
                ? "Based on Google Search ranking potential & keyword overlap."
                : "Based on semantic content similarity & topic duplication."}
            </p>
          </div>
          <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border ${getLevelColor(currentData.competitionLevel)}`}>
            {getLevelIcon(currentData.competitionLevel)}
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-wider opacity-80 font-semibold">
                {mode === 'serp' ? 'Cannibalization Risk' : 'Duplication Level'}
              </span>
              <span className="text-lg font-bold">{currentData.competitionLevel}</span>
            </div>
          </div>
        </div>
        
        <div className="prose prose-invert max-w-none">
          <p className="text-slate-300 leading-relaxed text-lg">{currentData.analysis}</p>
        </div>
      </div>

      {/* VISUALIZATION SECTION */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
         <VennDiagram data={currentData} />
      </div>

      {/* Query Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* URL 1 Unique */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800 transition-colors">
          <h3 className="text-blue-400 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            {mode === 'serp' ? 'Unique Keywords #1' : 'Unique Topics #1'}
          </h3>
          {currentData.url1UniqueQueries.length > 0 ? (
            <ul className="space-y-3">
              {currentData.url1UniqueQueries.slice(0, 10).map((q, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300 text-sm bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                  <Search className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                  {q}
                </li>
              ))}
              {currentData.url1UniqueQueries.length > 10 && (
                 <li className="text-xs text-slate-500 text-center pt-2">
                    + {currentData.url1UniqueQueries.length - 10} more
                 </li>
              )}
            </ul>
          ) : (
            <p className="text-slate-500 italic">No unique angles found.</p>
          )}
        </div>

        {/* Competing Queries (Center) */}
        <div className="bg-slate-800 border border-red-500/30 shadow-[0_0_30px_-10px_rgba(239,68,68,0.2)] rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            {mode === 'serp' ? <AlertTriangle className="w-5 h-5 text-red-500" /> : <Layers className="w-5 h-5 text-red-500" />}
            {mode === 'serp' ? 'Shared Queries' : 'Shared Themes'}
          </h3>
          <p className="text-xs text-slate-400 mb-4">
              {mode === 'serp' ? 'Direct keyword overlap detected here.' : 'Semantic content overlap detected here.'}
          </p>
          {currentData.competingQueries.length > 0 ? (
            <ul className="space-y-3">
              {currentData.competingQueries.slice(0, 10).map((q, i) => (
                <li key={i} className="flex items-start gap-2 text-white font-medium text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  <Zap className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  {q}
                </li>
              ))}
              {currentData.competingQueries.length > 10 && (
                 <li className="text-xs text-slate-500 text-center pt-2">
                    + {currentData.competingQueries.length - 10} more
                 </li>
              )}
            </ul>
          ) : (
             <div className="flex flex-col items-center justify-center h-40 text-slate-500">
               <CheckCircle className="w-10 h-10 mb-2 opacity-50" />
               <p>No significant overlap.</p>
             </div>
          )}
        </div>

        {/* URL 2 Unique */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800 transition-colors">
          <h3 className="text-purple-400 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            {mode === 'serp' ? 'Unique Keywords #2' : 'Unique Topics #2'}
          </h3>
          {currentData.url2UniqueQueries.length > 0 ? (
            <ul className="space-y-3">
              {currentData.url2UniqueQueries.slice(0, 10).map((q, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300 text-sm bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                  <Search className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                  {q}
                </li>
              ))}
               {currentData.url2UniqueQueries.length > 10 && (
                 <li className="text-xs text-slate-500 text-center pt-2">
                    + {currentData.url2UniqueQueries.length - 10} more
                 </li>
              )}
            </ul>
          ) : (
            <p className="text-slate-500 italic">No unique angles found.</p>
          )}
        </div>

      </div>

      {/* SUGGESTIONS SECTION */}
      {currentData.contentSuggestions && currentData.contentSuggestions.length > 0 && (
        <SuggestionCards suggestions={currentData.contentSuggestions} />
      )}

      {/* Sources / Grounding */}
      {sources.length > 0 && (
        <div className="pt-6 border-t border-slate-800">
          <h4 className="text-xs font-semibold uppercase text-slate-500 tracking-wider mb-3">Google Search Sources</h4>
          <div className="flex flex-wrap gap-2">
            {sources.map((source, idx) => (
              <a 
                key={idx}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-full text-xs text-slate-400 hover:text-white hover:border-slate-500 transition-colors truncate max-w-xs"
              >
                <div className="w-4 h-4 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <img 
                    src={`https://www.google.com/s2/favicons?domain=${new URL(source.uri).hostname}`} 
                    alt="favicon" 
                    className="w-3 h-3"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <span className="truncate">{source.title}</span>
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
import React, { useState, useEffect } from 'react';
import { Layers, Activity } from 'lucide-react';
import InputForm from './components/InputForm';
import ResultsDisplay from './components/ResultsDisplay';
import HistoryList from './components/HistoryList';
import { analyzeSeoCompetition } from './services/geminiService';
import { getHistory, saveToHistory, deleteFromHistory } from './services/historyService';
import { AnalysisState, HistoryItem } from './types';

const App: React.FC = () => {
  // Input State
  const [url1, setUrl1] = useState('');
  const [url2, setUrl2] = useState('');
  const [content1, setContent1] = useState('');
  const [content2, setContent2] = useState('');
  
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    result: null,
    error: null,
    groundingSources: [],
  });

  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleAnalyze = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null, result: null }));
    
    try {
      const { data, sources } = await analyzeSeoCompetition(url1, content1, url2, content2);
      
      // Update result state
      setState({
        isLoading: false,
        result: data,
        error: null,
        groundingSources: sources,
      });

      // Save to history and update state
      const updatedHistory = saveToHistory(url1, content1, url2, content2, data, sources);
      setHistory(updatedHistory);

    } catch (err: any) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err.message || 'An unexpected error occurred while analyzing the inputs.',
      }));
    }
  };

  const handleSelectHistory = (item: HistoryItem) => {
    // Restore state from history item
    setUrl1(item.url1 || '');
    setContent1(item.content1 || '');
    setUrl2(item.url2 || '');
    setContent2(item.content2 || '');

    setState({
        isLoading: false,
        result: item.result,
        groundingSources: item.sources,
        error: null
    });
    // Scroll to top to see results
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering selection
    const updated = deleteFromHistory(id);
    setHistory(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                SEO Conflict Analyzer
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">Powered by Gemini & Google Search</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            <span className="text-xs font-medium text-slate-300">Live Search Data</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center px-4 py-12 w-full">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            Stop Keyword <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Cannibalization</span>
          </h2>
          <p className="text-lg text-slate-400">
            Compare two articles to identify SERP competition and Contextual overlap.
            Provide URLs or Content to get a full 360° analysis.
          </p>
        </div>

        <InputForm 
            url1={url1} onUrl1Change={setUrl1}
            url2={url2} onUrl2Change={setUrl2}
            content1={content1} onContent1Change={setContent1}
            content2={content2} onContent2Change={setContent2}
            onAnalyze={handleAnalyze} 
            isLoading={state.isLoading} 
        />

        {state.error && (
          <div className="w-full max-w-2xl p-4 bg-red-900/20 border border-red-500/50 text-red-200 rounded-xl flex items-start gap-3 mb-8">
            <Activity className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold">Analysis Failed</p>
              <p className="text-sm opacity-80">{state.error}</p>
              <p className="text-xs mt-2 opacity-60">Try checking your inputs or try again in a few moments.</p>
            </div>
          </div>
        )}

        {state.result && (
          <ResultsDisplay data={state.result} sources={state.groundingSources} />
        )}

        {/* History Section */}
        <HistoryList 
            history={history} 
            onSelect={handleSelectHistory} 
            onDelete={handleDeleteHistory} 
        />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-800/50">
        <p>&copy; {new Date().getFullYear()} SEO Conflict Analyzer. Powered by Google Gemini 3.</p>
      </footer>
    </div>
  );
};

export default App;
import React, { useState, useEffect } from 'react';
import { Search, Globe, Sparkles } from 'lucide-react';

interface InputFormProps {
  url1: string;
  url2: string;
  content1: string;
  content2: string;
  
  onUrl1Change: (val: string) => void;
  onUrl2Change: (val: string) => void;
  onContent1Change: (val: string) => void;
  onContent2Change: (val: string) => void;
  
  onAnalyze: () => Promise<void>;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ 
  url1, url2, content1, content2,
  onUrl1Change, onUrl2Change, onContent1Change, onContent2Change,
  onAnalyze, isLoading 
}) => {
  const [error, setError] = useState('');

  // Clear error when inputs change
  useEffect(() => {
    if (error) setError('');
  }, [url1, url2, content1, content2]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation: At least one input (Url or Content) per side
    const side1Valid = url1.trim() || content1.trim();
    const side2Valid = url2.trim() || content2.trim();

    if (!side1Valid || !side2Valid) {
      setError('Please provide at least a URL or Content for BOTH articles.');
      return;
    }
    setError('');
    onAnalyze();
  };

  const renderInputColumn = (
    label: string, 
    colorClass: string,
    urlValue: string,
    setUrl: (v: string) => void,
    contentValue: string,
    setContent: (v: string) => void,
    placeholderUrl: string
  ) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Globe className={`w-4 h-4 ${colorClass}`} />
        <h3 className={`text-sm font-bold uppercase tracking-wider ${colorClass}`}>{label}</h3>
      </div>
      
      {/* URL Input */}
      <div className="relative group">
         <label className="text-xs text-slate-400 font-medium mb-1 block">Article URL</label>
          <input
            type="url"
            placeholder={placeholderUrl}
            value={urlValue}
            onChange={(e) => setUrl(e.target.value)}
            disabled={isLoading}
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-600"
          />
      </div>

      {/* Content Input */}
      <div className="relative group">
         <label className="text-xs text-slate-400 font-medium mb-1 block">Article Content / Draft</label>
          <textarea
            placeholder="Paste raw text here for deeper context analysis..."
            value={contentValue}
            onChange={(e) => setContent(e.target.value)}
            disabled={isLoading}
            rows={8}
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-600 resize-none leading-relaxed scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
          />
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-6xl mx-auto mb-10">
      <form onSubmit={handleSubmit} className="bg-slate-800/50 border border-slate-700 p-6 md:p-8 rounded-2xl shadow-xl backdrop-blur-sm">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative">
          {/* Vertical Separator for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-700/50 -translate-x-1/2"></div>

          {/* Left Column */}
          {renderInputColumn(
            "Article #1",
            "text-blue-400",
            url1, onUrl1Change,
            content1, onContent1Change,
            "https://example.com/article-1"
          )}

          {/* Right Column */}
          {renderInputColumn(
            "Article #2",
            "text-purple-400",
            url2, onUrl2Change,
            content2, onContent2Change,
            "https://example.com/article-2"
          )}
        </div>

        {error && <p className="text-red-400 text-sm mt-6 text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">{error}</p>}

        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={isLoading}
            className={`
              relative overflow-hidden group flex items-center gap-2 px-12 py-4 rounded-full font-bold text-white shadow-lg transition-all
              ${isLoading 
                ? 'bg-slate-700 cursor-not-allowed opacity-70' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/25 active:scale-95'
              }
            `}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Running Full Analysis...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Analyze Competition</span>
                <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
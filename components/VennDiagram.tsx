import React from 'react';
import { ComparisonResult } from '../types';

interface VennDiagramProps {
  data: ComparisonResult;
}

const VennDiagram: React.FC<VennDiagramProps> = ({ data }) => {
  const url1Count = data.url1UniqueQueries.length;
  const url2Count = data.url2UniqueQueries.length;
  const sharedCount = data.competingQueries.length;
  const total = url1Count + url2Count + sharedCount;
  
  // Prevent division by zero
  const safeTotal = total === 0 ? 1 : total;

  return (
    <div className="w-full flex flex-col items-center justify-center py-8">
      <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-8">Keyword Overlap Visualization</h3>
      
      <div className="relative w-full max-w-lg h-64 flex items-center justify-center">
        
        {/* URL 1 Circle (Left) */}
        <div className="absolute left-1/2 -translate-x-[60%] w-48 h-48 rounded-full bg-blue-500/20 border-2 border-blue-500/50 flex flex-col items-center justify-center z-10 backdrop-blur-sm transition-transform hover:scale-105 duration-300">
          <div className="text-3xl font-bold text-blue-100">{url1Count}</div>
          <div className="text-xs text-blue-300 font-medium uppercase mt-1">Unique</div>
        </div>

        {/* URL 2 Circle (Right) */}
        <div className="absolute left-1/2 translate-x-[calc(-40%)] w-48 h-48 rounded-full bg-purple-500/20 border-2 border-purple-500/50 flex flex-col items-center justify-center z-10 backdrop-blur-sm transition-transform hover:scale-105 duration-300">
          <div className="text-3xl font-bold text-purple-100">{url2Count}</div>
          <div className="text-xs text-purple-300 font-medium uppercase mt-1">Unique</div>
        </div>

        {/* Intersection Zone (Visual only, creates the 'middle' effect) */}
        <div className="absolute left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center w-24">
          <div className="text-4xl font-extrabold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">{sharedCount}</div>
          <div className="text-[10px] text-white/90 font-bold uppercase tracking-wider bg-red-500/80 px-2 py-0.5 rounded-full mt-1 backdrop-blur-sm shadow-lg">Shared</div>
        </div>
        
      </div>

      {/* Legend / Stats Bar */}
      <div className="w-full max-w-2xl mt-4 grid grid-cols-3 gap-2 px-4">
         <div className="text-center">
            <div className="h-1.5 w-full bg-blue-500/30 rounded-full mb-2 overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${(url1Count/safeTotal)*100}%` }}></div>
            </div>
            <p className="text-xs text-slate-400">URL 1 Focus</p>
         </div>
         <div className="text-center">
            <div className="h-1.5 w-full bg-red-500/30 rounded-full mb-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 via-red-500 to-purple-500" style={{ width: `${(sharedCount/safeTotal)*100}%` }}></div>
            </div>
            <p className="text-xs text-white font-bold">Conflict ({data.overlapScore}%)</p>
         </div>
         <div className="text-center">
            <div className="h-1.5 w-full bg-purple-500/30 rounded-full mb-2 overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: `${(url2Count/safeTotal)*100}%` }}></div>
            </div>
            <p className="text-xs text-slate-400">URL 2 Focus</p>
         </div>
      </div>
    </div>
  );
};

export default VennDiagram;
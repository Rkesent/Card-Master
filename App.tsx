import React, { useState, useEffect } from 'react';
import { Card } from './components/Card';
import { ResultView } from './components/ResultView';
import { calculateScore } from './utils/gameLogic';
import { CalculationResult } from './types';
import { RotateCcw, Delete } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Available inputs: 1 (Ace) through 9
  const inputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  useEffect(() => {
    if (selectedCards.length === 5) {
      const res = calculateScore(selectedCards);
      setResult(res);
      setShowResult(true);
    } else {
      setResult(null);
      setShowResult(false);
    }
  }, [selectedCards]);

  const handleInput = (value: number) => {
    if (selectedCards.length < 5) {
      setSelectedCards(prev => [...prev, value]);
    }
  };

  const handleDelete = () => {
    setSelectedCards(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setSelectedCards([]);
    setResult(null);
    setShowResult(false);
  };

  return (
    // THEME UPDATE: Deep Red Background
    <div className="min-h-screen bg-[#2a0404] text-amber-50 flex items-center justify-center p-4 font-sans overflow-hidden fixed inset-0 bg-[radial-gradient(circle_at_top,_#7f1d1d_0%,_#2a0404_60%)]">
      <div className="w-full max-w-md flex flex-col justify-center h-full max-h-[800px] py-4 md:py-8 z-10">
        
        {/* Selected Cards Display Slot */}
        <div className="bg-[#4a0e0e] rounded-3xl p-6 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] border border-amber-900/50 flex items-center justify-center min-h-[140px] my-6 relative overflow-hidden ring-1 ring-white/5">
            {/* Background pattern for texture */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fcd34d_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative flex gap-2 sm:gap-3 z-10">
              {Array.from({ length: 5 }).map((_, idx) => {
                const val = selectedCards[idx];
                return val ? (
                  <Card 
                    key={idx} 
                    value={val} 
                    className="animate-in zoom-in duration-200 shadow-xl"
                  />
                ) : (
                  // Empty Slot Placeholder - Themed
                  // Updated size classes to match Card component (w-12 h-16 md:w-16 md:h-24)
                  <div key={idx} className="w-12 h-16 md:w-16 md:h-24 rounded-lg border-2 border-dashed border-amber-900/40 bg-black/20 flex items-center justify-center group shrink-0">
                    <span className="text-amber-900/60 text-xs font-mono group-hover:text-amber-700 transition-colors">{idx + 1}</span>
                  </div>
                );
              })}
            </div>
        </div>

        {/* Keypad - Themed Gold/Red */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-[#4a0e0e]/80 backdrop-blur-md rounded-3xl border border-amber-900/30 shadow-2xl">
          {inputs.map((num) => (
            <button
              key={num}
              onClick={() => handleInput(num)}
              disabled={selectedCards.length >= 5}
              className="group relative h-16 sm:h-20 bg-[#2a0404] hover:bg-[#3d0808] active:bg-[#1a0202] rounded-2xl flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed border-b-[3px] border-black/50 active:border-b-0 active:translate-y-[3px] touch-manipulation shadow-lg"
            >
              <span className="text-2xl font-bold text-amber-100 group-hover:text-white font-serif">
                {num === 1 ? 'A' : num}
              </span>
            </button>
          ))}
          
          {/* Action Buttons */}
          <button 
            onClick={handleDelete}
            disabled={selectedCards.length === 0}
            className="col-span-1 h-16 sm:h-20 bg-[#2a0404]/50 hover:bg-[#3d0808]/50 text-amber-200/50 hover:text-red-400 rounded-2xl flex items-center justify-center transition-colors border-b-[3px] border-transparent active:translate-y-[3px] touch-manipulation"
          >
            <Delete className="w-6 h-6" />
          </button>
          
          <button disabled className="col-span-1 h-16 sm:h-20 opacity-0 pointer-events-none"></button>

          <button 
            onClick={handleClear}
            className="col-span-1 h-16 sm:h-20 bg-gradient-to-br from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white rounded-2xl flex items-center justify-center transition-all shadow-lg border-b-[3px] border-red-950 active:border-b-0 active:translate-y-[3px] touch-manipulation"
          >
            <RotateCcw className="w-6 h-6 text-amber-100" />
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-4">
             <p className="text-[10px] text-amber-900/60 font-serif">新春特别版 · Poker NiuNiu</p>
        </div>

      </div>
      
      {/* Result Overlay */}
      {showResult && result && (
        <ResultView result={result} onClose={() => setShowResult(false)} />
      )}
    </div>
  );
};

export default App;

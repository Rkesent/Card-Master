import React, { useState, useEffect } from 'react';
import { CalculationResult } from '../types';
import { Card } from './Card';
import { FireworksCanvas } from './FireworksCanvas';
import { XCircle, X, Frown, Award, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import { GoogleGenAI } from "@google/genai";

interface ResultViewProps {
  result: CalculationResult | null;
  onClose: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ result, onClose }) => {
  const [greeting, setGreeting] = useState<string>('');

  const { hasBase, isGrandSlam, finalScore, baseCards, pointCards, rawPointSum } = result || {
    hasBase: false, isGrandSlam: false, finalScore: 0, baseCards: [], pointCards: [], rawPointSum: 0
  };

  // Convert number to Chinese character (formal/uppercase form)
  const toChineseNumber = (num: number): string => {
    const chineseNumbers = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾'];
    return chineseNumbers[num] || String(num);
  };

  // Initialize greeting with a default value to prevent empty flash
  useEffect(() => {
    setGreeting(isGrandSlam ? "牛气冲天" : "恭喜发财");
  }, [isGrandSlam]);

  // Fetch dynamic greeting from Gemini API
  useEffect(() => {
    if (!result || !result.hasBase) return;

    const fetchGreeting = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Varies the prompt slightly based on the result for better context
        const context = isGrandSlam ? "a perfect victory (Grand Slam)" : "a winning score";
        const prompt = `Generate a single 4-character Chinese New Year auspicious idiom (Chengyu) for ${context} in a card game. It should be festive and imply wealth or good luck. Return ONLY the 4 Chinese characters. No pinyin, no english. Examples: 招财进宝, 五福临门, 财运亨通.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });

        const text = response.text?.trim();
        // Simple cleanup to ensure we just get the characters
        const cleanText = text?.replace(/[^\u4e00-\u9fa5]/g, '');

        if (cleanText && cleanText.length >= 2 && cleanText.length <= 8) {
           setGreeting(cleanText);
        }
      } catch (error) {
        console.error("Error fetching greeting:", error);
        // Keep default greeting on error
      }
    };

    fetchGreeting();
  }, [result, isGrandSlam]);

  if (!result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      
      {/* Visual Effects Layer */}
      {hasBase && (
        <FireworksCanvas mode={isGrandSlam ? 'grand' : 'confetti'} />
      )}

      <div 
        className={clsx(
          "relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 z-10",
          // Main Container Border
          "bg-[#2a0404] ring-1 ring-[#fcd34d]/20"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white/70 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        {!hasBase ? (
          // FAILURE STATE
          <div className="p-8 flex flex-col items-center justify-center text-center min-h-[320px] bg-gradient-to-b from-[#2a0404] to-[#4a0e0e]">
            {/* Styled Failure Icon */}
            <div className="w-24 h-24 bg-[#1a0202] rounded-full flex items-center justify-center mb-6 border-4 border-[#3d0808] shadow-[inset_0_4px_20px_rgba(0,0,0,0.8)] ring-1 ring-amber-900/20">
               <Frown className="w-12 h-12 text-amber-800/40" strokeWidth={1.5} />
            </div>
            
            <h2 className="text-3xl font-bold text-amber-100/80 mb-2 tracking-widest font-serif">无牛</h2>
            <p className="text-amber-200/40 text-sm mb-8 font-serif">运气欠佳，再接再厉</p>
            
            <div className="flex gap-2 justify-center opacity-70 grayscale sepia-[.5]">
              {pointCards.map((val, i) => (
                 <Card key={i} value={val} size="sm" highlight="none" className="!bg-stone-300 !border-stone-400 !text-stone-600" />
              ))}
            </div>
          </div>
        ) : (
          // SUCCESS STATE
          <div className="flex flex-col">
            {/* 
              Top Banner: RED PACKET STYLE
              Vibrant red top with a curved bottom ("The Flap").
            */}
            <div className="relative bg-[#c02323] pt-12 pb-14 flex flex-col items-center justify-center shadow-lg overflow-hidden">
               {/* Background Texture */}
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#ffeb3b_1px,transparent_1px)] [background-size:24px_24px]"></div>
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-[#9f1b1b]/30"></div>
               
               {/* Gold Circle/Halo Effect behind the card */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#fcd34d]/20 rounded-full blur-2xl animate-pulse"></div>

               {/* Central "Gold Ticket" Result */}
               <div className="relative z-10 transform transition-transform hover:scale-105 duration-300">
                  {/* The Golden Plaque */}
                  <div className="w-32 h-20 bg-gradient-to-br from-[#fff7d1] via-[#ffd700] to-[#eeb000] rounded-xl shadow-[0_8px_16px_rgba(0,0,0,0.3)] flex items-center justify-center border-[2px] border-[#fffbe6] relative">
                    {/* Inner decorative border line */}
                    <div className="absolute inset-1 border border-[#b45309]/20 rounded-lg"></div>
                    
                    {/* Score Text */}
                    <span className="text-4xl font-black text-[#78350f] tracking-tighter drop-shadow-sm font-serif">
                       {isGrandSlam ? "牛牛" : toChineseNumber(finalScore)}
                    </span>
                    
                    {/* Small Stamp */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#b91c1c] text-[#fef3c7] text-[10px] font-bold rounded-full flex items-center justify-center border border-white/30 shadow-sm rotate-12">
                      {isGrandSlam ? "魁" : "吉"}
                    </div>
                  </div>
               </div>

               {/* Dynamic Greeting Text */}
               <div className="mt-5 relative z-10 min-h-[2rem]">
                 <h2 className="text-2xl font-bold text-[#fde68a] tracking-[0.2em] drop-shadow-[0_2px_2px_rgba(180,83,9,0.8)] font-serif animate-in fade-in slide-in-from-bottom-2 duration-700">
                    {greeting}
                 </h2>
               </div>

               {/* Top Curve (The Red Packet Flap Shape) */}
               <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[120%] h-16 bg-[#c02323] rounded-[50%] shadow-[0_4px_10px_rgba(0,0,0,0.1)]"></div>
            </div>

            {/* Logic Display Section */}
            <div className="bg-[#2a0404] p-6 pt-8 space-y-4 relative z-0">
              
              {/* Base Row */}
              <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center w-12 shrink-0 space-y-1">
                     <span className="text-[10px] font-bold text-yellow-600/70 uppercase">凑整</span>
                     <span className="text-xs font-mono text-yellow-900 font-black bg-yellow-600/80 px-2 py-0.5 rounded shadow-sm border border-yellow-500/30">
                       {baseCards.reduce((a,b) => a+b, 0)}
                     </span>
                  </div>
                  
                  <div className="flex-1 bg-[#1a0505] rounded-xl p-2 flex justify-center gap-2 border border-[#fcd34d]/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                      {baseCards.map((val, i) => (
                          <Card key={`base-${i}`} value={val} size="sm" highlight="base" />
                      ))}
                  </div>
              </div>

              {/* Points Row */}
              <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center w-12 shrink-0 space-y-1">
                     <span className="text-[10px] font-bold text-red-400/70 uppercase">点数</span>
                     <span className="text-xs font-mono text-red-100 font-black bg-red-900/60 px-2 py-0.5 rounded shadow-sm border border-red-500/30">
                       {rawPointSum}
                     </span>
                  </div>
                  
                   <div className="flex-1 bg-[#1a0505] rounded-xl p-2 flex justify-center gap-2 border border-[#fcd34d]/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                      {pointCards.map((val, i) => (
                          <Card key={`point-${i}`} value={val} size="sm" highlight="point" />
                      ))}
                  </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

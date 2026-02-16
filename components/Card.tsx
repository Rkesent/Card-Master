import React from 'react';
import clsx from 'clsx';

interface CardProps {
  value: number;
  highlight?: 'base' | 'point' | 'none';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  value, 
  highlight = 'none', 
  size = 'md', 
  onClick,
  className 
}) => {
  const displayValue = value === 1 ? 'A' : value.toString();

  // Responsive Size Classes
  const sizeClasses = {
    sm: 'w-8 h-12 text-base md:w-11 md:h-16 md:text-xl lg:w-12 lg:h-18 rounded-md',
    md: 'w-12 h-16 text-xl md:w-16 md:h-24 md:text-3xl rounded-lg', 
    lg: 'w-16 h-24 text-3xl md:w-24 md:h-36 md:text-5xl rounded-xl',
  };

  // Border/Highlight classes - THEMED
  const borderClasses = {
    none: 'border-amber-200/50 bg-white text-slate-900 shadow-sm',
    // Base: Gold/Yellow for the foundation (10/20/30)
    base: 'border-yellow-500 bg-yellow-50 text-yellow-700 ring-1 md:ring-2 ring-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.5)]',
    // Point: Red/Orange for the result
    point: 'border-red-500 bg-red-50 text-red-700 ring-1 md:ring-2 ring-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]',
  };

  return (
    <div
      onClick={onClick}
      className={clsx(
        'relative flex items-center justify-center font-bold border-[1.5px] md:border-2 select-none transition-all duration-200 shrink-0',
        sizeClasses[size],
        borderClasses[highlight],
        onClick && 'cursor-pointer active:scale-95 hover:-translate-y-1',
        className
      )}
    >
      <span className="absolute top-0.5 left-1 text-[0.6em] opacity-60 leading-none">{displayValue}</span>
      <span>{displayValue}</span>
      <span className="absolute bottom-0.5 right-1 text-[0.6em] opacity-60 rotate-180 leading-none">{displayValue}</span>
      
      {/* Decorative pattern for 'none' cards to look less plain in the new theme */}
      {highlight === 'none' && (
         <div className="absolute inset-0 bg-gradient-to-br from-white via-amber-50 to-amber-100 opacity-50 rounded-[inherit] pointer-events-none"></div>
      )}
    </div>
  );
};

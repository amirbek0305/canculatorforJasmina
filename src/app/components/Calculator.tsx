import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Delete, History } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Button Component
interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  variant?: 'default' | 'action' | 'operator' | 'equals';
  icon?: React.ReactNode;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, onClick, className, variant = 'default', icon }) => {
  const baseStyles = "relative overflow-hidden rounded-full font-serif text-xl sm:text-2xl lg:text-3xl transition-all duration-200 active:scale-95 flex items-center justify-center shadow-[2px_4px_6px_rgba(0,0,0,0.3),inset_1px_1px_2px_rgba(255,255,255,0.5),inset_-2px_-2px_4px_rgba(0,0,0,0.2)]";
  
  const variants = {
    default: "bg-stone-200 text-stone-800 hover:bg-stone-100 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 border border-stone-300 dark:border-slate-600",
    action: "bg-amber-100 text-amber-900 hover:bg-amber-50 dark:bg-slate-600 dark:text-amber-100 dark:hover:bg-slate-500 border border-amber-200 dark:border-slate-500",
    operator: "bg-stone-300 text-stone-900 hover:bg-stone-200 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700 border border-stone-400 dark:border-slate-700 font-bold",
    equals: "bg-amber-600 text-white hover:bg-amber-500 dark:bg-amber-700 dark:hover:bg-amber-600 border border-amber-700 dark:border-amber-800 shadow-[2px_4px_8px_rgba(180,83,9,0.4)]"
  };

  return (
    <button
      onClick={onClick}
      className={cn(baseStyles, variants[variant], className, "h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20")}
    >
      <span className="relative z-10 drop-shadow-sm">{icon || label}</span>
      {/* Glossy highlight for that polished stone look */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
    </button>
  );
};

// Main Calculator Component
export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleNumber = (num: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleCalculate = () => {
    try {
      // Basic safe evaluation
      // Replace symbols for JS evaluation
      const expression = (equation + display)
        .replace(/×/g, '*')
        .replace(/÷/g, '/');
      
      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + expression)();
      
      const formattedResult = Number(result).toLocaleString('en-US', { maximumFractionDigits: 8 });
      const plainResult = String(result); // For next calculation logic

      setHistory(prev => [`${equation} ${display} = ${formattedResult}`, ...prev].slice(0, 10));
      setDisplay(plainResult);
      setEquation('');
    } catch (e) {
      setDisplay('Error');
      setEquation('');
    }
  };

  const buttons = [
    { label: 'C', variant: 'action' as const, onClick: handleClear },
    { label: '⌫', variant: 'action' as const, onClick: handleDelete, icon: <Delete size={20} /> },
    { label: '%', variant: 'operator' as const, onClick: () => handleOperator('%') },
    { label: '÷', variant: 'operator' as const, onClick: () => handleOperator('/') },
    { label: '7', variant: 'default' as const, onClick: () => handleNumber('7') },
    { label: '8', variant: 'default' as const, onClick: () => handleNumber('8') },
    { label: '9', variant: 'default' as const, onClick: () => handleNumber('9') },
    { label: '×', variant: 'operator' as const, onClick: () => handleOperator('*') },
    { label: '4', variant: 'default' as const, onClick: () => handleNumber('4') },
    { label: '5', variant: 'default' as const, onClick: () => handleNumber('5') },
    { label: '6', variant: 'default' as const, onClick: () => handleNumber('6') },
    { label: '-', variant: 'operator' as const, onClick: () => handleOperator('-') },
    { label: '1', variant: 'default' as const, onClick: () => handleNumber('1') },
    { label: '2', variant: 'default' as const, onClick: () => handleNumber('2') },
    { label: '3', variant: 'default' as const, onClick: () => handleNumber('3') },
    { label: '+', variant: 'operator' as const, onClick: () => handleOperator('+') },
    { label: 'hist', variant: 'action' as const, onClick: () => setShowHistory(!showHistory), icon: <History size={20} /> },
    { label: '0', variant: 'default' as const, onClick: () => handleNumber('0') },
    { label: '.', variant: 'default' as const, onClick: handleDecimal },
    { label: '=', variant: 'equals' as const, onClick: handleCalculate },
  ];

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 transition-colors duration-500
      ${isDark 
        ? 'bg-slate-900 text-slate-100' 
        : 'bg-[#f5f0e6] text-stone-800' // Cream background
      }
    `}>
      {/* Background Texture/Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
        {/* Main Tablet/Slab */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn(
            "relative rounded-[2rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-4",
            isDark
              ? "bg-slate-800 border-slate-600 shadow-black/50"
              : "bg-[#e8e4dc] border-stone-300 shadow-stone-400/50"
          )}
          style={{
             boxShadow: isDark 
               ? '20px 20px 60px #0f172a, -20px -20px 60px #334155' 
               : '20px 20px 60px #d1cdc5, -20px -20px 60px #ffffff'
          }}
        >
          {/* Decorative Corner Screws/Rivets */}
          {[
            "top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"
          ].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-3 h-3 rounded-full 
              ${isDark ? 'bg-amber-700 shadow-inner' : 'bg-amber-200 shadow-inner border border-amber-300'}
            `} />
          ))}

          {/* Header Area */}
          <div className="flex justify-between items-center mb-6 px-2">
            <h1 className="font-[Cinzel] text-2xl font-bold tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-800 dark:from-amber-400 dark:to-amber-200">
              Canculator
            </h1>
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            >
              {isDark ? <Sun className="text-amber-400" /> : <Moon className="text-stone-600" />}
            </button>
          </div>

          {/* Screen Display */}
          <div className={cn(
            "mb-6 rounded-lg p-4 font-[Cinzel] text-right shadow-inner border-2 min-h-[120px] flex flex-col justify-end overflow-hidden relative",
            isDark 
              ? "bg-slate-900 border-slate-700 text-amber-100" 
              : "bg-[#d4d8cc] border-stone-400 text-stone-900" // LCD-ish greenish grey for light mode
          )}>
            {/* Inner shadow/glare overlay */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)]" />
            
            <AnimatePresence>
              {showHistory && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="absolute top-0 left-0 right-0 bg-black/80 text-white text-xs p-2 z-20 max-h-full overflow-y-auto backdrop-blur-md"
                >
                  <div className="flex justify-between items-center mb-2 border-b border-white/20 pb-1">
                    <span>History</span>
                    <button onClick={() => setShowHistory(false)}><Delete size={12} /></button>
                  </div>
                  {history.map((h, i) => (
                    <div key={i} className="mb-1 text-right opacity-80">{h}</div>
                  ))}
                  {history.length === 0 && <div className="text-center opacity-50 italic">Empty</div>}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="text-sm opacity-60 min-h-[1.5em] tracking-wider mb-1 font-sans font-medium">
              {equation}
            </div>
            <motion.div 
              key={display}
              initial={{ y: 5, opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl sm:text-5xl font-bold tracking-wide truncate"
            >
              {display}
            </motion.div>
          </div>

          {/* Keypad Grid */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {buttons.map((btn, i) => (
              <CalculatorButton
                key={i}
                label={btn.label}
                onClick={btn.onClick}
                variant={btn.variant}
                icon={btn.icon}
              />
            ))}
          </div>

          {/* Neoclassical Pillar details on sides (decorative CSS) */}
          <div className="absolute top-[10%] bottom-[10%] -left-3 w-2 rounded-l-md border-l border-y border-stone-400/30 bg-gradient-to-r from-transparent to-stone-400/20 dark:to-slate-900/50 hidden sm:block" />
          <div className="absolute top-[10%] bottom-[10%] -right-3 w-2 rounded-r-md border-r border-y border-stone-400/30 bg-gradient-to-l from-transparent to-stone-400/20 dark:to-slate-900/50 hidden sm:block" />

        </motion.div>

        {/* Footer/Plinth text */}
        <div className="text-center mt-8 font-[Cinzel] text-xs tracking-[0.3em] opacity-50">
          DESIGNED BY HOJIEV_SSS
        </div>
      </div>
    </div>
  );
};

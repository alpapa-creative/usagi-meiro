import React, { useState } from 'react';
import MazeGame from './components/MazeGame';
import { Point } from './types';
import { LEVELS } from './constants';
import { createFireworks } from './utils/fireworks';

const App: React.FC = () => {
  // Level management (0-indexed)
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [isAllClear, setIsAllClear] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);

  // Determine active path
  const activePath = LEVELS[currentLevelIndex];

  const handleLevelComplete = () => {
    setShowNextButton(true);
  };

  const handleNextLevel = () => {
    setShowNextButton(false);
    
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
    } else {
      // All levels finished
      setIsAllClear(true);
    }
  };

  const handleRestartGame = () => {
    setIsAllClear(false);
    setCurrentLevelIndex(0);
    setShowNextButton(false);
  };

  // --------------------------------------------------------------------------
  // Render: All Clear Screen
  // --------------------------------------------------------------------------
  if (isAllClear) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-8 font-sans bg-yellow-50 relative overflow-hidden">
        {/* Simple background decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
        
        <div className="text-center z-10 space-y-6 animate-bounce">
           <div className="text-8xl">👑</div>
           <h1 className="text-5xl md:text-6xl font-black text-orange-500 drop-shadow-lg">
             ぜんぶ<br/>できたね！
           </h1>
           <p className="text-2xl font-bold text-orange-800">
             すごい！ 天才だ！
           </p>
        </div>

        <div className="z-10">
          <button 
            onClick={handleRestartGame}
            className="px-10 py-6 bg-green-500 hover:bg-green-600 text-white text-2xl font-bold rounded-full shadow-2xl border-b-8 border-green-700 active:border-b-0 active:translate-y-2 transition-all"
          >
            もういっかい 遊ぶ
          </button>
        </div>
        
        {/* Decorative bottoms */}
        <div className="absolute bottom-0 w-full text-center text-8xl opacity-50">
           🌷 🌻 🌷 🌻 🌷
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // Render: Game Screen
  // --------------------------------------------------------------------------
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-2 gap-4 font-sans bg-[#f7fee7]">
      
      <div className="text-center space-y-1">
        <h1 className="text-3xl font-bold text-[#4d7c0f] tracking-tight">
          うさぎさんを つれてって
        </h1>
        <div className="flex justify-center gap-1">
           {LEVELS.map((_, idx) => (
             <div 
               key={idx} 
               className={`w-3 h-3 rounded-full transition-all ${idx <= currentLevelIndex ? 'bg-orange-400 scale-110' : 'bg-gray-300'}`}
             />
           ))}
        </div>
      </div>

      {/* Game Container */}
      <div className="relative">
        <MazeGame 
            // Using level index as key to force full reset on level change
            key={currentLevelIndex} 
            path={activePath} 
            onComplete={handleLevelComplete} 
        />
      </div>

      {/* Controls */}
      <div className="w-full max-w-[350px] h-20 flex items-start justify-center">
        {showNextButton ? (
           <button 
             onClick={handleNextLevel}
             className="w-full py-4 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-2xl font-bold rounded-2xl shadow-[0_4px_0_rgb(194,65,12)] transition-all flex items-center justify-center gap-2 animate-pulse"
           >
             <span>
               {currentLevelIndex === LEVELS.length - 1 ? "👑 かんせい！" : "つぎへ すすむ ➔"}
             </span>
           </button>
        ) : (
            <div className="text-[#65a30d] font-bold text-lg bg-white/60 px-6 py-2 rounded-full">
                みちからはみでないようにね
            </div>
        )}
      </div>
      
      <button 
        onClick={() => window.location.reload()} 
        className="text-sm text-[#a3a3a3] underline mt-2"
      >
        さいしょに もどる
      </button>

    </div>
  );
};

export default App;
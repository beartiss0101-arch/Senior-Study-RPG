
import React, { useState } from 'react';

export const SimulationView: React.FC = () => {
  const [frontType, setFrontType] = useState<'cold' | 'warm'>('cold');

  return (
    <div className="bg-blue-50 p-6 rounded-3xl border-4 border-blue-200 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-game text-blue-900">鋒面變化觀察室</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setFrontType('cold')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition ${frontType === 'cold' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'}`}
          >
            冷鋒
          </button>
          <button 
            onClick={() => setFrontType('warm')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition ${frontType === 'warm' ? 'bg-red-500 text-white' : 'bg-white text-red-500'}`}
          >
            暖鋒
          </button>
        </div>
      </div>

      <div className="relative w-full h-64 bg-white rounded-2xl border-2 border-blue-100 overflow-hidden">
        {/* Simple Animation Simulation */}
        <div className={`absolute inset-0 transition-all duration-1000 flex items-center justify-center`}>
          {frontType === 'cold' ? (
            <div className="flex items-end w-full h-full px-4">
               <div className="w-1/2 h-full bg-blue-200 bg-opacity-50 animate-pulse flex items-center justify-center border-r-4 border-blue-500 border-dashed">
                 <span className="text-blue-700 font-bold">冷氣團 (推擠)</span>
               </div>
               <div className="w-1/2 h-full flex flex-col justify-center items-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full animate-bounce mb-2"></div>
                  <span className="text-gray-600 text-sm">暖氣團 (上升)</span>
                  <div className="text-xs text-blue-400 mt-4">容易產生強降雨</div>
               </div>
            </div>
          ) : (
            <div className="flex items-end w-full h-full px-4">
               <div className="w-1/2 h-full flex flex-col justify-center items-center">
                  <div className="w-20 h-20 bg-amber-50 rounded-full animate-pulse mb-2 border-2 border-red-200"></div>
                  <span className="text-red-700 font-bold">暖氣團 (爬升)</span>
               </div>
               <div className="w-1/2 h-full bg-blue-100 bg-opacity-30 flex items-center justify-center border-l-4 border-red-400 border-dashed">
                 <span className="text-blue-400 text-sm">冷氣團 (緩慢移動)</span>
               </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-white bg-opacity-60 rounded-xl text-sm text-gray-700 italic">
        {frontType === 'cold' 
          ? "冷鋒：當冷空氣主動移向暖空氣時，會將暖空氣迅速抬升，通常伴隨雲層增厚及短暫陣雨。" 
          : "暖鋒：暖空氣主動推向冷空氣，暖空氣沿著冷空氣邊緣緩慢爬升，通常降雨範圍較大且持久。"}
      </div>
    </div>
  );
};

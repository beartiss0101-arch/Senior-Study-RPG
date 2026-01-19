
import React from 'react';
import { GameState } from '../types';
import { Coins, Sparkles } from 'lucide-react';

interface CharacterPanelProps {
  state: GameState;
}

export const CharacterPanel: React.FC<CharacterPanelProps> = ({ state }) => {
  const progress = (state.exp / (state.level * 100)) * 100;

  // 渲染分層虛擬小人
  const renderAvatar = () => {
    return (
      <div className="relative w-32 h-32 flex items-center justify-center animate-float">
        {/* 光芒背景 */}
        <div className="absolute inset-0 bg-amber-200 rounded-full opacity-30 animate-pulse scale-110"></div>
        
        {/* 角色身體 (基礎小人) */}
        <div className="relative w-20 h-24 bg-amber-100 rounded-3xl border-4 border-amber-300 flex flex-col items-center justify-start pt-4 shadow-inner">
          
          {/* 臉部表情 */}
          <div className="flex space-x-3 mb-1 mt-2">
            <div className="w-2 h-2 bg-amber-900 rounded-full"></div>
            <div className="w-2 h-2 bg-amber-900 rounded-full"></div>
          </div>
          <div className="w-4 h-2 border-b-2 border-amber-900 rounded-full"></div>

          {/* 身體裝備 (服裝) */}
          {state.equipped.body === 'uniform' && (
            <div className="absolute inset-0 flex items-end justify-center pb-2">
              <span className="text-4xl drop-shadow-sm">👔</span>
            </div>
          )}
          {state.equipped.body === 'backpack' && (
            <div className="absolute -right-2 top-10">
              <span className="text-3xl drop-shadow-sm">🎒</span>
            </div>
          )}
        </div>

        {/* 頭部裝備 */}
        <div className="absolute -top-4 left-0 w-full flex justify-center pointer-events-none">
          {state.equipped.head === 'orange' && (
            <span className="text-4xl animate-bounce">🍊</span>
          )}
          {state.equipped.head === 'glasses' && (
            <div className="absolute top-12 flex space-x-0">
               <span className="text-3xl opacity-80">👓</span>
            </div>
          )}
          {state.equipped.head === 'grad_hat' && (
            <span className="text-4xl -rotate-12 translate-y-1">🎓</span>
          )}
        </div>

        {/* 等級裝飾 */}
        <div className="absolute -bottom-2 -right-2 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold border-2 border-white shadow-md">
          LV.{state.level}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-[40px] shadow-xl border-4 border-amber-200 relative overflow-hidden">
      {/* 背景裝飾 */}
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} className="text-amber-500" />
      </div>

      <div className="absolute top-6 right-6 flex items-center space-x-1 bg-yellow-400 px-3 py-1 rounded-full shadow-sm">
        <Coins size={16} className="text-white" />
        <span className="font-game text-white text-sm">{state.coins}</span>
      </div>

      <div className="flex flex-col items-center space-y-4">
        {renderAvatar()}
        
        <div className="text-center w-full">
          <h2 className="text-2xl font-game text-amber-900">{state.playerName}</h2>
          <p className="text-amber-600 text-xs font-bold tracking-widest uppercase mb-3">Senior High Student</p>
          
          <div className="px-8">
            <div className="flex justify-between text-[10px] font-bold text-amber-700 mb-1">
              <span>學期進度</span>
              <span>{Math.floor(progress)}%</span>
            </div>
            <div className="w-full bg-amber-50 rounded-full h-3 border border-amber-100 overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-amber-400 to-orange-400 h-full transition-all duration-1000 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full pt-2">
          <div className="bg-blue-50 p-2 rounded-2xl text-center border border-blue-100">
            <p className="text-[10px] text-blue-500 font-bold">智力</p>
            <p className="text-lg font-game text-blue-800">{state.attributes.iq}</p>
          </div>
          <div className="bg-pink-50 p-2 rounded-2xl text-center border border-pink-100">
            <p className="text-[10px] text-pink-500 font-bold">創意</p>
            <p className="text-lg font-game text-pink-800">{state.attributes.creativity}</p>
          </div>
          <div className="bg-green-50 p-2 rounded-2xl text-center border border-green-100">
            <p className="text-[10px] text-green-500 font-bold">邏輯</p>
            <p className="text-lg font-game text-green-800">{state.attributes.logic}</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

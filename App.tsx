
import React, { useState } from 'react';
import { GameState, Subject, ShopItem, SHOP_ITEMS } from './types';
import { CharacterPanel } from './components/CharacterPanel';
import { StudyArena } from './components/StudyArena';
import { SimulationView } from './components/SimulationView';
import { Shop } from './components/Shop';
import { BookOpen, GraduationCap, Microscope, Coffee, ShoppingCart, User, Sparkle, Shirt, Check } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'study' | 'sim' | 'profile' | 'shop'>('home');
  const [state, setState] = useState<GameState>({
    playerName: "未來大學生",
    level: 1,
    exp: 20,
    stamina: 80,
    maxStamina: 100,
    coins: 150,
    inventory: [],
    equipped: {
      head: null,
      body: null
    },
    attributes: {
      iq: 50,
      creativity: 30,
      logic: 40
    },
    knowledge: {
      '國文': 10,
      '英文': 15,
      '數學': 5,
      '自然': 20
    },
    currentSubject: null,
    dayCount: 1
  });

  const [notification, setNotification] = useState<string | null>(null);

  const handleStudyFinish = (gainedExp: number, gainedStat: string, gainedCoins: number) => {
    setState(prev => {
      let newExp = prev.exp + gainedExp;
      let newLevel = prev.level;
      if (newExp >= prev.level * 100) {
        newExp -= prev.level * 100;
        newLevel += 1;
        setNotification(`恭喜！你升到了等級 ${newLevel}！`);
      } else {
        setNotification(gainedCoins > 0 ? `獲得了 ${gainedExp} 經驗與 ${gainedCoins} 金幣！` : `獲得了 ${gainedExp} 經驗值！`);
      }

      const newKnowledge = { ...prev.knowledge };
      if (prev.currentSubject) {
        newKnowledge[prev.currentSubject] = Math.min(100, (newKnowledge[prev.currentSubject] || 0) + 5);
      }

      const newAttributes = { ...prev.attributes };
      if (gainedStat in newAttributes) {
        // @ts-ignore
        newAttributes[gainedStat] += 2;
      }

      return {
        ...prev,
        level: newLevel,
        exp: newExp,
        coins: prev.coins + gainedCoins,
        knowledge: newKnowledge,
        attributes: newAttributes,
        currentSubject: null
      };
    });
    setView('home');
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePurchase = (item: ShopItem) => {
    if (state.coins >= item.price) {
      setState(prev => ({
        ...prev,
        coins: prev.coins - item.price,
        inventory: [...prev.inventory, item.id]
      }));
      setNotification(`成功購買了 ${item.name}！可在衣櫥更換。`);
      setTimeout(() => setNotification(null), 2500);
    }
  };

  const handleEquip = (item: ShopItem) => {
    let isEquipping = false;
    setState(prev => {
      const newEquipped = { ...prev.equipped };
      if (item.type === 'head') {
        isEquipping = newEquipped.head !== item.id;
        newEquipped.head = newEquipped.head === item.id ? null : item.id;
      } else {
        isEquipping = newEquipped.body !== item.id;
        newEquipped.body = newEquipped.body === item.id ? null : item.id;
      }
      return { ...prev, equipped: newEquipped };
    });
    setNotification(isEquipping ? `已換上 ${item.name}` : `已卸下裝備`);
    setTimeout(() => setNotification(null), 1500);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-[#FDF6E3] relative flex flex-col shadow-2xl overflow-hidden border-x border-amber-100 font-sans">
      {/* Top Header */}
      <header className="p-4 bg-white flex justify-between items-center shadow-sm z-10 border-b border-amber-50">
        <div className="flex items-center space-x-2">
          <div className="bg-amber-400 p-1.5 rounded-lg text-white">
            <GraduationCap size={20} />
          </div>
          <h1 className="font-game text-lg text-amber-900 tracking-tight">我的高中生活</h1>
        </div>
        <div className="flex items-center space-x-2 bg-amber-50 px-3 py-1.5 rounded-full text-[10px] font-bold text-amber-700 border border-amber-100">
          <Coffee size={12} />
          <span>體力: {state.stamina}/{state.maxStamina}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 bg-gradient-to-b from-white to-[#FDF6E3]">
        {notification && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-amber-900/90 text-white px-6 py-3 rounded-full shadow-2xl z-50 animate-bounce font-bold text-sm text-center min-w-[180px] backdrop-blur-sm">
            {notification}
          </div>
        )}

        {view === 'home' && (
          <div className="space-y-6 animate-fadeIn">
            <CharacterPanel state={state} />
            
            <div className="flex items-center space-x-2 px-2">
              <Sparkle size={16} className="text-amber-500" />
              <h3 className="font-game text-amber-900 text-lg">今日課表</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {(['國文', '英文', '數學', '自然'] as Subject[]).map(sub => (
                <button
                  key={sub}
                  onClick={() => {
                    setState(prev => ({ ...prev, currentSubject: sub }));
                    setView('study');
                  }}
                  className="bg-white p-5 rounded-[32px] shadow-sm border-2 border-amber-100 hover:border-amber-400 hover:shadow-md transition-all active:scale-95 flex flex-col items-center justify-center space-y-3 group"
                >
                  <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-amber-100 transition-colors text-3xl shadow-inner">
                    {sub === '國文' && '📜'}
                    {sub === '英文' && '🔤'}
                    {sub === '數學' && '➕'}
                    {sub === '自然' && '🧪'}
                  </div>
                  <span className="font-game text-lg text-amber-900">{sub}</span>
                </button>
              ))}
            </div>

            <div 
              onClick={() => setView('sim')}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-[32px] shadow-lg text-white cursor-pointer hover:shadow-xl transition-all active:scale-95 border-b-4 border-blue-800 flex justify-between items-center"
            >
              <div>
                <h3 className="font-game text-xl mb-1 flex items-center">
                  實驗室：鋒面模擬 <Microscope size={18} className="ml-2" />
                </h3>
                <p className="text-xs opacity-80">透過視覺化觀察學習自然科學</p>
              </div>
              <div className="text-4xl">🌪️</div>
            </div>
          </div>
        )}

        {view === 'study' && state.currentSubject && (
          <StudyArena 
            subject={state.currentSubject} 
            onFinish={handleStudyFinish} 
          />
        )}

        {view === 'sim' && (
          <div className="h-full flex flex-col space-y-4 animate-fadeIn">
             <SimulationView />
             <button 
               onClick={() => setView('home')}
               className="w-full bg-white border-2 border-blue-200 py-4 rounded-3xl font-bold text-blue-600 shadow-sm active:scale-95 transition-all"
             >
               回到校園
             </button>
          </div>
        )}

        {view === 'shop' && (
          <div className="animate-fadeIn">
            <Shop state={state} onPurchase={handlePurchase} onEquip={handleEquip} />
          </div>
        )}

        {view === 'profile' && (
          <div className="space-y-6 animate-fadeIn">
            <CharacterPanel state={state} />

            <div className="bg-white p-6 rounded-[48px] shadow-xl border-4 border-amber-100">
               <h3 className="font-game text-amber-800 text-lg flex items-center mb-4">
                 <Shirt size={18} className="mr-2" /> 我的衣櫥
               </h3>
               {state.inventory.length === 0 ? (
                 <div className="text-center py-8 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                   <p className="text-sm text-gray-400">目前沒有裝備，快去商店逛逛吧！</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-3 gap-3">
                   {SHOP_ITEMS.filter(item => state.inventory.includes(item.id)).map(item => {
                     const isEquipped = state.equipped.head === item.id || state.equipped.body === item.id;
                     return (
                       <button
                         key={item.id}
                         onClick={() => handleEquip(item)}
                         className={`p-3 rounded-2xl flex flex-col items-center border-2 transition-all relative ${isEquipped ? 'border-green-400 bg-green-50 shadow-inner' : 'border-gray-100 bg-white hover:border-amber-200'}`}
                       >
                         <span className="text-3xl mb-1">{item.icon}</span>
                         <span className="text-[10px] font-bold text-gray-500 truncate w-full text-center">{item.name}</span>
                         {isEquipped && (
                           <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5">
                             <Check size={10} />
                           </div>
                         )}
                       </button>
                     );
                   })}
                 </div>
               )}
            </div>

            <div className="bg-white p-8 rounded-[48px] shadow-xl border-4 border-amber-100">
               <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-5 bg-orange-50 rounded-3xl border border-orange-100 text-center shadow-inner">
                  <p className="text-[10px] text-orange-400 font-bold tracking-widest">已收集配件</p>
                  <p className="text-2xl font-game text-orange-700">{state.inventory.length}</p>
                </div>
                <div className="p-5 bg-indigo-50 rounded-3xl border border-indigo-100 text-center shadow-inner">
                  <p className="text-[10px] text-indigo-400 font-bold tracking-widest">成就獎章</p>
                  <p className="text-2xl font-game text-indigo-700">8</p>
                </div>
              </div>
              
              <div className="space-y-4">
                 <h3 className="font-game text-amber-800 text-lg flex items-center">
                   <Sparkle size={16} className="mr-2" /> 學習能力成長
                 </h3>
                 {Object.entries(state.knowledge).map(([sub, val]) => (
                   <div key={sub} className="flex flex-col">
                      <div className="flex justify-between text-[10px] font-black text-gray-400 px-1 mb-1 uppercase tracking-tighter">
                        <span>{sub} Mastery</span>
                        <span>{val}%</span>
                      </div>
                      <div className="w-full bg-gray-50 rounded-full h-3 border border-gray-100 overflow-hidden shadow-inner">
                         <div className="bg-gradient-to-r from-amber-300 to-amber-500 h-full rounded-full transition-all duration-700" style={{ width: `${val}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-md border-t border-amber-50 p-2 flex justify-around items-center h-22 shadow-[0_-10px_30px_rgba(0,0,0,0.03)] z-20">
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${view === 'home' ? 'text-amber-500 -translate-y-3' : 'text-gray-400'}`}
        >
          <div className={`p-3 rounded-[20px] transition-all ${view === 'home' ? 'bg-amber-400 text-white shadow-lg shadow-amber-200' : ''}`}>
            <BookOpen size={24} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Campus</span>
        </button>

        <button 
          onClick={() => setView('shop')}
          className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${view === 'shop' ? 'text-amber-600 -translate-y-3' : 'text-gray-400'}`}
        >
          <div className={`p-3 rounded-[20px] transition-all ${view === 'shop' ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : ''}`}>
            <ShoppingCart size={24} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Boutique</span>
        </button>

        <button 
          onClick={() => setView('profile')}
          className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${view === 'profile' ? 'text-amber-700 -translate-y-3' : 'text-gray-400'}`}
        >
          <div className={`p-3 rounded-[20px] transition-all ${view === 'profile' ? 'bg-amber-700 text-white shadow-lg shadow-amber-200' : ''}`}>
            <User size={24} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Records</span>
        </button>
      </nav>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default App;

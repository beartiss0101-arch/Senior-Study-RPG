
import React from 'react';
import { GameState, ShopItem, SHOP_ITEMS } from '../types';
import { ShoppingBag, Check } from 'lucide-react';

interface ShopProps {
  state: GameState;
  onPurchase: (item: ShopItem) => void;
  onEquip: (item: ShopItem) => void;
}

export const Shop: React.FC<ShopProps> = ({ state, onPurchase, onEquip }) => {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-amber-100">
        <h2 className="text-2xl font-game text-amber-900 flex items-center">
          <ShoppingBag className="mr-2" /> 水豚精品店
        </h2>
        <div className="text-amber-600 font-bold text-lg">💰 {state.coins}</div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {SHOP_ITEMS.map((item) => {
          const isOwned = state.inventory.includes(item.id);
          const isEquipped = state.equipped.head === item.id || state.equipped.body === item.id;

          return (
            <div key={item.id} className={`bg-white p-4 rounded-3xl border-4 transition flex flex-col items-center space-y-3 ${isEquipped ? 'border-green-400' : 'border-amber-100 shadow-md'}`}>
              <div className="text-5xl mb-2">{item.icon}</div>
              <div className="text-center">
                <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                {!isOwned && <p className="text-amber-600 font-bold text-xs mt-1">G. {item.price}</p>}
              </div>

              {!isOwned ? (
                <button
                  onClick={() => onPurchase(item)}
                  disabled={state.coins < item.price}
                  className={`w-full py-2 rounded-xl text-white font-bold text-sm ${state.coins >= item.price ? 'bg-amber-500 hover:bg-amber-600' : 'bg-gray-300'}`}
                >
                  購買
                </button>
              ) : (
                <button
                  onClick={() => onEquip(item)}
                  className={`w-full py-2 rounded-xl font-bold text-sm flex items-center justify-center space-x-1 ${isEquipped ? 'bg-green-100 text-green-600 border border-green-200' : 'bg-gray-100 text-gray-600'}`}
                >
                  {isEquipped ? <><Check size={14} /> <span>使用中</span></> : '裝備'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

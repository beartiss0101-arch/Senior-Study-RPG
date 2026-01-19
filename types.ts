
export type Subject = '國文' | '英文' | '數學' | '自然';

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  type: 'head' | 'body';
  icon: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'orange', name: '水豚頭頂橘子', price: 50, type: 'head', icon: '🍊' },
  { id: 'glasses', name: '學霸圓眼鏡', price: 80, type: 'head', icon: '👓' },
  { id: 'grad_hat', name: '畢業方帽', price: 200, type: 'head', icon: '🎓' },
  { id: 'uniform', name: '高中制服', price: 120, type: 'body', icon: '👔' },
  { id: 'backpack', name: '英倫風書包', price: 100, type: 'body', icon: '🎒' },
];

export interface GameState {
  playerName: string;
  level: number;
  exp: number;
  stamina: number;
  maxStamina: number;
  coins: number;
  inventory: string[]; // item IDs
  equipped: {
    head: string | null;
    body: string | null;
  };
  attributes: {
    iq: number;
    creativity: number;
    logic: number;
  };
  knowledge: Record<Subject, number>;
  currentSubject: Subject | null;
  dayCount: number;
}

export interface QuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

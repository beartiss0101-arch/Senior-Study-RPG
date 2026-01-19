
import React, { useState } from 'react';
import { Subject, QuizItem } from '../types';
import { generateQuiz, getTutorResponse } from '../services/geminiService';
import { PackageOpen } from 'lucide-react';

interface StudyArenaProps {
  subject: Subject;
  onFinish: (gainedExp: number, gainedStat: string, gainedCoins: number) => void;
}

export const StudyArena: React.FC<StudyArenaProps> = ({ subject, onFinish }) => {
  const [mode, setMode] = useState<'learning' | 'quiz'>('learning');
  const [quiz, setQuiz] = useState<QuizItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [tutorMsg, setTutorMsg] = useState('哈囉！我是卡皮巴拉老師，今天想學點什麼？');
  const [chestOpened, setChestOpened] = useState(false);
  const [rewardAmount, setRewardAmount] = useState(0);

  const startQuiz = async () => {
    setLoading(true);
    setChestOpened(false);
    try {
      const newQuiz = await generateQuiz(subject);
      setQuiz(newQuiz);
      setMode('quiz');
      setSelectedOption(null);
      setFeedback('');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === quiz?.correctIndex) {
      const reward = Math.floor(Math.random() * 81) + 20; // 20-100 coins
      setRewardAmount(reward);
      setFeedback('正確！你太棒了！');
    } else {
      setFeedback(`哎呀，答錯了。正確答案是：${quiz?.options[quiz.correctIndex]}`);
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl h-full flex flex-col border-4 border-amber-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-game text-amber-900">{subject} 學習中心</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setMode('learning')}
            className={`px-4 py-2 rounded-full font-bold ${mode === 'learning' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            觀念學習
          </button>
          <button 
            onClick={startQuiz}
            disabled={loading}
            className={`px-4 py-2 rounded-full font-bold ${mode === 'quiz' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            {loading ? '載入中...' : '小試身手'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {mode === 'learning' ? (
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-amber-200 rounded-full flex-shrink-0 flex items-center justify-center">
                🦫
              </div>
              <div className="bg-amber-50 p-4 rounded-2xl rounded-tl-none border border-amber-200">
                <p className="text-gray-800 leading-relaxed">{tutorMsg}</p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-sm text-gray-500 mb-2">點擊以下主題開始探索：</p>
              <div className="grid grid-cols-2 gap-2">
                {['基礎概論', '常見考點', '解題技巧', '情境應用'].map(topic => (
                  <button 
                    key={topic}
                    onClick={async () => {
                      setLoading(true);
                      const resp = await getTutorResponse(subject, `我想多了解關於「${topic}」的部分`);
                      setTutorMsg(resp || '');
                      setLoading(false);
                    }}
                    className="p-3 bg-white rounded-xl border border-amber-100 hover:border-amber-400 transition text-sm text-amber-800 font-bold"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          quiz && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 bg-blue-50 rounded-2xl border-l-8 border-blue-400">
                <p className="text-lg font-bold text-blue-900">{quiz.question}</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {quiz.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    className={`p-4 text-left rounded-xl border-2 transition ${
                      selectedOption === idx 
                        ? (idx === quiz.correctIndex ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500')
                        : 'bg-white border-gray-100 hover:border-blue-200'
                    }`}
                  >
                    <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                ))}
              </div>

              {selectedOption !== null && (
                <div className="p-4 bg-gray-100 rounded-xl space-y-4">
                   <p className={`font-bold ${selectedOption === quiz.correctIndex ? 'text-green-600' : 'text-red-600'}`}>
                    {feedback}
                  </p>
                  
                  {selectedOption === quiz.correctIndex && !chestOpened && (
                    <div className="flex flex-col items-center py-4 bg-white rounded-2xl border-2 border-amber-200 animate-bounce cursor-pointer" onClick={() => setChestOpened(true)}>
                      <PackageOpen className="text-amber-500 mb-2" size={48} />
                      <p className="text-sm font-bold text-amber-800">發現神秘寶箱！點擊開啟</p>
                    </div>
                  )}

                  {chestOpened && (
                    <div className="flex flex-col items-center py-4 bg-yellow-50 rounded-2xl border-2 border-yellow-400 animate-pulse">
                      <div className="text-3xl mb-1">💰 + {rewardAmount}</div>
                      <p className="text-xs text-yellow-700 font-bold">獲得金幣獎勵！</p>
                    </div>
                  )}

                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-bold">詳解：</span> {quiz.explanation}
                  </p>
                  <button 
                    onClick={() => onFinish(selectedOption === quiz.correctIndex ? 20 : 5, subject === '國文' ? 'iq' : 'logic', chestOpened ? rewardAmount : 0)}
                    className="w-full bg-amber-500 text-white py-2 rounded-xl font-bold shadow-md active:translate-y-1 transition"
                  >
                    完成本次學習
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};


import { GoogleGenAI, Type } from "@google/genai";
import { Subject, QuizItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTutorResponse = async (subject: Subject, prompt: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `身為一位溫柔且鼓勵性的高中學科導師（外型是一隻可愛的卡皮巴拉），請回答學生關於「${subject}」的問題：\n${prompt}`,
    config: {
      systemInstruction: "你是一隻愛讀書的卡皮巴拉老師。說話幽默、充滿鼓勵，會用具體的例子解釋抽象概念。請用繁體中文回答。",
      temperature: 0.7,
    }
  });
  return response.text;
};

export const generateQuiz = async (subject: Subject): Promise<QuizItem> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `請針對高中「${subject}」科目，生成一題具有挑戰性但有趣的選擇題。包含解釋。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            minItems: 4,
            maxItems: 4,
          },
          correctIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
        },
        required: ["question", "options", "correctIndex", "explanation"],
      },
    },
  });
  
  return JSON.parse(response.text);
};

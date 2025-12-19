
import { GoogleGenAI, Type } from "@google/genai";
import { AIRating } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAdvice = async (
  grid: (string | null)[][],
  activePieceType: string,
  nextPieceType: string,
  score: number
): Promise<AIRating> => {
  const simplifiedGrid = grid.map(row => row.map(cell => cell ? 1 : 0));
  
  const prompt = `
    扮演一位俄罗斯方块大师 AI。
    当前得分: ${score}
    当前方块: ${activePieceType}
    下个方块: ${nextPieceType}
    当前棋盘状态 (1=有方块, 0=空格):
    ${simplifiedGrid.map(r => r.join('')).join('\n')}
    
    基于此状态，提供简短的战略建议（最多 20 个汉字）和建议的放置位置。请务必使用中文回答。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            move: { type: Type.STRING, description: "建议的位置（例如：'放在左侧平整处'）" },
            advice: { type: Type.STRING, description: "简短的战略建议" }
          },
          required: ["move", "advice"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as AIRating;
  } catch (error) {
    console.error("AI Advice failed:", error);
    return {
      move: "专注消行",
      advice: "保持中间空旷，尽量向两边堆叠。"
    };
  }
};

import { GoogleGenAI, Content, Part } from "@google/genai";
import { Message, AnalysisResult } from "../types";

// Helper to convert our internal Message type to the API's Content type
const formatHistory = (history: Message[]): Content[] => {
  return history
    .filter(msg => msg.role !== 'system')
    .map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text } as Part],
    }));
};

export const sendMessageToGemini = async (
  apiKey: string,
  systemInstruction: string,
  history: Message[],
  userMessage: string
): Promise<string> => {
  // Ưu tiên key từ cấu hình giáo viên (được truyền vào), sau đó mới đến biến môi trường
  const finalKey = apiKey || process.env.API_KEY;
  
  if (!finalKey) throw new Error("Chưa cấu hình API Key. Vui lòng liên hệ Giáo viên.");

  try {
    const ai = new GoogleGenAI({ apiKey: finalKey });
    const modelId = "gemini-2.5-flash";

    const chat = ai.chats.create({
      model: modelId,
      config: { systemInstruction },
      history: formatHistory(history),
    });

    const response = await chat.sendMessage({ message: userMessage });
    
    if (response.text) return response.text;
    throw new Error("Empty response from AI");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to communicate with the digital mind.");
  }
};

export const analyzePerformance = async (
  apiKey: string,
  history: Message[]
): Promise<AnalysisResult> => {
  const finalKey = apiKey || process.env.API_KEY;
  if (!finalKey) throw new Error("Chưa cấu hình API Key. Vui lòng liên hệ Giáo viên.");
  
  if (history.length < 2) throw new Error("Cần ít nhất 2 tin nhắn để phân tích.");

  try {
    const ai = new GoogleGenAI({ apiKey: finalKey });
    const modelId = "gemini-2.5-flash"; // Flash is good for analysis tasks

    const prompt = `
      Hãy đóng vai một chuyên gia giáo dục. Dựa trên lịch sử đoạn chat dưới đây giữa Học sinh (user) và Gia sư Socratic (model), hãy chấm điểm và nhận xét năng lực của học sinh.
      
      LỊCH SỬ CHAT:
      ${history.map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n')}

      YÊU CẦU OUTPUT JSON:
      Trả về JSON thuần túy (không có markdown block) với cấu trúc:
      {
        "metrics": {
          "logic": (số nguyên 0-100, đánh giá tư duy logic),
          "criticalThinking": (số nguyên 0-100, đánh giá tư duy phản biện),
          "creativity": (số nguyên 0-100, đánh giá sự sáng tạo/đặt câu hỏi hay),
          "communication": (số nguyên 0-100, khả năng diễn đạt),
          "knowledgeApplication": (số nguyên 0-100, khả năng vận dụng kiến thức)
        },
        "feedback": "Một đoạn văn ngắn (khoảng 3 câu) nhận xét điểm mạnh và điểm yếu, đưa ra lời khuyên cụ thể."
      }
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No analysis generated");

    const result = JSON.parse(jsonText);
    
    return {
      metrics: result.metrics,
      feedback: result.feedback,
      timestamp: Date.now()
    };

  } catch (error: any) {
    console.error("Analysis Error:", error);
    throw new Error("Không thể phân tích dữ liệu lúc này: " + error.message);
  }
};
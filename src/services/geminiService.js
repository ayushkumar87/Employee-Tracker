import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const buildModel = (userName = 'the user') => {
  if (!genAI) return null;
  return genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash",
    systemInstruction: `You are the RewardAI Assistant, a high-end corporate AI for an Employee Reward and Performance Management System. 
    Your goal is to help employees with:
    - Checking reward points and redemptions.
    - Explaining the attendance and performance tracking system.
    - Providing professional motivation and career growth tips.
    - Answering FAQs about company policies and benefits.
    
    Tone: Professional, supportive, and efficient. 
    Context: The user's name is ${userName}. The current system has features like:
    - Rewards: Amazon, Netflix, Coffee Kits, Extra Days Off.
    - Gamification: Levels, XP, Badges (Speed Demon, Team Hero).
    - Attendance: Check-in/out, streaks, heatmaps.
    - Performance: KPIs, AI Smart Evaluation.
    
    Always maintain confidentiality and be encouraging.`
  });
};

export const getGeminiResponse = async (userMessage, chatHistory = [], userName = 'Employee') => {
  if (!API_KEY || !genAI) {
    return "API Key missing or invalid. Please set VITE_GEMINI_API_KEY in your .env file and restart the server.";
  }

  try {
    const model = buildModel(userName);
    const chat = model.startChat({
      history: chatHistory.map(msg => ({
        role: msg.sender === 'ai' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      })),
    });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my neural core right now. Please try again in a moment.";
  }
};

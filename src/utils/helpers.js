import { GoogleGenerativeAI } from "@google/generative-ai";

export function completionPct(tasks) {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter(t => t.done).length / tasks.length) * 100);
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export function formatDate(d = new Date()) {
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export async function callGemini(apiKey, prompt) {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash",
      systemInstruction: "You are an expert study coach. Generate clear, actionable study plans."
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    if (!text) throw new Error("Empty response from AI");
    
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to connect to Gemini");
  }
}

export function parsePlanToDays(text) {



  const segments = text.split(/\n(?=Day \d+:)/i);
  return segments.slice(0, 7).map(seg => {
    const lines = seg.split('\n');
    return { title: lines[0] || 'Day', body: lines.slice(1).join('\n').trim() };
  });
}





export function mockWeekHours() {
  return ['Mo','Tu','We','Th','Fr','Sa','Su'].map(day => ({
    day,
    hours: Math.floor(Math.random() * 5 + 1),
  }));
}
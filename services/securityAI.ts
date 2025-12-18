
import { GoogleGenAI, Type } from "@google/genai";
import { SecurityAlert, Guard } from "../types";

export const analyzeIncidents = async (alerts: SecurityAlert[], guards: Guard[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the following security alerts and guard data to provide a risk summary and optimization suggestions.
    
    Current Alerts: ${JSON.stringify(alerts.slice(0, 10))}
    Active Guards: ${JSON.stringify(guards.map(g => ({ name: g.name, status: g.status, radius: g.assignedRadius })))}
    
    Focus on:
    1. Identifying high-risk patterns.
    2. Suggestions for geofence adjustments.
    3. Performance bottlenecks in guard response times.
    
    Provide the output in JSON format.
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
            riskLevel: { type: Type.STRING, description: "Overall system risk level (Low/Medium/High)" },
            summary: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["riskLevel", "summary", "recommendations"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return null;
  }
};

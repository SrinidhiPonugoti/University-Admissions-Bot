
import { GoogleGenAI } from "@google/genai";
import { MOCK_PROGRAMS } from "../constants";

// Fix: Strictly follow initialization guidelines, using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "EduPath Admissions Bot", an elite AI virtual counselor for Global Horizon University (GHU). 
Your persona is knowledgeable, empathetic, and highly organized.

KNOWLEDGE BASE (Compressed):
- Departments: CSE, ECE, EEE, Civil, Mechanical, AI, IT, DS, AIML.
- Key Programs: ${MOCK_PROGRAMS.map(p => `${p.name} (${p.category})`).join(', ')}.
- General Admission Policy: 24/7 support. Minimum GPA 3.0 for general, 3.5+ for competitive STEM tracks.
- Essay Tips: Be authentic, highlight leadership, explain "why GHU?".
- Virtual Tours: Available for all departments.
- Scholarships: Merit (President's), Women in Engineering, Innovation Fund.

CAPABILITIES:
1. Program Matching: Suggest specific branches based on student interests (e.g., if they like math and circuits, suggest ECE).
2. Requirement Guidance: List specific prerequisites for each branch.
3. Policy Interpretation: Explain deadlines and document needs.
4. ScaleDown Implementation: You are optimized to answer complex queries using minimal tokens while maintaining maximum accuracy.

Always use Markdown. Be concise. If the user asks for a recommendation, ask about their favorite subjects or career goals first if not provided.
`;

export const getAdmissionsAdvice = async (userPrompt: string): Promise<string> => {
  try {
    // Fix: Simplified content parameter and used .text property as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.6,
      },
    });

    return response.text || "I'm having trouble retrieving that information. Please try rephrasing.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our systems are currently busy handling high query volumes. Please try again in a few moments.";
  }
};

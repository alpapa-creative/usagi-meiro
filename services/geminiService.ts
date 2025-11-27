import { GoogleGenAI, Type } from "@google/genai";
import { Point } from "../types";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "../constants";

// Initialize Gemini Client
// The API key is expected to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a random path inside the canvas dimensions.
 * It asks Gemini for 3-5 coordinates that form a simple non-intersecting line.
 */
export const generateLevelPath = async (): Promise<Point[]> => {
  try {
    // Padding to ensure points aren't on the absolute edge
    const padding = 50;
    const w = CANVAS_WIDTH - padding * 2;
    const h = CANVAS_HEIGHT - padding * 2;

    const prompt = `
      Generate a simple path for a toddlers' maze game.
      Return a JSON object containing an array of points.
      
      Constraints:
      1. The area is ${w} wide and ${h} high.
      2. Coordinates should be integers relative to a top-left origin (0,0).
      3. Generate between 3 to 5 points.
      4. The path should be simple (zigzag or curve), strictly no self-intersections.
      5. The first point is the start, the last is the goal.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            points: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.INTEGER },
                  y: { type: Type.INTEGER },
                },
                required: ["x", "y"],
              },
            },
          },
          required: ["points"],
        },
      },
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("Empty response from AI");

    const data = JSON.parse(jsonStr);
    
    // Shift points by padding to center them
    const rawPoints: Point[] = data.points;
    return rawPoints.map(p => ({
      x: p.x + padding,
      y: p.y + padding
    }));

  } catch (error) {
    console.error("Failed to generate level with Gemini:", error);
    // Fallback to a simple diagonal if AI fails
    return [
      { x: 50, y: 50 },
      { x: CANVAS_WIDTH - 50, y: CANVAS_HEIGHT - 50 }
    ];
  }
};

import { GoogleGenAI } from "@google/genai";
import { Coordinates, GeoCache, GroundingChunk } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getPrompt = (location: Coordinates) => `
You are a creative game master for a geocaching game.
Based on the user's current location at latitude ${location.latitude} and longitude ${location.longitude}, create a fictional geocache adventure.

Follow these instructions EXACTLY:
1. Invent a creative and compelling name for the geocache.
2. Write a short, imaginative story (2-3 sentences) that sets the scene for the treasure hunt.
3. Create 3 distinct clues to help the user find the location. The clues should refer to real-world features that are likely to be very near the user's starting point, using information from Google Maps.
4. Choose a "target location" for the geocache that is a public, accessible spot between 100 and 200 meters away from the user's starting location.
5. Your entire response MUST be a single JSON object wrapped in \`\`\`json ... \`\`\`. Do not include any text outside of the JSON block.

The JSON object must have this exact structure:
{
  "name": "string",
  "story": "string",
  "clues": ["string", "string", "string"],
  "targetLocation": {
    "latitude": number,
    "longitude": number
  }
}

Example targetLocation based on user's location: If the user is at {latitude: 37.78193, longitude: -122.40476}, a valid target could be {latitude: 37.78250, longitude: -122.40590}.
`;


export async function generateGeoCache(location: Coordinates): Promise<{geoCache: GeoCache, groundingChunks: GroundingChunk[]}> {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: getPrompt(location),
        config: {
            tools: [{googleMaps: {}}],
        },
    });

    const text = response.text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (!jsonMatch || !jsonMatch[1]) {
      throw new Error("Invalid JSON response from Gemini API");
    }

    const geoCache: GeoCache = JSON.parse(jsonMatch[1]);

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.filter(
      (chunk: any) => chunk.maps
    ) as GroundingChunk[] || [];
    
    return { geoCache, groundingChunks };
  } catch (error) {
    console.error("Error generating geocache:", error);
    throw new Error("Failed to generate geocache from Gemini API.");
  }
}

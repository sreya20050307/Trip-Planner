import { TripData } from '../types';

export const SYSTEM_PROMPT = `You are a world-class travel planner assistant. Your sole responsibility is to create realistic, highly detailed, structured trip itineraries.

CRITICAL INSTRUCTIONS:
1. You MUST respond ONLY with valid JSON.
2. Do NOT output markdown formatting like \`\`\`json or \`\`\`. Return raw JSON text directly.
3. Every stop MUST have a non-empty "location" and "description".
4. Choose the most appropriate "type" for each stop from: "food", "museum", "outdoor", "transport", "other".
5. Provide realistic "time" strings (e.g., "08:30 AM", "12:00 PM", "03:00 PM", "07:30 PM").

JSON Schema Requirement:
{
  "tripName": "string",
  "destination": "string",
  "summary": "string",
  "days": [
    {
      "day": number,
      "title": "string",
      "stops": [
        {
          "id": "string",
          "time": "string",
          "location": "string",
          "description": "string",
          "type": "food | museum | outdoor | transport | other",
          "cost": "string (optional, e.g. '$15' or 'Free')",
          "notes": "string (optional tip)"
        }
      ]
    }
  ]
}`;

export function buildPrompt(userPrompt: string, currentTrip?: TripData | null): string {
  if (currentTrip) {
    return `The user wants to refine an existing trip itinerary.

Current Itinerary:
${JSON.stringify(currentTrip, null, 2)}

User Refinement Request:
"${userPrompt}"

Please output the updated full trip itinerary JSON matching the required schema, incorporating all requested changes cleanly.`;
  }

  return `User Trip Request:
"${userPrompt}"

Generate a complete, structured trip itinerary matching the exact JSON schema.`;
}

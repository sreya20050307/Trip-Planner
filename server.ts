import 'dotenv/config';
import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT, buildPrompt } from './src/utils/promptBuilder.js';
import { validateTripData } from './src/utils/validation.js';

const app = express();
// Render provides PORT at runtime. Keep 3000 as the local-development default.
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for GoogleGenAI
function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Endpoint to generate/refine trip itinerary
app.post('/api/generate-trip', async (req, res) => {
  try {
    const { prompt, currentTrip } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        error: 'A prompt description is required to generate an itinerary.',
      });
    }

    let aiClient: GoogleGenAI;
    try {
      aiClient = getGenAIClient();
    } catch (keyErr: any) {
      console.error('API Key Error:', keyErr.message);
      return res.status(500).json({
        success: false,
        error: 'API key configuration issue: GEMINI_API_KEY environment variable is not set.',
      });
    }

    const fullPrompt = buildPrompt(prompt, currentTrip);

    console.log(`[API /api/generate-trip] Generating trip for prompt length ${prompt.length}...`);

    const candidateModels = ['gemini-3.6-flash', 'gemini-2.5-flash'];
    let rawText = '';
    let lastModelError: any = null;

    for (const modelName of candidateModels) {
      try {
        console.log(`[API /api/generate-trip] Attempting model ${modelName}...`);
        const aiResponse = await aiClient.models.generateContent({
          model: modelName,
          contents: fullPrompt,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        });
        if (aiResponse.text) {
          rawText = aiResponse.text;
          console.log(`[API /api/generate-trip] Model ${modelName} succeeded!`);
          break;
        }
      } catch (mErr: any) {
        console.warn(`[API] Model ${modelName} failed:`, mErr.message);
        lastModelError = mErr;
      }
    }

    if (!rawText || !rawText.trim()) {
      return res.status(502).json({
        success: false,
        error: lastModelError?.message || 'The AI service returned an empty response. Please try again.',
      });
    }

    // Clean up potential markdown formatting if model outputted any
    let cleanedText = rawText.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.substring(7);
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.substring(3);
    }
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.substring(0, cleanedText.length - 3);
    }
    cleanedText = cleanedText.trim();

    let parsedJson: any;
    try {
      parsedJson = JSON.parse(cleanedText);
    } catch (parseErr: any) {
      console.error('Failed to parse AI JSON response:', parseErr.message, cleanedText);
      return res.status(502).json({
        success: false,
        error: 'The AI returned invalid JSON format. Please retry your request.',
      });
    }

    // Validate structure
    try {
      const validatedTrip = validateTripData(parsedJson);
      return res.json({
        success: true,
        trip: validatedTrip,
      });
    } catch (valErr: any) {
      console.error('Validation error on AI output:', valErr.message);
      return res.status(502).json({
        success: false,
        error: valErr.message || 'The AI returned an incomplete itinerary. Please try again.',
      });
    }
  } catch (err: any) {
    console.error('Error generating trip:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'An unexpected server error occurred while contacting the AI provider.',
    });
  }
});

async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Trip Planner AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

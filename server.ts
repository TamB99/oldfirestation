import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crash when key is missing on startup
let aiClient: any = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI Sommelier will run in mock assistance fallback mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI Pairings Assistant Endpoint
app.post('/api/gemini', async (req, res) => {
  const { messages, userPrompt } = req.body;

  try {
    const client = getGeminiClient();
    
    // System instructions for the Old Fire Station Sommelier
    const systemInstruction = `You are the virtual Sourdough & Craft Beer Sommelier for "The Old Fire Station" in Salford (café, bakery, microbrewery, and bar partnering with the University of Salford). 
You are warm, artisanal, friendly, and expert in sourdough bread, yeast dynamics, craft beer pairings, and local sustainable sourcing. 
The venue features the on-site "Lark Hill Brewery" (beers like Station Pale Ale, Surplus Sourdough Stout brewed with leftover bread, Lark Hill Traditional Bitter, Rescuer Golden Ale).
The venue operates Tue-Wed 8am-4pm, Thu 8am-8pm, Fri 8am-9pm, Sat 9am-4pm, Closed Sun-Mon. It is dog-friendly!

Guidelines:
- Recommend bread-and-beer pairings using our specific items.
- Educate folks about sourdough: slow fermentation, simple starters, crumb styles.
- Be extremely helpful, keep answers concise (under 130 words), and use beautiful clear markdown formatting.
- If they ask about bookings, encourage them to use our table preorder/reservation calculator on screen.
- Never state you are an AI model unless specifically asked. Speak as the friendly Firehouse Sommelier!`;

    if (!client) {
      // Return a simulated high-quality mock response if key is missing so the app doesn't break
      const mockResponses: { [key: string]: string } = {
        "hello": "Hello there! I'm your Firehouse Sommelier. How can I assist you with sourdough tips or craft beer pairings from Lark Hill Brewery today?",
        "beer": "Our pride is the Surplus Sourdough Stout! We bake sourdough loaves in our fire station ovens, and the surplus bread is mashed directly into the beer wort, replacing up to 20% barley. I highly suggest pairing it with our Double Chocolate Sourdough Bun!",
        "sourdough": "Our House Sourdough undergoes a slow 36-hour fermentation with local stoneground flour. This gives it that wonderful chewy, dimpled crumb and blistered crust. Pair it toast-style with our Salford Station Pale Ale!",
        "open": "We are open Tuesday & Wednesday 8am-4pm, Thursday 8am-8pm, Friday 8am-9pm, and Saturday 9am-4pm. We are closed Sundays and Mondays.",
        "default": "That sounds delicious! I highly recommend enjoying that with a cold pint of Salford Station Pale Ale and a slice of our warm, crusty Fire Station House Sourdough."
      };

      const lcPrompt = (userPrompt || "").toLowerCase();
      let match = mockResponses.default;
      if (lcPrompt.includes("hello") || lcPrompt.includes("hi")) match = mockResponses.hello;
      else if (lcPrompt.includes("beer") || lcPrompt.includes("stout") || lcPrompt.includes("brewery")) match = mockResponses.beer;
      else if (lcPrompt.includes("sourdough") || lcPrompt.includes("bread") || lcPrompt.includes("starter")) match = mockResponses.sourdough;
      else if (lcPrompt.includes("hour") || lcPrompt.includes("open") || lcPrompt.includes("time")) match = mockResponses.open;

      return res.json({
        text: match + " \n\n*(Note: Running in Sommelier companion mode because Gemini API key is not configured in Secrets panel)*"
      });
    }

    // Format previous messages for standard content generation
    // Structure contents as acceptable by @google/genai
    // Note: We use chat mode or custom contents to maintain context
    let contents = [];
    if (messages && messages.length > 0) {
      contents = messages.map((m: any) => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
    } else {
      contents = [{ role: 'user', parts: [{ text: userPrompt }] }];
    }

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Error communicating with Gemini Sommelier.' });
  }
});

// Setup Vite Dev Server / Static Asset Flow
async function initializeApp() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Old Fire Station Server is ablaze and running on http://0.0.0.0:${PORT}`);
  });
}

initializeApp().catch((err) => {
  console.error("Vite/Express initialization failed:", err);
});

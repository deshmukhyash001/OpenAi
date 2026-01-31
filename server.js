import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate-itinerary", async (req, res) => {
  try {
    const tripData = req.body;

    if (!tripData) {
      return res.status(400).json({ error: "Trip data missing" });
    }

    const prompt = buildPrompt(tripData);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.35,
      messages: [
        {
          role: "system",
          content:
            "You are a senior travel planner AI. Respond ONLY with valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    let raw = completion.choices[0].message.content;
    raw = raw.replace(/```json|```/g, "").trim();

    const itinerary = JSON.parse(raw);

    res.json(itinerary);
  } catch (err) {
    console.error("AI ERROR:", err);
    res.status(500).json({ error: "AI generation failed" });
  }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ TRAVELLX server running on http://localhost:${PORT}`);
});


function buildPrompt(trip) {
  return `
Generate a professional, realistic travel itinerary.

TRIP INPUT:
${JSON.stringify(trip, null, 2)}

RULES:
- Return ONLY JSON
- Currency: INR
- Realistic timing & transport
- Mid-range traveler
- Google Maps compatible places

JSON FORMAT:
{
  "tripOverview": {
    "origin": "",
    "destination": "",
    "totalDays": 0,
    "tripType": "",
    "pace": ""
  },
  "financialSummary": {
    "estimatedTotal": { "min": 0, "max": 0 },
    "perDayAverage": 0
  },
  "dailyExecutionPlan": [
    {
      "day": 1,
      "dayTheme": "",
      "startTime": "08:30",
      "startingPoint": "",
      "endingPoint": "",
      "routes": [
        {
          "sequence": 1,
          "timeWindow": { "start": "09:00", "end": "11:00" },
          "activity": { "title": "", "description": "" },
          "from": { "place": "" },
          "to": { "place": "" },
          "transport": {
            "mode": "Metro | Cab | Walk | Bus | Train",
            "durationMinutes": 0,
            "estimatedCost": 0
          }
        }
      ],
      "dailyCostBreakdown": {
        "transport": 0,
        "food": 0,
        "activities": 0,
        "total": 0
      }
    }
  ],
  "endingSummary": {
    "finalDayInstructions": "",
    "returnTravelSuggestion": ""
  }
}
`;
}

const LLM_CONFIG = {
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4o-mini",
    apiKey: "" // Replace this!
};

async function generateItinerary(userSelections) {
    try {
        const prompt = buildExecutionPrompt(userSelections);
        const response = await fetch(LLM_CONFIG.endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${LLM_CONFIG.apiKey}`
            },
            body: JSON.stringify({
                model: LLM_CONFIG.model,
                temperature: 0.4,
                messages: [
                    { role: "system", content: "You are a senior travel strategist. Respond ONLY with valid JSON." },
                    { role: "user", content: prompt }
                ]
            })
        });

        if (!response.ok) throw new Error("API Limit or Network Error");

        const data = await response.json();
        let rawContent = data.choices[0].message.content;

        rawContent = rawContent.replace(/```json/g, "").replace(/```/g, "").trim();
        
        return JSON.parse(rawContent);
    } catch (err) {
        console.warn("Falling back to mock data due to:", err);
    }
}

function buildExecutionPrompt(userSelections) {
    return `Generate a professional travel itinerary for: ${JSON.stringify(userSelections)}.
    Return ONLY a JSON object with this structure:
    {
      "tripOverview": { "originCity": "", "destinationCity": "", "totalDays": 0, "tripPace": "" },
      "financialIntelligence": { "totalTripEstimate": { "min": 0, "max": 0, "perPerson": true } },
      "dailyExecutionPlan": [
        {
          "day": 1,
          "dayTheme": "",
          "startingPoint": "",
          "endingPoint": "",
          "routes": [
            {
              "timeWindow": { "start": "09:00", "end": "11:00" },
              "activity": { "title": "" },
              "from": { "place": "" },
              "to": { "place": "" },
              "transport": { "mode": "", "durationMinutes": 0, "cost": { "amount": 0 } },
              "decisionLogic": ""
            }
          ],
          "dailyCostSummary": { "total": 0 }
        }
      ]
    }`;
}

// Keep your getMockExecutionPlan() function as it was for fallback...
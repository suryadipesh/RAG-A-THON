require("dotenv").config();

const express = require("express");

async function startServer() {
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const app = express();

  app.use(express.json({ limit: "20kb" }));
  app.use(express.static(__dirname, { dotfiles: "deny" }));

  app.post("/api/roadmap", async (req, res) => {
    try {
      const {
        goal, experience, dailyTime, duration, currentSkills, improve
      } = req.body;

      const result = await ai.models.generateContent({
  model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",
  contents: `Create a personalized learning roadmap.
Goal: ${goal}
Experience: ${experience}
Daily learning time: ${dailyTime}
Duration: ${duration}
Current skills: ${currentSkills}
Areas to improve: ${improve}

Return only valid JSON with this structure:
{
  "weeklyGoal": "short weekly study target",
  "monthlyGoals": ["goal 1", "goal 2"],
  "phases": [
    {
      "title": "phase name",
      "duration": "weeks or dates",
      "description": "short summary",
      "estimatedHours": 10,
      "topics": [
        {
          "title": "topic name",
          "explanation": "what to learn",
          "duration": "time estimate",
          "assignment": "practice project",
          "resources": [],
          "completed": false
        }
      ]
    }
  ]
}
Use 3–6 phases. Give each phase a realistic numeric estimatedHours value.`,
  config: { responseMimeType: "application/json" }
});

const roadmap = JSON.parse(result.text);
res.json({ roadmap });
    } catch (error) {
      console.error("Roadmap request failed:", error);
      res.status(500).json({ error: "Could not generate the roadmap." });
    }
  });

  app.post("/api/evaluate", async (req, res) => {
    try {
      const { question, answer, type } = req.body;

      const result = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",
        contents: `Evaluate this ${type} interview answer.
Question: ${question}
Answer: ${answer}
Give a score from 1 to 10, what worked, and specific improvements.`
      });

      res.json({ text: result.text });
    } catch (error) {
      console.error("Interview evaluation failed:", error);
      res.status(500).json({ error: "Could not evaluate the answer." });
    }
  });

  app.post("/api/question", async (req, res) => {
  try {
    const { type, topic, difficulty } = req.body;

    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",
      contents: `Create one ${type} interview question about ${topic || "general topics"} at ${difficulty || "any"} difficulty.
Return only valid JSON in this format:
{"category":"topic","difficulty":"level","question":"the question"}`,
      config: { responseMimeType: "application/json" }
    });

    res.json({ question: JSON.parse(result.text) });
  } catch (error) {
    console.error("Question generation failed:", error);
    res.status(500).json({ error: "AI question is unavailable right now." });
  }
});

  const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`CareerPilot running on port ${port}`);
});
}

startServer();
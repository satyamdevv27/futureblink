import { Router } from "express";
const router = Router();
import Prompt from "../models/prompt.js";

// 👉 AI Route
router.post("/ask-ai", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
         model: "google/gemma-3n-e4b-it:free",
          messages: [{ role: "user", content: prompt }],
        }),
      }
    );

    const data = await response.json();

    console.log(data);

    if (!data.choices) {
      return res.status(500).json({ error: data });
    }

    res.json({
      answer: data.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI error" });
  }
});

export default router;
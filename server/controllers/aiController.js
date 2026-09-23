const { GoogleGenerativeAI } = require("@google/generative-ai");

const generateFlashcards = async (req, res) => {
  const { text, cardCount = 6, studyFocus = "Comprehensive", difficulty = "balanced" } = req.body;

  if (!text || typeof text !== "string" || text.trim().length < 15) {
    return res.status(400).json({
      message: "Please provide sufficient study material (at least 15 characters) to generate flashcards.",
    });
  }

  // Sanitize card count between 3 and 15
  const count = Math.min(Math.max(parseInt(cardCount, 10) || 6, 3), 15);

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        message: "Gemini API key is not configured on the server. Please check .env file.",
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2, // Low temperature for high factual adherence to context
      },
    });

    const systemPrompt = `
You are an expert cognitive learning specialist and master educational designer.
Your goal is to extract high-yield, active-recall flashcards strictly grounded in the provided study material.

### CRITICAL REQUIREMENTS:
1. STRICT CONTEXT GROUNDING: Generate flashcards ONLY from facts, concepts, definitions, mechanisms, or relationships explicitly mentioned or directly implied in the provided context. Do NOT fabricate outside trivia or unmentioned facts.
2. ACTIVE RECALL PRINCIPLE:
   - Formulate clear, focused, unambiguous questions that challenge the student to retrieve key knowledge from memory.
   - Avoid trivial, vague, or simple yes/no questions (e.g. NEVER ask "What is this text about?" or "Is X important?").
   - Prefer: "What is the primary function of...?", "How does X lead to Y?", "What is the critical distinction between A and B?", "Why does...?".
3. CONCISE & DEFINITIVE ANSWERS:
   - Provide answers that are direct, memorable, and accurate to the context.
4. EXPLANATION / MEMORY ANCHOR:
   - Provide a 1-2 sentence contextual takeaway or mnemonic cue that explains the "why" or reinforces retention.
5. METADATA:
   - Assign an appropriate category: "Core Concept", "Definition", "Mechanism", "Process", "Comparison", or "Application".
   - Assign difficulty: "easy", "medium", or "hard".
6. DECK TITLE & SUMMARY:
   - Generate a concise, academic title (under 6 words) for the deck in "suggestedTopic".
   - Generate a 1-2 sentence conceptual summary of the material in "summary".

Generate exactly ${count} flashcards tailored to a "${studyFocus}" focus with a "${difficulty}" difficulty preference.

JSON OUTPUT STRUCTURE (Must be valid JSON matching this schema exactly):
{
  "suggestedTopic": "Concise Academic Topic Name",
  "summary": "1-2 sentence overview of the provided material",
  "flashcards": [
    {
      "question": "Clear active recall question?",
      "answer": "Direct, definitive answer.",
      "explanation": "Contextual reason or memory anchor.",
      "category": "Core Concept | Definition | Mechanism | Process | Comparison | Application",
      "difficulty": "easy | medium | hard"
    }
  ]
}

Provided Context:
"""
${text.trim()}
"""
`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const responseText = response.text();

    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch (parseError) {
      console.warn("Direct JSON.parse failed, attempting bracket slice cleanup...", parseError.message);
      let cleaned = responseText.replace(/```json/gi, "").replace(/```/g, "").trim();
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace !== -1) {
        cleaned = cleaned.substring(firstBrace, lastBrace + 1);
        parsedData = JSON.parse(cleaned);
      } else {
        throw new Error("Unable to parse valid JSON from AI response.");
      }
    }

    // Validate structure
    let flashcards = Array.isArray(parsedData.flashcards)
      ? parsedData.flashcards
      : Array.isArray(parsedData)
      ? parsedData
      : [];

    if (flashcards.length === 0) {
      return res.status(422).json({
        message: "AI could not generate flashcards from the provided text. Please provide more detailed notes.",
      });
    }

    // Normalize each flashcard
    flashcards = flashcards.map((card, idx) => ({
      question: card.question || `Key Concept ${idx + 1}`,
      answer: card.answer || "No answer provided.",
      explanation: card.explanation || "",
      category: card.category || "Core Concept",
      difficulty: ["easy", "medium", "hard"].includes(card.difficulty?.toLowerCase())
        ? card.difficulty.toLowerCase()
        : "medium",
    }));

    res.json({
      suggestedTopic: parsedData.suggestedTopic || "Study Deck",
      summary: parsedData.summary || "",
      cardCount: flashcards.length,
      flashcards,
    });
  } catch (error) {
    console.error("AI Generation Error:", error);
    res.status(500).json({
      message: "Failed to generate flashcards. Please try again.",
      error: error.message,
    });
  }
};

module.exports = { generateFlashcards };
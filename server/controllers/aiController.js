const { GoogleGenerativeAI } = require("@google/generative-ai");

const generateFlashcards = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Text is required" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Analyze the following text and generate exactly 6 flashcards.
      Return ONLY a raw JSON array (no markdown backticks) where each object has "question" and "answer".
      
      Text to analyze: "${text}"
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textData = response.text();

    console.log("AI Response:", textData); 

    let jsonString = textData.replace(/```json/g, "").replace(/```/g, "").trim();
    const firstBracket = jsonString.indexOf('[');
    const lastBracket = jsonString.lastIndexOf(']');
    
    if (firstBracket !== -1 && lastBracket !== -1) {
      jsonString = jsonString.substring(firstBracket, lastBracket + 1);
    }

    const flashcards = JSON.parse(jsonString);

    res.json({ flashcards });
  } catch (error) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ message: "Failed to generate cards", error: error.message });
  }
};

module.exports = { generateFlashcards };
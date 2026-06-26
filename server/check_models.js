const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function check() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  console.log("---------------------------------------------------");
  console.log("🔍 DIAGNOSTIC CHECK");
  console.log("---------------------------------------------------");

  if(!apiKey) {
    console.error("❌ ERROR: No API Key found in .env file!");
    return;
  }
  console.log("✅ API Key detected: " + apiKey.substring(0, 5) + "...");

  try {
    // We fetch the list via standard fetch to avoid SDK version issues
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();

    if(data.error) {
      console.error("❌ API ERROR:", data.error.message);
      console.log("👉 ACTION: Your API Key might be invalid or expired.");
    } else {
      console.log("\n✅ SUCCESS! Here are the exact model names you can use:");
      console.log("---------------------------------------------------");
      
      const availableModels = data.models
        .filter(m => m.supportedGenerationMethods.includes("generateContent"))
        .map(m => m.name.replace("models/", ""));
        
      availableModels.forEach(name => console.log(`"${name}"`));
      
      console.log("---------------------------------------------------");
      console.log(`👉 ACTION: Copy ONE of the names above (e.g. "${availableModels[0]}")`);
      console.log("   and paste it into server/controllers/aiController.js");
    }
  } catch (error) {
    console.error("❌ NETWORK ERROR:", error.message);
  }
}

check();
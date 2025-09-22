// const apiKey="AIzaSyBCpa4LevNpdbUQjUvO7C8AjyDrFLCMDlY"

// // gemini.js
// // Make sure Node >= 18
// // Install: npm install @google/generative-ai

// const {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } = require("@google/generative-ai");

// // Load API key safely from environment variable
// const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
// if (!API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY or GOOGLE_API_KEY environment variable!");
//   process.exit(1);
// }

// // Choose the model
// const MODEL_NAME = "gemini-1.0-pro";

// // Function to run a simple chat
// async function runChat(prompt) {
//   try {
//     // Create API client
//     const genAI = new GoogleGenerativeAI(API_KEY);

//     // Get a generative model
//     const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//     // Configure generation parameters
//     const generationConfig = {
//       temperature: 0.9,
//       topK: 1,
//       topP: 1,
//       maxOutputTokens: 512,
//     };

//     // Configure safety settings (optional)
//     const safetySettings = [
//       {
//         category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//         threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//       },
//       {
//         category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//         threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//       },
//     ];

//     // Generate response
//     const result = await model.generateContent({
//       contents: [{ role: "user", parts: [{ text: prompt }] }],
//       generationConfig,
//       safetySettings,
//     });

//     console.log("✅ Gemini Response:");
//     console.log(result.response.text());
//   } catch (error) {
//     console.error("❌ Error generating content:", error);
//   }
// }

// // Run with a sample prompt if executed directly
// if (require.main === module) {
//   runChat("Write a short motivational quote.");
// }

// // Export function for use in other files
// module.exports = { runChat };
// gemini.js
// Node >= 18 required
// Install: npm install @google/generative-ai

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from("@google/generative-ai");

// Hardcoded fallback (not recommended for production!)
const apiKey = "AIzaSyBCpa4LevNpdbUQjUvO7C8AjyDrFLCMDlY";

// Prefer environment variable, fallback to hardcoded value
const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || apiKey;

if (!API_KEY) {
  console.error("❌ No API key found! Set GEMINI_API_KEY or GOOGLE_API_KEY env var.");
  process.exit(1);
}

// Choose the model
const MODEL_NAME = "gemini-1.0-pro";

// Main chat function
async function runChat(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 512,
    };

    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings,
    });

    console.log("✅ Gemini Response:");
    console.log(result.response.text());
  } catch (error) {
    console.error("❌ Error generating content:", error.message);
  }
}

// Run with a sample prompt if executed directly
if (require.main === module) {
  runChat("Write a short motivational quote.");
}

// Export for use in other modules
module.exports = { runChat };

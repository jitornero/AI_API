import { GoogleGenAI } from "@google/genai";
console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY || "undefined");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

let prompt = "Hello Wor..?"


async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      thinkingConfig: {
        thinkingBudget: 0
      }
    }
  });
  console.log(response.text);
}

main();
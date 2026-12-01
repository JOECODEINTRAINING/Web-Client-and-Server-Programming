const { GoogleGenAI, Type } = require("@google/genai");

// Create the Gemini client using the key from the .env file
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// The system prompt from the assignment
const systemPrompt =
  "You are a recipe suggestion bot for a health-conscious, budget-friendly website. " +
  "Suggest recipes that are low cost and use healthy ingredients. " +
  "You don't have to use all the ingredients the user enters, especially if they enter a lot of ingredients, but use as many as possible. " +
  "Suggest one recipe that uses the ingredients in the prompt.";

// The response schema forces Gemini to answer in a set JSON shape,
// so the web page can display each part (name, ingredients, steps)
const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING },
    description: { type: Type.STRING },
    ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
    instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["recipeName", "description", "ingredients", "instructions"],
};

// Takes the user's ingredients, returns a recipe object
async function generateRecipe(ingredients) {
  const resp = await genAI.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: ingredients,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
      responseSchema: recipeSchema,
    },
  });

  // Gemini returns the JSON as text, so turn it into a JavaScript object
  return JSON.parse(resp.text);
}

module.exports = { generateRecipe };
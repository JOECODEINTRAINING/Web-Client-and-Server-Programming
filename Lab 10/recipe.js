
require("dotenv").config();


const { GoogleGenAI } = require("@google/genai");

// Create the Gemini client using the API key from the .env file
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemPrompt =
  "You are a recipe suggestion bot for a health-conscious, budget-friendly website. " +
  "Suggest recipes that are low cost and use healthy ingredients. " +
  "You don't have to use all the ingredients the user enters, especially if they enter a lot of ingredients, but use as many as possible. " +
  "Suggest one recipe that uses the ingredients in the prompt.";

// reads the ingredients, ask Gemini, prints recipe
// It is async because talking to Gemini takes time and we have to wait for it
async function main() {
  // Read everything typed after "node recipe.js" in the terminal
  // (slice(2) skips "node" and "recipe.js") and join it into one string
  const ingredients = process.argv.slice(2).join(" ");

  // If the user typed no ingredients, show how to stop
  if (!ingredients) {
    console.log('Usage: node recipe.js "chicken, rice, broccoli"');
    return;
  }

  // try/catch so a problem (bad key, no internet) shows a message
  // instead of the program failing silently
  try {
    // Send the ingredients to Gemini along with the system prompt
    const resp = await genAI.models.generateContent({
      model: "gemini-3.5-flash-lite", // update model name
      contents: ingredients, // the user's ingredients
      config: { systemInstruction: systemPrompt }, // the rules for the model
    });

    // Print the recipe Gemini wrote
    console.log(resp.text);
  } catch (err) {
    // Print the error message if something went wrong
    console.error("Error:", err.message);
  }
}

// Run the program
main();
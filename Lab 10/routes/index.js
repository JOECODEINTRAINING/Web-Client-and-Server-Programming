const express = require("express");
const router = express.Router();

// The function that talks to Gemini
const { generateRecipe } = require("../services/generate_recipe");

// Home page: show the form where the user enters ingredients
router.get("/", (req, res) => {
  res.render("enter_ingredients");
});

// When the form is submitted: ask Gemini for a recipe and show it
router.post("/generate_recipe", async (req, res) => {
  const ingredients = (req.body.ingredients || "").trim();

  if (!ingredients) {
    return res.render("error", { message: "Please enter some ingredients." });
  }

  try {
    const recipe = await generateRecipe(ingredients);
    res.render("recipe_result", { ingredients, recipe });
  } catch (err) {
    console.error("Error generating recipe:", err.message);
    res.render("error", {
      message: "Sorry, we couldn't create a recipe. Please try again.",
    });
  }
});

module.exports = router;
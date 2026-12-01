// Load the .env file so process.env.GEMINI_API_KEY is available
require("dotenv").config();

const express = require("express");
const path = require("path");
const indexRouter = require("./routes/index");

const app = express();

// Use Handlebars (.hbs files) for the web pages, stored in the views folder
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");

// Read form data sent from the browser (the ingredients text box)
app.use(express.urlencoded({ extended: false }));

// Serve the CSS file from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Send all page requests to the routes file
app.use("/", indexRouter);

// Start the server on port 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Recipe app running at http://127.0.0.1:${PORT}`);
});
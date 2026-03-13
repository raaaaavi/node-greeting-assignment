const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let username = "";

// serve HTML
app.use(express.static("public"));

// POST request
app.post("/submit", (req, res) => {
  username = req.body.username;
  res.redirect("/greet");
});

// GET request
app.get("/greet", (req, res) => {
  res.send(`<h1>Hello, ${username}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
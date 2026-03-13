const express = require("express");
const app = express();
const path = require("path");

app.use(express.urlencoded({ extended: true }));
// This serves everything in your project folder (HTML/CSS)
app.use(express.static(__dirname)); 

let username = "";

// POST request: Capture the name and redirect
app.post("/submit", (req, res) => {
    username = req.body.username; 
    res.redirect("/greet");
});

// GET request: Show the greeting page
app.get("/greet", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><link rel="stylesheet" href="style.css"></head>
        <body>
            <div class="card">
                <h1 class="greeting-text">Hello, ${username}!</h1>
                <a href="/" class="back-link">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
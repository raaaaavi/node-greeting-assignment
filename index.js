const express = require("express");
const path = require("path");
const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (style.css) from the current directory
app.use(express.static(__dirname));

let username = ""; // Variable to store the name

// 1. Handle the POST request
app.post("/submit", (req, res) => {
    username = req.body.username; // Capture name from the form
    res.redirect("/greet");       // Redirect to the GET route
});

// 2. Handle the GET request (The Greeting Page)
app.get("/greet", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <link rel="stylesheet" href="style.css">
            <title>Greeting</title>
        </head>
        <body>
            <div class="card">
                <h1>Hello, ${username}!</h1>
                <a href="/" class="back-link">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

// 3. Serve the main HTML file
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
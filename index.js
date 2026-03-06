const express = require("express");
const app = express();
const port = 3000;

app.use(express.json()); // Translate incoming JSON
app.use(express.static("public")); // Serve the HTML file

// 1. Initial list of items
const items = ["Apple", "Banana", "Orange"];

// 2. GET route to return the current list
app.get("/items", (req, res) => {
  res.json(items);
});

// 3. POST route to add a new item
app.post("/items", (req, res) => {
  const newItem = req.body.item;
  items.push(newItem);
  res.json(items);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

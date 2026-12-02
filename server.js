const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");

// Middleware: Allows Express to read JSON data sent from forms/frontend
app.use(express.json());
// Middleware: Serves static frontend files (HTML, CSS, JS) from the 'public' folder
app.use(express.static(path.join(__dirname, "public")));

// Helper functions to read and save data.json
function readData() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// 1. READ (GET) - Fetch all portfolio data
app.get("/api/portfolio", (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to read portfolio data" });
  }
});

// 2. UPDATE PROFILE (PUT) - Update student bio & links
app.put("/api/profile", (req, res) => {
  const { name, role, bio, email, github, linkedin } = req.body;
  if (!name || !role) {
    return res.status(400).json({ error: "Name and role are required." });
  }
  const data = readData();
  data.profile = { name, role, bio, email, github, linkedin };
  writeData(data);
  res.json({ message: "Profile updated", profile: data.profile });
});

// 3. CREATE (POST) - Add a new skill, project, or achievement
app.post("/api/:section", (req, res) => {
  const { section } = req.params;
  if (!["skills", "projects", "achievements"].includes(section)) {
    return res.status(404).json({ error: "Invalid section" });
  }

  const newItem = req.body;
  if (!newItem || Object.keys(newItem).length === 0) {
    return res.status(400).json({ error: "Item data cannot be empty" });
  }

  const data = readData();
  newItem.id = Date.now(); // Generates a unique ID based on current timestamp
  data[section].push(newItem);
  writeData(data);

  res.status(201).json({ message: "Added successfully", item: newItem });
});

// 4. UPDATE ITEM (PUT) - Edit an existing skill, project, or achievement
app.put("/api/:section/:id", (req, res) => {
  const { section, id } = req.params;
  if (!["skills", "projects", "achievements"].includes(section)) {
    return res.status(404).json({ error: "Invalid section" });
  }

  const data = readData();
  const index = data[section].findIndex((item) => item.id == id);
  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  data[section][index] = {
    ...data[section][index],
    ...req.body,
    id: Number(id),
  };
  writeData(data);

  res.json({ message: "Updated successfully", item: data[section][index] });
});

// 5. DELETE (DELETE) - Remove a skill, project, or achievement
app.delete("/api/:section/:id", (req, res) => {
  const { section, id } = req.params;
  if (!["skills", "projects", "achievements"].includes(section)) {
    return res.status(404).json({ error: "Invalid section" });
  }

  const data = readData();
  const initialLength = data[section].length;
  data[section] = data[section].filter((item) => item.id != id);

  if (data[section].length === initialLength) {
    return res.status(404).json({ error: "Item not found" });
  }

  writeData(data);
  res.json({ message: "Deleted successfully" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

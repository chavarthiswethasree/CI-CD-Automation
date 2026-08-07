const express = require("express");

const app = express();

// Port (important for ECS)
const PORT = process.env.PORT || 3000;

// Root API
app.get("/", (req, res) => {
  res.send("Hello from ECS Backend 🚀");
});

// Health check (important for ALB)
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Start server
app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
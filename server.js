const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Your API
app.post("/api/support", (req, res) => {
  const { name, problem, location } = req.body;

  console.log(name, problem, location);

  res.json({ message: "Request received successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
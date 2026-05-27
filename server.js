const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let websiteData = [];

app.post("/track", (req, res) => {
  const data = req.body;

  websiteData.push(data);

  res.json({
    message: "Tracked successfully",
  });
});

app.get("/analytics", (req, res) => {
  res.json(websiteData);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
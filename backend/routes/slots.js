const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/slots.json");

router.get("/slots", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

router.post("/book", (req, res) => {
  const { slotId } = req.body;
  const data = JSON.parse(fs.readFileSync(filePath));

  const slot = data.find(s => s.id === slotId);

  if (!slot) return res.status(404).json({ message: "Slot not found" });
  if (!slot.available) return res.status(400).json({ message: "Already booked" });

  slot.available = false;
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({ message: "Booked successfully" });
});

module.exports = router;

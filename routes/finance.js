const express = require("express");
const router = express.Router();
const Finance = require("../models/Finance");

router.get("/", async (req, res) => {
  const data = await Finance.find().sort({ date: -1 });
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    const item = await Finance.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  await Finance.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
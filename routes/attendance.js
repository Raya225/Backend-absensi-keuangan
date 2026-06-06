const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

router.get("/", async (req, res) => {
  const data = await Attendance.find().sort({ date: -1 });
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    const item = await Attendance.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  await Attendance.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
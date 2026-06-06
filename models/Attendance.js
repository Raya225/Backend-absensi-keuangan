const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ["Hadir", "Izin", "Sakit", "Alpha"], required: true },
  note: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Attendance", attendanceSchema);
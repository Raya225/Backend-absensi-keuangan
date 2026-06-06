const mongoose = require("mongoose");

const financeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ["Pemasukan", "Pengeluaran"], required: true },
  amount: { type: Number, required: true },
  note: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Finance", financeSchema);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/attendance", require("./routes/attendance"));
app.use("/api/finance", require("./routes/finance"));

app.get("/", (req, res) => res.send("API berjalan"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server di port ${PORT}`));
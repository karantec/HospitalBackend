const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://startling-pony-4bbb03.netlify.app/",
    ],
    credentials: true,
  }),
);
app.use(express.json());

// MongoDB connection
const uri =
  "mongodb+srv://merndesiqna_db_user:7v8O5G6vYo5lqJG8@cluster0.c1gggji.mongodb.net/hospitalDB";

console.log("URI 👉", uri);

mongoose
  .connect(uri)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Connection error:", err));

// Routes
app.use("/api/signup", require("./routes/signup"));
app.use("/api/login", require("./routes/login"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/doctor", require("./routes/doctor"));
app.use("/api/patient", require("./routes/patient"));

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Hospital Management System API");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import districtRoutes from "./routes/districtRoute.js";
import cron from "node-cron";
import { exec } from "child_process";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ---------- MongoDB Setup ----------
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mgnrega")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

// ---------- ETL (Data Refresh) ----------
cron.schedule("0 */12 * * *", () => {
  console.log("🕒 Running ETL job (refreshing data)...");
  exec("node ./etl/fetchData.js", (err, stdout, stderr) => {
    if (err) console.error("❌ ETL Error:", err);
    else console.log(stdout);
  });
});

// ---------- Routes ----------
app.use("/api/districts", districtRoutes);

// ---------- Root Test Route ----------
app.get("/", (req, res) => {
  res.send("🚀 MGNREGA Dashboard Backend is Running Smoothly!");
});

// ---------- Start Server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is live on http://localhost:${PORT}`);
});

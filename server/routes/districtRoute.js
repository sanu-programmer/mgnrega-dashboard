// routes/districtRoute.js
import express from "express";
import District from "../models/districtModel.js";

const router = express.Router();

// ✅ 1️⃣ Fetch all districts
router.get("/", async (req, res) => {
  try {
    const districts = await District.find({}, { district_name: 1, _id: 0 });

    if (!districts.length) {
      return res.status(404).json({ message: "District data not found" });
    }

    res.json(districts);
  } catch (err) {
    console.error("❌ Error fetching districts:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ✅ 2️⃣ Fetch a specific district by name
router.get("/:name", async (req, res) => {
  try {
    const districtName = req.params.name;

    const doc = await District.findOne({
      district_name: new RegExp(`^${districtName}$`, "i"), // case-insensitive match
    });

    if (!doc) {
      return res.status(404).json({ message: "District data not found" });
    }

    res.json(doc);
  } catch (err) {
    console.error("❌ Error fetching district data:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;

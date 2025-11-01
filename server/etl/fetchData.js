import axios from "axios";
import mongoose from "mongoose";
import dotenv from "dotenv";
import District from "../models/districtModel.js";

dotenv.config();

async function fetchMGNREGA() {
  try {
    console.log("📡 Fetching latest MGNREGA data from API...");
    const { data } = await axios.get(process.env.API_URL);

    if (!data || !data.records || data.records.length === 0) {
      console.warn("⚠️ No records found in API response.");
      return;
    }

    const records = data.records;
    console.log(`📊 Retrieved ${records.length} records.`);

    for (const r of records) {
      if (!r.district_name) continue; // skip invalid rows

      const newEntry = {
        year: r.fin_year || "2024-2025",
        month: r.month || "Dec",
        beneficiaries: Number(r.Total_Households_Worked) || 0,
        person_days: Number(r.Persondays_of_Central_Liability_so_far) || 0,
        wages_paid: Number(r.Wages) || 0,
        pending_payments: Number(r.Total_No_of_HHs_completed_100_Days_of_Wage_Employment) || 0,
      };

      // ✅ Use $push with correct array schema
      await District.updateOne(
        { district_name: r.district_name, state_name: r.state_name },
        { $push: { data: { $each: [newEntry] } } },
        { upsert: true }
      );
    }

    console.log("✅ All data successfully cached in MongoDB.");
  } catch (err) {
    console.error("❌ API fetch failed:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔒 MongoDB Connection Closed.");
  }
}

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mgnrega")
  .then(() => {
    console.log("✅ MongoDB Connected for ETL");
    return fetchMGNREGA();
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

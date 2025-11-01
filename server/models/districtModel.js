import mongoose from "mongoose";

const dataSchema = new mongoose.Schema({
  year: String,  // <-- changed to String
  month: String, // <-- changed to String
  beneficiaries: Number,
  person_days: Number,
  wages_paid: Number,
  pending_payments: Number,
});

const districtSchema = new mongoose.Schema({
  district_name: String,
  state_name: String,
  data: [dataSchema],
});

export default mongoose.model("District", districtSchema);



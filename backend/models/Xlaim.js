import mongoose from "mongoose";

const ClaimSchema = new mongoose.Schema({
  claimantName: { type: String, required: true },
  claimType: { type: String, enum: ["IFR", "CR"], required: true },
  area: { type: Number, required: true }, // in hectares
  tribe: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "verified", "approved", "rejected"], // ✅ added verified
    default: "pending", // ✅ must be a string, not a bare word
  },
  geometry: {
    type: { type: String, enum: ["Polygon"], required: true },
    coordinates: { type: [[[Number]]], required: true }, // 2D polygon coords
  },
  village: { type: mongoose.Schema.Types.ObjectId, ref: "Village" },
});

export default mongoose.model("Xlaim", XlaimSchema);

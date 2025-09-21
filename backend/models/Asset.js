import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  name: String,
  type: String, // e.g. school, pond, health_center
  geometry: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: [Number],
  },
});

export default mongoose.model("Asset", assetSchema);

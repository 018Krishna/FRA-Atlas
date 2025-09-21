import mongoose from "mongoose";

const villageSchema = new mongoose.Schema({
  name: String,
  state: String,
  district: String,
  geometry: {
    type: { type: String, enum: ["Polygon"], required: true },
    coordinates: [[[Number]]],
  },
});

export default mongoose.model("Village", villageSchema);

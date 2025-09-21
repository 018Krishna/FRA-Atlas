import mongoose from "mongoose";

const PattaGeoSchema = new mongoose.Schema({
  name: String,
  properties: Object,
  geometry: {
    type: { type: String, enum: ["Point","Polygon","MultiPolygon","LineString"], required: true },
    coordinates: []
  },
  sourceFile: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("PattaGeo", PattaGeoSchema);

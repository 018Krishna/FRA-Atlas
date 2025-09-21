import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: String,
  postingState: String,
  postingDistrict: String,
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  role: { type: String, enum: ["district", "state", "nodal", "admin"], default: "district" },
  password: { type: String, required: true }, // store hashed password
});

export default mongoose.model("User", userSchema);

import mongoose from "mongoose";

const ClaimSchema = new mongoose.Schema({
  holderName: String,
  aadhar: String,
  dob: String,
  gender: String,
  casteOrTribe: String,
  familyMembers: Number,
  contactAddress: String,
  village: String,
  block: String,
  district: String,
  state: String,
  claimId: String,
  dateOfClaimFiling: String,
  claimType: { type: String, enum: ["IFR", "CR", "CFR"], default: "IFR" },
  status: { type: String, enum: ["Filing", "In-progress", "Approved", "Rejected", "Pending"], default: "Pending" },
  reasonForRejection: String,
  dateOfDecision: String,
  coordinates: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], default: [0, 0] } // [lng, lat]
  },
  areaOfLand: String,
  forestType: String,
  landUse: String,
  //proofOfOccupation: [String],
  oralEvidence: String,
  //historicalRecords: [String],
  traditionalKnowledge: String
}, { timestamps: true });

export default mongoose.model("Claim", ClaimSchema);

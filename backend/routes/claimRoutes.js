import express from "express";
import Claim from "../models/Claim.js";

const router = express.Router();

// GET all claims
router.get("/", async (req, res) => {
  try {
    const claims = await Claim.find(); // fetch all claims from MongoDB
    res.json({ success: true, data: claims });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

export default router;

import express from "express";
import Claim from "../models/Xlaim.js";

const router = express.Router();

// FRA progress summary
router.get("/summary", async (req, res) => {
  try {
    const totalClaims = await Claim.countDocuments();
    const approved = await Claim.countDocuments({ status: "approved" });
    const rejected = await Claim.countDocuments({ status: "rejected" });
    const filed = await Claim.countDocuments({ status: "filed" });
    const distributed = await Claim.countDocuments({ status: "distributed" });

    const claims = await Claim.find();
    const totalArea = claims.reduce((sum, c) => sum + (c.area || 0), 0);

    res.json({ totalClaims, approved, rejected, filed, distributed, totalArea });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

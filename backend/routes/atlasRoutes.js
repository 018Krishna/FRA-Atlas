import express from "express";
import Claim from "../models/Claim.js";
const router = express.Router();

router.get("/claims", async (req, res) => {
  try {
    const claims = await Claim.find({ coordinates: { $ne: null } });
    res.json({ data: claims });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;

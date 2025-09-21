import express from "express";
import Claim from "../models/Xlaim.js";

const router = express.Router();

// GET claims with filters
router.get("/", async (req, res) => {
  try {
    const { state, district, tribe, status } = req.query;
    let query = {};
    if (tribe) query.tribe = tribe;
    if (status) query.status = status;

    const claims = await Claim.find(query);
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

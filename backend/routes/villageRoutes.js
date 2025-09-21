import express from "express";
import Village from "../models/Village.js";

const router = express.Router();

// GET all villages with filters
router.get("/", async (req, res) => {
  try {
    const { state, district } = req.query;
    let query = {};
    if (state) query.state = state;
    if (district) query.district = district;

    const villages = await Village.find(query);
    res.json(villages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

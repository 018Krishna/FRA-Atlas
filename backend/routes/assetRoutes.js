import express from "express";
import Asset from "../models/Asset.js";

const router = express.Router();

// GET all assets
router.get("/", async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

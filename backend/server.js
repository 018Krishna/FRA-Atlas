import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";

// Models
import Village from "./models/Village.js";
import Claim from "./models/Claim.js";
import Asset from "./models/Asset.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import atlasRoutes from "./routes/atlasRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Static folder for uploads
app.use("/uploads", express.static("uploads"));
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// Modular Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/atlas", atlasRoutes);
app.use("/api/claims", claimRoutes);

// Direct Model Routes
app.get("/api/villages", async (req, res) => {
  try {
    const villages = await Village.find();
    res.json(villages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch villages" });
  }
});

app.get("/api/assets", async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch assets" });
  }
});



// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB Connected");
    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB Error:", err));

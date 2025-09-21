import express from "express";
import multer from "multer";
import axios from "axios";
import Claim from "../models/Claim.js";
import { doOCR } from "../utils/ocr.js"; // your ocr.js
const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Upload + OCR + NER + Save
router.post("/image", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Step 1: OCR
    const extractedText = await doOCR(req.file.path);
    console.log("🔍 OCR Extracted Text:", extractedText);

    // Step 2: Send extracted text to NER (Flask API)
    const nerRes = await axios.post("http://127.0.0.1:5001/ner", { text: extractedText });
    const extracted = nerRes.data.claim;

    // Step 3: Map extracted fields to schema
    const claimData = {
      holderName: extracted.holderName || "",
      aadhar: extracted.aadhar || "",
      dob: extracted.dob || "",
      gender: extracted.gender || "",
      casteOrTribe: extracted.casteOrTribe || "",
      familyMembers: extracted.familyMembers || 0,
      contactAddress: extracted.contactAddress || "",
      village: extracted.village || "",
      block: extracted.block || "",
      district: extracted.district || "",
      state: extracted.state || "",
      claimId: extracted.claimId || "",
      dateOfClaimFiling: extracted.dateOfClaimFiling || "",
      claimType: extracted.claimType || "IFR",
      status: extracted.status || "Pending",
      reasonForRejection: extracted.reasonForRejection || "",
      dateOfDecision: extracted.dateOfDecision || "",
      coordinates: extracted.coordinates || { type: "Point", coordinates: [0, 0] },
      areaOfLand: extracted.areaOfLand || "",
      forestType: extracted.forestType || "",
      landUse: extracted.landUse || "",
      proofOfOccupation: extracted.proofOfOccupation || "",
      oralEvidence: extracted.oralEvidence || "",
      historicalRecords: extracted.historicalRecords || "",
      traditionalKnowledge: extracted.traditionalKnowledge || ""
    };

    const claim = new Claim(claimData);
    await claim.save();

    res.json({ message: "✅ Uploaded, Extracted & Saved", claim });
  } catch (error) {
    console.error("❌ Upload error:", error.message, error.stack);
    res.status(500).json({ error: error.message });
  }
});

export default router;

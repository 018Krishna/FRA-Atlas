import fs from "fs";
import path from "path";
import axios from "axios";
import Claim from "../models/Claim.js";
import PattaGeo from "../models/PattaGeo.js";
import { doOCR } from "../utils/ocr.js";
import { zipShpToGeoJSON } from "../utils/shapefileConverter.js";

const ML_URL = process.env.ML_SERVICE_URL || "http://localhost:5001/ner";

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "file required" });
    const filePath = req.file.path;

    // 1) OCR
    const text = await doOCR(filePath);

    // 2) Send text to ML NER service
    const mlResp = await axios.post(ML_URL, { text });
    const entities = mlResp.data.entities || {};

    // 3) Build claim object with extracted fields
    const claim = new Claim({
      originalFile: req.file.filename,
      extractedText: text,
      holderName: entities.holderName || entities.PER || null,
      fatherMotherName: entities.fatherMotherName || null,
      village: entities.village || null,
      district: entities.district || null,
      coordinates: entities.coordinates ? {
        type: "Point",
        coordinates: [entities.coordinates.lon, entities.coordinates.lat]
      } : null,
      claimStatus: entities.claimStatus || null,
      area: entities.area || null,
      boundaries: entities.boundaries || null
    });

    await claim.save();

    res.json({ success: true, claim });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


export const uploadShapefile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).send("zip required");
    const zipPath = req.file.path;

    const geojson = await zipShpToGeoJSON(zipPath);

    // store each feature as PattaGeo
    const inserted = [];
    if (geojson.features && geojson.features.length > 0) {
      for (const f of geojson.features) {
        const pg = new PattaGeo({
          name: f.properties.name || f.properties.NAME || "patta",
          properties: f.properties,
          geometry: f.geometry,
          sourceFile: req.file.filename
        });
        await pg.save();
        inserted.push(pg);
      }
    }

    res.json({ success: true, count: inserted.length, inserted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

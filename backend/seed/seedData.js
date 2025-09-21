import mongoose from "mongoose";
import Village from "../models/Village.js";
import Claim from "../models/Claim.js";
import Asset from "../models/Asset.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/govportal"; // change if needed

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear old data
    await Village.deleteMany();
    await Claim.deleteMany();
    await Asset.deleteMany();
    console.log("🗑️ Old data cleared");

    // --- Villages ---
    const villages = await Village.insertMany([
      {
        name: "Village A",
        state: "Madhya Pradesh",
        district: "Mandla",
        block: "Bichhiya",
        geometry: {
          type: "Polygon",
          coordinates: [[[80.5, 23.5],[80.6,23.5],[80.6,23.6],[80.5,23.6],[80.5,23.5]]],
        },
      },
      {
        name: "Village B",
        state: "Odisha",
        district: "Kandhamal",
        block: "Baliguda",
        geometry: {
          type: "Polygon",
          coordinates: [[[84.0,20.0],[84.1,20.0],[84.1,20.1],[84.0,20.1],[84.0,20.0]]],
        },
      },
      {
        name: "Village C",
        state: "Tripura",
        district: "Dhalai",
        block: "Ambassa",
        geometry: {
          type: "Polygon",
          coordinates: [[[91.8,23.8],[91.9,23.8],[91.9,23.9],[91.8,23.9],[91.8,23.8]]],
        },
      },
      {
        name: "Village D",
        state: "Telangana",
        district: "Adilabad",
        block: "Utnoor",
        geometry: {
          type: "Polygon",
          coordinates: [[[78.5,19.5],[78.6,19.5],[78.6,19.6],[78.5,19.6],[78.5,19.5]]],
        },
      },
    ]);
    console.log("🏡 Villages inserted");

    // --- Claims ---
    const claims = await Claim.insertMany([
      {
        claimantName: "Ramesh Kumar",
        claimType: "IFR",
        tribe: "Gond",
        area: 1.2,
        status: "approved",
        geometry: {
          type: "Polygon",
          coordinates: [[[80.52,23.52],[80.55,23.52],[80.55,23.55],[80.52,23.55],[80.52,23.52]]],
        },
        village: villages[0]._id,
      },
      {
        claimantName: "Sita Bai",
        claimType: "IFR",
        tribe: "Baiga",
        area: 2.0,
        status: "pending",
        geometry: {
          type: "Polygon",
          coordinates: [[[84.02,20.02],[84.05,20.02],[84.05,20.05],[84.02,20.05],[84.02,20.02]]],
        },
        village: villages[1]._id,
      },
      {
        claimantName: "Debashish Tripura",
        claimType: "CR",
        tribe: "Tripuri",
        area: 5.0,
        status: "verified",
        geometry: {
          type: "Polygon",
          coordinates: [[[91.82,23.82],[91.85,23.82],[91.85,23.85],[91.82,23.85],[91.82,23.82]]],
        },
        village: villages[2]._id,
      },
      {
        claimantName: "Laxmi Naik",
        claimType: "IFR",
        tribe: "Kolam",
        area: 1.5,
        status: "rejected",
        geometry: {
          type: "Polygon",
          coordinates: [[[78.52,19.52],[78.55,19.52],[78.55,19.55],[78.52,19.55],[78.52,19.52]]],
        },
        village: villages[3]._id,
      },
    ]);
    console.log("📜 Claims inserted");

    // --- Assets ---
    const assets = await Asset.insertMany([
      {
        name: "Primary School",
        type: "school",
        geometry: {
          type: "Point",
          coordinates: [80.55, 23.55],
        },
        village: villages[0]._id,
      },
      {
        name: "Health Center",
        type: "health",
        geometry: {
          type: "Point",
          coordinates: [84.05, 20.05],
        },
        village: villages[1]._id,
      },
      {
        name: "Community Pond",
        type: "water",
        geometry: {
          type: "Point",
          coordinates: [91.85, 23.85],
        },
        village: villages[2]._id,
      },
      {
        name: "Road Junction",
        type: "road",
        geometry: {
          type: "Point",
          coordinates: [78.55, 19.55],
        },
        village: villages[3]._id,
      },
    ]);
    console.log("🏫 Assets inserted");

    console.log("✅ Demo dataset seeded for MP, Odisha, Tripura, Telangana!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();

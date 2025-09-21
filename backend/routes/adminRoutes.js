import express from "express";
import { createUser } from "../controllers/adminController.js";

const router = express.Router();

// no JWT yet, just open admin route
router.post("/create-user", createUser);

export default router;

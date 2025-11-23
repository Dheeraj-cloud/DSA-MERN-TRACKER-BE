import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  updateProgress,
  getUserProgress,
} from "../controllers/progressController.js";

const router = express.Router();

router.get("/", protect, getUserProgress);
router.post("/", protect, updateProgress);

export default router;

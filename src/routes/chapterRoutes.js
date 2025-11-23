import express from "express";
import {
  getChapters,
  getProblemsByChapter,
} from "../controllers/chapterController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getChapters);
router.get("/:chapterId/problems", protect, getProblemsByChapter);

export default router;

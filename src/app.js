import express from "express";
import protect from "./middleware/authMiddleware.js";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import Chapter from "./models/Chapter.js";
import Problem from "./models/Problem.js";
import chapterRoutes from "./routes/chapterRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/chapters", chapterRoutes);
app.use("/api/progress", progressRoutes);
// Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running 🚀" });
});

app.get("/api/private", protect, (req, res) => {
  res.json({
    message: "This is private data 🔐",
    user: req.user,
  });
});

app.get("/api/seed", async (req, res) => {
  const chapter = await Chapter.create({ title: "Arrays", order: 1 });

  await Problem.create({
    chapter: chapter._id,
    title: "Two Sum",
    level: "Easy",
    practiceUrl: "https://leetcode.com/problems/two-sum/",
    youtubeUrl: "https://youtu.be/KLlXCFG5TnA",
    articleUrl: "https://takeuforward.org/data-structure/two-sum/",
    order: 1,
  });

  res.json({ message: "Seeded!" });
});

export default app;

// src/data/seed.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Chapter from "../models/Chapter.js";
import Problem from "../models/Problem.js";
import chapters from "./chapterData.js";
import problems from "./problemData.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log("Connected to DB. Clearing old data...");

    await Chapter.deleteMany({});
    await Problem.deleteMany({});
    // Do NOT touch users collection here

    console.log("Old chapters & problems removed.");

    // Insert chapters
    const createdChapters = await Chapter.insertMany(chapters);
    console.log(`Inserted ${createdChapters.length} chapters.`);

    // Create a map slug -> ObjectId
    const chapterMap = {};
    createdChapters.forEach((chap) => {
      chapterMap[chap.slug] = chap._id;
    });

    // Map problems to real chapter IDs
    const problemDocs = problems.map((p) => ({
      title: p.title,
      level: p.level,
      youtubeUrl: p.youtubeUrl,
      practiceUrl: p.practiceUrl,
      articleUrl: p.articleUrl,
      tags: p.tags || [],
      order: p.order || 1,
      chapter: chapterMap[p.chapterSlug],
    }));

    await Problem.insertMany(problemDocs);

    console.log(`Inserted ${problemDocs.length} problems.`);
    console.log("✅ Seeding completed successfully.");

    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedData();

import asyncHandler from "express-async-handler";
import Chapter from "../models/Chapter.js";
import Problem from "../models/Problem.js";
import Progress from "../models/Progress.js";

// @desc Get all chapters with progress info
// @route GET /api/chapters
// @access Private
export const getChapters = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  const chapters = await Chapter.find().sort({ order: 1 });

  const result = await Promise.all(
    chapters.map(async (chapter) => {
      const totalProblems = await Problem.countDocuments({
        chapter: chapter._id,
      });

      const completedCount = userId
        ? await Progress.countDocuments({
            user: userId,
            chapter: chapter._id,
            isCompleted: true,
          })
        : 0;

      return {
        _id: chapter._id,
        title: chapter.title,
        order: chapter.order,
        totalProblems,
        completedCount,
      };
    })
  );

  res.json(result);
});

// @desc Get problems by chapter
// @route GET /api/chapters/:chapterId/problems
// @access Private
export const getProblemsByChapter = asyncHandler(async (req, res) => {
  const { chapterId } = req.params;

  const problems = await Problem.find({ chapter: chapterId });
  res.json(problems);
});

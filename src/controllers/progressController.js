import asyncHandler from "express-async-handler";
import Progress from "../models/Progress.js";
import Problem from "../models/Problem.js";

export const updateProgress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { problem, isCompleted } = req.body;
  const problemId = problem;

  const problemDoc = await Problem.findById(problemId);
  if (!problemDoc) {
    res.status(404);
    throw new Error("Problem not found");
  }

  const progress = await Progress.findOneAndUpdate(
    { user: userId, problem: problemId },
    {
      isCompleted: !!isCompleted,
      chapter: problemDoc.chapter,
    },
    { new: true, upsert: true }
  );

  res.json(progress);
});

export const getUserProgress = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const progressList = await Progress.find({
    user: userId,
    isCompleted: true,
  }).select("problem");

  const completedIds = progressList.map((item) => item.problem.toString());

  res.json(completedIds);
});

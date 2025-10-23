const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const jwt = require("jsonwebtoken");

// Middleware to verify token
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
}

// 🟢 1. Student View — Get all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().populate("employer", "name email");
    res.json(jobs);
  } catch (err) {
    console.error("❌ Error fetching jobs:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🟢 2. Employer — Post a new job
router.post("/post", verifyToken, async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    const newJob = new Job({
      title,
      description,
      category,
      location,
      employer: req.user.id,
    });
    await newJob.save();
    res.json({ message: "Job posted successfully", job: newJob });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🟢 3. Student — Apply for a job
router.post("/:jobId/apply", verifyToken, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const alreadyApplied = job.applicants.some(
      (a) => a.student.toString() === req.user.id
    );
    if (alreadyApplied)
      return res.status(400).json({ message: "You already applied" });

    job.applicants.push({ student: req.user.id });
    await job.save();

    res.json({ message: "Applied successfully" });
  } catch (err) {
    console.error("❌ Error applying for job:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🟢 4. Employer — View own jobs with applicants
router.get("/my-jobs", verifyToken, async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user.id })
      .populate("applicants.student", "name email")
      .exec();
    res.json(jobs);
  } catch (err) {
    console.error("❌ Error fetching employer jobs:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

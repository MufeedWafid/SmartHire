const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  resume: String,
  status: { type: String, default: "pending" },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Application", applicationSchema);

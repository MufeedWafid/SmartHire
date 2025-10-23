const express = require("express");
const router = express.Router();

// TEMP: Remove authMiddleware to test
router.get("/dashboard", async (req, res) => {
  res.json({
    message: "✅ Student Dashboard Working",
    jobs: [
      { id: 1, title: "Frontend Developer", company: "ABC Corp" },
      { id: 2, title: "Backend Developer", company: "XYZ Ltd" }
    ]
  });
});

module.exports = router;

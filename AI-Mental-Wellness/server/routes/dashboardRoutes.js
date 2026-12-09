const express = require("express");
const Dashboard = require("../models/Dashboard");

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    let dashboard = await Dashboard.findOne({ userId });

    if (!dashboard) {
      dashboard = await Dashboard.create({
        userId,
        wellnessScore: 0,
        currentMood: "Not Set",
        aiChats: 0,
        journalEntries: 0,
        meditationHours: 0,
        goalsCompleted: 0,
        totalGoals: 0
      });
    }

    res.status(200).json(dashboard);

  } catch (error) {

    res.status(500).json({
      message: "Failed to load dashboard data",
      error: error.message
    });

  }
});

module.exports = router;
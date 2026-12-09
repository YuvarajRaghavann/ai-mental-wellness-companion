const mongoose = require("mongoose");

const dashboardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    wellnessScore: {
      type: Number,
      default: 0
    },

    currentMood: {
      type: String,
      default: "Not Set"
    },

    aiChats: {
      type: Number,
      default: 0
    },

    journalEntries: {
      type: Number,
      default: 0
    },

    meditationHours: {
      type: Number,
      default: 0
    },

    goalsCompleted: {
      type: Number,
      default: 0
    },

    totalGoals: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Dashboard", dashboardSchema);
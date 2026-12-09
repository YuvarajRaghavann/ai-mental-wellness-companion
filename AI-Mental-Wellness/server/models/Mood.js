const moodSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    mood: {
      type: String,
      required: true,
    },

    emoji: {
      type: String,
      default: "🙂",
    },

    moodScore: {
      type: Number,
      required: true,
    },

    note: {
      type: String,
      default: "",
    },

    stressLevel: {
      type: Number,
      default: 0,
    },

    energyLevel: {
      type: Number,
      default: 0,
    },

    sleepHours: {
      type: Number,
      default: 0,
    },

    analysis: {
      type: String,
      default: "",
    },

    recommendedActivity: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);
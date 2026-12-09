const express = require("express");

const Mood = require("../models/Mood");

const router = express.Router();


// =====================================================
// MOOD ANALYSIS FUNCTION
// =====================================================

const analyzeMood = (
  mood,
  stressLevel,
  energyLevel,
  sleepHours
) => {

  let analysis = "";
  let recommendedActivity = "";

  if (
    mood === "Happy" ||
    mood === "Excited" ||
    mood === "Calm"
  ) {

    analysis =
      "Your emotional state appears positive. Continue maintaining healthy habits and activities that support your mental wellness.";

    recommendedActivity =
      "Gratitude Journaling";

  }

  else if (
    mood === "Sad" ||
    mood === "Lonely"
  ) {

    analysis =
      "You may be experiencing low emotional energy. Talking with someone you trust and practicing self-care may be helpful.";

    recommendedActivity =
      "Mindful Meditation";

  }

  else if (
    mood === "Anxious" ||
    mood === "Stressed"
  ) {

    analysis =
      "Your mood indicates possible emotional stress. Slow breathing, relaxation exercises, and taking a short break may help.";

    recommendedActivity =
      "Breathing Exercise";

  }

  else if (mood === "Angry") {

    analysis =
      "You may be experiencing strong emotions. Taking some quiet time and practicing controlled breathing can help you regain calmness.";

    recommendedActivity =
      "Relaxation Exercise";

  }

  else {

    analysis =
      "Your mood has been recorded. Continue observing your emotions and maintaining healthy daily habits.";

    recommendedActivity =
      "Mindfulness Practice";

  }


  if (stressLevel >= 70) {

    analysis +=
      " Your stress level is currently high, so relaxation activities are recommended.";

  }


  if (sleepHours < 6) {

    analysis +=
      " Your sleep duration appears low. Improving your sleep routine may support better emotional wellness.";

  }


  if (energyLevel >= 80) {

    analysis +=
      " Your energy level is good, which can support positive daily activities.";

  }


  return {
    analysis,
    recommendedActivity,
  };

};


// =====================================================
// SAVE MOOD
// =====================================================

router.post("/", async (req, res) => {

  try {

    const {
      userId,
      mood,
      moodScore,
      note,
      stressLevel,
      energyLevel,
      sleepHours,
    } = req.body;


    if (!userId || !mood) {

      return res.status(400).json({
        message: "User ID and mood are required",
      });

    }


    const moodAnalysis = analyzeMood(
      mood,
      stressLevel,
      energyLevel,
      sleepHours
    );


    const newMood = new Mood({

      userId,

      mood,

      moodScore,

      note,

      stressLevel,

      energyLevel,

      sleepHours,

      analysis: moodAnalysis.analysis,

      recommendedActivity:
        moodAnalysis.recommendedActivity,

    });


    const savedMood = await newMood.save();


    res.status(201).json({

      message: "Mood saved successfully",

      mood: savedMood,

    });

  }

  catch (error) {

    console.error(error);

    res.status(500).json({

      message: "Failed to save mood",

      error: error.message,

    });

  }

});


// =====================================================
// GET MOOD HISTORY
// =====================================================

router.get("/:userId", async (req, res) => {

  try {

    const moods = await Mood.find({

      userId: req.params.userId,

    }).sort({

      createdAt: -1,

    });


    res.status(200).json(moods);

  }

  catch (error) {

    res.status(500).json({

      message: "Failed to load mood history",

      error: error.message,

    });

  }

});


// =====================================================
// GET MOOD STATISTICS
// =====================================================

router.get(
  "/:userId/statistics",
  async (req, res) => {

    try {

      const moods = await Mood.find({

        userId: req.params.userId,

      });


      if (moods.length === 0) {

        return res.json({

          averageMoodScore: 0,

          averageStress: 0,

          averageEnergy: 0,

          averageSleep: 0,

          totalEntries: 0,

        });

      }


      const averageMoodScore =

        moods.reduce(

          (sum, mood) =>

            sum + mood.moodScore,

          0

        ) / moods.length;


      const averageStress =

        moods.reduce(

          (sum, mood) =>

            sum + mood.stressLevel,

          0

        ) / moods.length;


      const averageEnergy =

        moods.reduce(

          (sum, mood) =>

            sum + mood.energyLevel,

          0

        ) / moods.length;


      const averageSleep =

        moods.reduce(

          (sum, mood) =>

            sum + mood.sleepHours,

          0

        ) / moods.length;


      res.json({

        averageMoodScore:

          Math.round(averageMoodScore),

        averageStress:

          Math.round(averageStress),

        averageEnergy:

          Math.round(averageEnergy),

        averageSleep:

          Number(averageSleep.toFixed(1)),

        totalEntries: moods.length,

      });

    }

    catch (error) {

      res.status(500).json({

        message: "Failed to calculate statistics",

        error: error.message,

      });

    }

  }

);


// =====================================================
// DELETE MOOD
// =====================================================

router.delete("/:id", async (req, res) => {

  try {

    await Mood.findByIdAndDelete(

      req.params.id

    );


    res.json({

      message: "Mood deleted successfully",

    });

  }

  catch (error) {

    res.status(500).json({

      message: "Failed to delete mood",

      error: error.message,

    });

  }

});


module.exports = router;
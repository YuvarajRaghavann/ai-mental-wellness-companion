const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import "./MoodTracker.css";
import { useEffect, useState } from "react";
import axios from "axios";

function MoodTracker() {
  // =====================================================
  // USER
  // =====================================================

  const [user, setUser] = useState(null);

  // =====================================================
  // MOOD DATA
  // =====================================================

  const [selectedMood, setSelectedMood] = useState("");
  const [moodHistory, setMoodHistory] = useState([]);

  const [analysis, setAnalysis] = useState("");
  const [recommendedActivity, setRecommendedActivity] = useState("");

  // =====================================================
  // QUESTIONS / ANSWERS
  // =====================================================

  const [answers, setAnswers] = useState({});

  // =====================================================
  // UI
  // =====================================================

  const [loading, setLoading] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // =====================================================
  // ACTIVITY STATE
  // =====================================================

  const [activityStarted, setActivityStarted] = useState(false);
  const [activityTime, setActivityTime] = useState(0);
  const [activityPaused, setActivityPaused] = useState(false);

  const [breathingPhase, setBreathingPhase] = useState("Prepare");
  const [breathingCount, setBreathingCount] = useState(4);

  const [meditationTime, setMeditationTime] = useState(0);

  const [journalText, setJournalText] = useState("");

  const [walkStep, setWalkStep] = useState(0);

  const [talkReflection, setTalkReflection] = useState("");

  // =====================================================
  // MOODS
  // =====================================================

  const moods = [
    {
      name: "Happy",
      emoji: "😊",
      score: 90,
      color: "#22c55e",
      description: "Feeling positive and cheerful",
    },

    {
      name: "Calm",
      emoji: "😌",
      score: 80,
      color: "#06b6d4",
      description: "Feeling peaceful and relaxed",
    },

    {
      name: "Excited",
      emoji: "🤩",
      score: 95,
      color: "#f59e0b",
      description: "Feeling energetic and excited",
    },

    {
      name: "Sad",
      emoji: "😔",
      score: 35,
      color: "#6366f1",
      description: "Feeling low or unhappy",
    },

    {
      name: "Angry",
      emoji: "😡",
      score: 30,
      color: "#ef4444",
      description: "Feeling frustrated or angry",
    },

    {
      name: "Anxious",
      emoji: "😰",
      score: 40,
      color: "#8b5cf6",
      description: "Feeling worried or nervous",
    },
  ];

  // =====================================================
  // MOOD-SPECIFIC QUESTIONS
  // =====================================================

  const moodQuestions = {
    Happy: [
      {
        id: "happyReason",
        question: "What is making you feel happy today?",
        type: "choice",
        options: [
          "Good news",
          "Friends or family",
          "Personal achievement",
          "Something enjoyable",
          "I just feel good today",
        ],
      },

      {
        id: "happyEnergy",
        question: "How much positive energy do you have right now?",
        type: "choice",
        options: [
          "A little energy",
          "Moderate energy",
          "A lot of energy",
        ],
      },

      {
        id: "happyActivity",
        question: "What would you like to do with this positive mood?",
        type: "choice",
        options: [
          "Spend time with people",
          "Complete an important task",
          "Relax and enjoy myself",
          "Try something new",
        ],
      },
    ],

    Calm: [
      {
        id: "calmReason",
        question: "What is helping you feel calm today?",
        type: "choice",
        options: [
          "Peaceful environment",
          "Meditation or relaxation",
          "Good sleep",
          "Spending time alone",
          "Nothing specific",
        ],
      },

      {
        id: "calmMind",
        question: "How does your mind feel right now?",
        type: "choice",
        options: [
          "Very peaceful",
          "Mostly peaceful",
          "A little distracted",
        ],
      },

      {
        id: "calmActivity",
        question: "What would you prefer to do now?",
        type: "choice",
        options: [
          "Continue relaxing",
          "Meditate",
          "Read or listen to music",
          "Complete a small task",
        ],
      },
    ],

    Excited: [
      {
        id: "excitedReason",
        question: "What is making you feel excited?",
        type: "choice",
        options: [
          "Good news",
          "Upcoming event",
          "New opportunity",
          "Personal achievement",
          "Something fun",
        ],
      },

      {
        id: "excitedEnergy",
        question: "How energetic do you feel right now?",
        type: "choice",
        options: [
          "Moderately energetic",
          "Very energetic",
          "Extremely energetic",
        ],
      },

      {
        id: "excitedPlan",
        question: "What would you like to do with your energy?",
        type: "choice",
        options: [
          "Work on something important",
          "Spend time with friends",
          "Try something new",
          "Exercise or go outside",
        ],
      },
    ],

    Sad: [
      {
        id: "sadReason",
        question: "What is making you feel sad?",
        type: "choice",
        options: [
          "Personal problems",
          "Relationship problems",
          "Work or studies",
          "Missing someone",
          "I am not sure",
          "I prefer not to say",
        ],
      },

      {
        id: "sadIntensity",
        question: "How strongly are you feeling this sadness?",
        type: "choice",
        options: [
          "A little sad",
          "Moderately sad",
          "Very sad",
        ],
      },

      {
        id: "sadSupport",
        question: "What do you think might help you right now?",
        type: "choice",
        options: [
          "Talking to someone",
          "Writing my thoughts",
          "Being alone for some time",
          "Doing something enjoyable",
          "I am not sure",
        ],
      },
    ],

    Angry: [
      {
        id: "angryReason",
        question: "What is making you feel angry?",
        type: "choice",
        options: [
          "Someone's actions",
          "Work or studies",
          "Personal situation",
          "Feeling misunderstood",
          "I am not sure",
        ],
      },

      {
        id: "angryIntensity",
        question: "How strongly are you feeling this anger?",
        type: "choice",
        options: [
          "A little frustrated",
          "Moderately angry",
          "Very angry",
        ],
      },

      {
        id: "angryNeed",
        question: "What do you feel you need right now?",
        type: "choice",
        options: [
          "Some quiet time",
          "Talk about the problem",
          "Take a break",
          "Release my energy",
          "I am not sure",
        ],
      },
    ],

    Anxious: [
      {
        id: "anxietyReason",
        question: "What is making you feel anxious?",
        type: "choice",
        options: [
          "Work or studies",
          "Future uncertainty",
          "Personal relationships",
          "Health concerns",
          "Too many thoughts",
          "I am not sure",
        ],
      },

      {
        id: "anxietyIntensity",
        question: "How strongly are you feeling this anxiety?",
        type: "choice",
        options: [
          "A little anxious",
          "Moderately anxious",
          "Very anxious",
        ],
      },

      {
        id: "anxietySupport",
        question: "What do you think might help you right now?",
        type: "choice",
        options: [
          "Deep breathing",
          "Talking to someone",
          "Taking a break",
          "Writing my thoughts",
          "I am not sure",
        ],
      },
    ],
  };

  // =====================================================
  // ACTIVITIES
  // =====================================================

  const activities = [
    {
      title: "Deep Breathing",
      emoji: "🌬️",
      duration: "5 minutes",
      description:
        "Practice slow and deep breathing to calm your mind and reduce stress.",
    },

    {
      title: "Meditation",
      emoji: "🧘",
      duration: "10 minutes",
      description:
        "Focus on the present moment and relax your body and mind.",
    },

    {
      title: "Write a Journal",
      emoji: "📖",
      duration: "10 minutes",
      description:
        "Write down your thoughts and feelings to understand yourself better.",
    },

    {
      title: "Take a Walk",
      emoji: "🚶",
      duration: "15 minutes",
      description:
        "A short walk can improve your mood, energy, and mental clarity.",
    },

    {
      title: "Talk to Someone",
      emoji: "💬",
      duration: "15 minutes",
      description:
        "Talking with someone you trust can help you process your emotions.",
    },
  ];

  // =====================================================
  // LOAD USER
  // =====================================================

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.log("Invalid user data");
      }
    }
  }, []);

  // =====================================================
  // LOAD HISTORY
  // =====================================================

  useEffect(() => {
    const userId = user?._id || user?.id;

    if (userId) {
      loadMoodHistory(userId);
    }
  }, [user]);

  const [breathingPhaseIndex, setBreathingPhaseIndex] = useState(0);

  const breathingPhases = [
    {
      name: "Inhale",
      count: 4,
      instruction: "🌬️ Slowly breathe in",
    },
    {
      name: "Hold",
      count: 4,
      instruction: "⏸ Hold your breath gently",
    },
    {
      name: "Exhale",
      count: 4,
      instruction: "💨 Slowly breathe out",
    },
  ];
  // =====================================================
  // ACTIVITY TIMER
  // =====================================================

  useEffect(() => {
    let timer;

    if (
      activityStarted &&
      !activityPaused &&
      activityTime > 0
    ) {
      timer = setInterval(() => {
        setActivityTime((previousTime) => {
          if (previousTime <= 1) {
            clearInterval(timer);

            setActivityStarted(false);

            alert(
              "🎉 Activity completed! Well done for taking care of your wellness."
            );

            return 0;
          }

          return previousTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [
    activityStarted,
    activityPaused,
    activityTime,
  ]);

  // =====================================================
  // BREATHING EXERCISE TIMER
  // =====================================================

  useEffect(() => {
    let breathingTimer;

    if (
      selectedActivity?.title === "Deep Breathing" &&
      activityStarted &&
      !activityPaused
    ) {
      breathingTimer = setInterval(() => {
        setBreathingCount((previousCount) => {

          if (previousCount > 1) {
            return previousCount - 1;
          }

          setBreathingPhase((previousPhase) => {

            if (previousPhase === "Inhale") {
              return "Hold";
            }

            if (previousPhase === "Hold") {
              return "Exhale";
            }

            return "Inhale";

          });

          return breathingPhase === "Hold" ? 4 : 4;

        });

      }, 1000);
    }

    return () => {
      if (breathingTimer) {
        clearInterval(breathingTimer);
      }
    };

  }, [
    selectedActivity,
    activityStarted,
    activityPaused,
    breathingPhase,
  ]);

  // =====================================================
  // MEDITATION TIMER
  // =====================================================

  useEffect(() => {
    let meditationTimer;

    if (
      selectedActivity?.title === "Meditation" &&
      activityStarted &&
      !activityPaused &&
      meditationTime > 0
    ) {
      meditationTimer = setInterval(() => {
        setMeditationTime((previousTime) => {
          if (previousTime <= 1) {
            setActivityStarted(false);

            alert(
              "🧘 Meditation completed. Take a moment to notice how you feel."
            );

            return 0;
          }

          return previousTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(meditationTimer);
  }, [
    selectedActivity,
    activityStarted,
    activityPaused,
    meditationTime,
  ]);

  // =====================================================
  // GET HISTORY
  // =====================================================

  const loadMoodHistory = async (userId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/moods/${userId}`
      );

      setMoodHistory(response.data);
    } catch (error) {
      console.log("Unable to load mood history");

      const localHistory = JSON.parse(
        localStorage.getItem("moodHistory") || "[]"
      );

      setMoodHistory(localHistory);
    }
  };

  // =====================================================
  // SELECT MOOD
  // =====================================================

  const selectMood = (mood) => {
    setSelectedMood(mood.name);

    setAnswers({});

    setAnalysis("");

    setRecommendedActivity("");
  };

  // =====================================================
  // ANSWER QUESTION
  // =====================================================

  const handleAnswer = (questionId, answer) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,

      [questionId]: answer,
    }));
  };

  // =====================================================
  // GENERATE ANALYSIS
  // =====================================================

  const generateAnalysis = () => {
    const currentMood = selectedMood;

    if (currentMood === "Happy") {
      return `You are currently experiencing a positive emotional state. Your responses suggest that you have positive energy and are able to recognize the things that bring you happiness. Continue using this positive energy for meaningful activities and relationships. 😊`;
    }

    if (currentMood === "Calm") {
      return `Your responses indicate that you are currently in a peaceful emotional state. This is a good opportunity to maintain your balance through relaxation, mindfulness, and healthy daily routines. 😌`;
    }

    if (currentMood === "Excited") {
      return `You appear to be experiencing high positive energy and excitement. This energy can be useful for completing meaningful tasks, spending time with others, and trying new activities. 🤩`;
    }

    if (currentMood === "Sad") {
      return `You are currently experiencing sadness. Your responses suggest that something may be emotionally affecting you. It may help to express your feelings through journaling or talking with someone you trust. You do not have to handle difficult feelings alone. 💙`;
    }

    if (currentMood === "Angry") {
      return `Your responses suggest that you are experiencing frustration or anger. Before reacting, try creating some space between yourself and the situation. Slow breathing, a short walk, or expressing your thoughts calmly may help. 🌿`;
    }

    if (currentMood === "Anxious") {
      return `Your responses suggest that you may be experiencing worry or anxiety. Try focusing on one thing at a time and using slow breathing to calm your body. Writing down your thoughts or talking to someone you trust may also help. 💜`;
    }

    return "Your emotional check-in has been recorded.";
  };

  // =====================================================
  // RECOMMEND ACTIVITY BASED ON ANSWERS
  // =====================================================

  const generateRecommendation = () => {
    const answerValues = Object.values(answers);

    if (
      answerValues.includes("Deep breathing") ||
      selectedMood === "Anxious"
    ) {
      return "Deep Breathing";
    }

    if (
      answerValues.includes("Writing my thoughts") ||
      answerValues.includes("Write my thoughts") ||
      selectedMood === "Sad"
    ) {
      return "Write a Journal";
    }

    if (
      answerValues.includes("Talking to someone") ||
      answerValues.includes("Talk about the problem") ||
      answerValues.includes("Spend time with people")
    ) {
      return "Talk to Someone";
    }

    if (
      answerValues.includes("Release my energy") ||
      answerValues.includes("Exercise or go outside") ||
      selectedMood === "Angry" ||
      selectedMood === "Excited"
    ) {
      return "Take a Walk";
    }

    if (
      answerValues.includes("Meditate") ||
      answerValues.includes("Continue relaxing") ||
      selectedMood === "Calm"
    ) {
      return "Meditation";
    }

    return "Meditation";
  };

  // =====================================================
  // CONVERT ANSWERS TO DATA
  // =====================================================

  const calculateWellnessData = () => {
    let stressLevel = 40;

    let energyLevel = 50;

    let sleepHours = 7;

    if (selectedMood === "Happy") {
      stressLevel = 20;
      energyLevel = 80;
    }

    if (selectedMood === "Calm") {
      stressLevel = 15;
      energyLevel = 60;
    }

    if (selectedMood === "Excited") {
      stressLevel = 25;
      energyLevel = 90;
    }

    if (selectedMood === "Sad") {
      stressLevel = 65;
      energyLevel = 35;
    }

    if (selectedMood === "Angry") {
      stressLevel = 85;
      energyLevel = 70;
    }

    if (selectedMood === "Anxious") {
      stressLevel = 80;
      energyLevel = 40;
    }

    return {
      stressLevel,
      energyLevel,
      sleepHours,
    };
  };

  // =====================================================
  // SAVE MOOD
  // =====================================================

  const saveMood = async () => {
    if (!selectedMood) {
      alert("Please select your mood first.");
      return;
    }

    const questions = moodQuestions[selectedMood];

    const unansweredQuestion = questions.find(
      (question) => !answers[question.id]
    );

    if (unansweredQuestion) {
      alert("Please answer all questions before saving your mood.");
      return;
    }

    setLoading(true);

    const selectedMoodData = moods.find(
      (mood) => mood.name === selectedMood
    );

    const wellnessData = calculateWellnessData();

    const localAnalysis = generateAnalysis();

    const localRecommendation = generateRecommendation();

    const moodData = {
      userId: user?._id || user?.id || "guest",

      mood: selectedMoodData.name,

      emoji: selectedMoodData.emoji,

      moodScore: selectedMoodData.score,

      stressLevel: wellnessData.stressLevel,

      energyLevel: wellnessData.energyLevel,

      sleepHours: wellnessData.sleepHours,

      note: JSON.stringify(answers),

      analysis: localAnalysis,

      recommendedActivity: localRecommendation,
    };

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/moods`,
        moodData
      );

      setAnalysis(
        response.data.analysis || localAnalysis
      );

      setRecommendedActivity(
        response.data.recommendedActivity ||
        localRecommendation
      );

      await loadMoodHistory(
        user?._id || user?.id
      );

      setAnswers({});
    } catch (error) {
      console.log("Backend unavailable. Saving locally.");

      const localMoodData = {
        ...moodData,

        createdAt: new Date().toISOString(),
      };

      const existingHistory = JSON.parse(
        localStorage.getItem("moodHistory") || "[]"
      );

      const updatedHistory = [
        localMoodData,
        ...existingHistory,
      ];

      localStorage.setItem(
        "moodHistory",
        JSON.stringify(updatedHistory)
      );

      setMoodHistory(updatedHistory);

      setAnalysis(localAnalysis);

      setRecommendedActivity(localRecommendation);
    }

    setLoading(false);
  };

  // =====================================================
  // CLEAR HISTORY
  // =====================================================

  const clearHistory = async () => {
    if (!window.confirm("Clear all mood history?")) {
      return;
    }

    localStorage.removeItem("moodHistory");

    setMoodHistory([]);
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    return new Date(date).toLocaleString([], {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================================
  // ACTIVITY
  // =====================================================

  const openActivity = (activity) => {
    setSelectedActivity(activity);

    setActivityStarted(false);

    setActivityPaused(false);

    setActivityTime(0);

    setMeditationTime(0);

    setBreathingPhase("Prepare");

    setBreathingCount(4);

    setJournalText("");

    setWalkStep(0);

    setTalkReflection("");
  };

  const closeActivity = () => {
    setSelectedActivity(null);

    setActivityStarted(false);

    setActivityPaused(false);

    setActivityTime(0);

    setMeditationTime(0);

    setJournalText("");

    setWalkStep(0);

    setTalkReflection("");
  };

  // =====================================================
  // START ACTIVITY
  // =====================================================

  const startActivity = () => {
    if (!selectedActivity) {
      return;
    }

    if (selectedActivity.title === "Deep Breathing") {
      setBreathingPhase("Inhale");

      setBreathingCount(4);

      setActivityStarted(true);

      setActivityPaused(false);

      return;
    }

    if (selectedActivity.title === "Meditation") {
      setMeditationTime(10 * 60);

      setActivityStarted(true);

      setActivityPaused(false);

      return;
    }

    if (selectedActivity.title === "Take a Walk") {
      setWalkStep(1);

      setActivityStarted(true);

      setActivityPaused(false);

      return;
    }

    if (selectedActivity.title === "Write a Journal") {
      setActivityStarted(true);

      return;
    }

    if (selectedActivity.title === "Talk to Someone") {
      setActivityStarted(true);

      return;
    }
  };

  // =====================================================
  // PAUSE / RESUME ACTIVITY
  // =====================================================

  const toggleActivityPause = () => {
    setActivityPaused(
      (previousState) => !previousState
    );
  };

  // =====================================================
  // STOP ACTIVITY
  // =====================================================

  const stopActivity = () => {
    setActivityStarted(false);

    setActivityPaused(false);

    setActivityTime(0);

    setMeditationTime(0);
  };

  // =====================================================
  // SAVE JOURNAL
  // =====================================================

  const saveJournal = () => {
    if (!journalText.trim()) {
      alert("Please write something in your journal first.");
      return;
    }

    const journalEntry = {
      text: journalText,

      mood: selectedMood || "Not specified",

      createdAt: new Date().toISOString(),
    };

    const existingJournal = JSON.parse(
      localStorage.getItem("journalEntries") || "[]"
    );

    localStorage.setItem(
      "journalEntries",
      JSON.stringify([
        journalEntry,
        ...existingJournal,
      ])
    );

    alert("📖 Your journal entry has been saved.");

    setJournalText("");

    setActivityStarted(false);
  };

  // =====================================================
  // WALK NEXT STEP
  // =====================================================

  const nextWalkStep = () => {
    if (walkStep < 4) {
      setWalkStep((previousStep) => previousStep + 1);
    } else {
      alert(
        "🚶 Walking activity completed! Notice how your body and mind feel now."
      );

      setActivityStarted(false);
    }
  };

  // =====================================================
  // CURRENT MOOD
  // =====================================================

  const currentMoodData = moods.find(
    (mood) => mood.name === selectedMood
  );

  const currentQuestions =
    selectedMood
      ? moodQuestions[selectedMood]
      : [];

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <div className="mood-page">

      {/* HEADER */}

      <header className="mood-header">

        <div className="mood-brand">

          <div className="mood-logo">
            🧠
          </div>

          <div>

            <h1>
              MindCare AI
            </h1>

            <p>
              Understand your emotions. Improve your wellness.
            </p>

          </div>

        </div>

        <div className="mood-user">

          <div className="mood-user-avatar">

            {user?.name
              ? user.name.charAt(0).toUpperCase()
              : "G"}

          </div>

          <div>

            <strong>
              {user?.name || "Guest User"}
            </strong>

            <span>
              {user?.email || "guest@example.com"}
            </span>

          </div>

        </div>

      </header>

      <main className="mood-container">

        {/* HERO */}

        <section className="mood-hero">

          <div>

            <span className="mood-tag">
              ✨ DAILY EMOTIONAL CHECK-IN
            </span>

            <h2>
              How are you feeling
              <br />

              <span>
                today?
              </span>

            </h2>

            <p>
              Select your mood and answer a few simple
              questions. MindCare AI will understand your
              emotional state.
            </p>

          </div>

          <div className="hero-emoji">

            {currentMoodData?.emoji || "🌈"}

          </div>

        </section>

        {/* MOOD SELECTION */}

        <section className="mood-section">

          <div className="section-title">

            <div>

              <h2>
                1. Choose Your Mood
              </h2>

              <p>
                There is no right or wrong answer.
                Choose what feels closest to you.
              </p>

            </div>

            <span className="mood-date">
              📅 {new Date().toLocaleDateString()}
            </span>

          </div>

          <div className="mood-grid">

            {moods.map((mood) => (

              <button
                key={mood.name}
                className={`mood-option ${selectedMood === mood.name
                  ? "selected"
                  : ""
                  }`}
                onClick={() => selectMood(mood)}
                style={{
                  "--mood-color": mood.color,
                }}
              >

                <span className="mood-option-emoji">
                  {mood.emoji}
                </span>

                <strong>
                  {mood.name}
                </strong>

                <small>
                  {mood.description}
                </small>

              </button>

            ))}

          </div>

        </section>

        {/* DYNAMIC QUESTIONS */}

        {selectedMood && (

          <section className="questions-section">

            <div className="questions-header">

              <span className="question-number">
                2
              </span>

              <div>

                <h2>
                  Tell us a little more
                </h2>

                <p>
                  Your answers help MindCare AI understand
                  your current emotional state.
                </p>

              </div>

            </div>

            <div className="questions-list">

              {currentQuestions.map(
                (question, index) => (

                  <div
                    className="question-card"
                    key={question.id}
                  >

                    <div className="question-title">

                      <span>
                        {index + 1}
                      </span>

                      <h3>
                        {question.question}
                      </h3>

                    </div>

                    <div className="answer-options">

                      {question.options.map(
                        (option) => (

                          <button
                            key={option}
                            className={
                              answers[
                                question.id
                              ] === option
                                ? "answer-option active"
                                : "answer-option"
                            }
                            onClick={() =>
                              handleAnswer(
                                question.id,
                                option
                              )
                            }
                          >

                            <span>

                              {answers[
                                question.id
                              ] === option
                                ? "✓"
                                : "○"}

                            </span>

                            {option}

                          </button>

                        )
                      )}

                    </div>

                  </div>

                )
              )}

            </div>

            <div className="privacy-note">

              🔒 Your emotional responses are private
              and used only to personalize your wellness
              insights.

            </div>

            <button
              className="save-mood-button"
              onClick={saveMood}
              disabled={loading}
            >

              {loading
                ? "🤖 Understanding Your Mood..."
                : "✨ Analyze My Emotional Wellness"}

            </button>

          </section>

        )}

        {/* ANALYSIS */}

        {analysis && (

          <section className="mood-analysis">

            <div className="analysis-icon">
              🤖
            </div>

            <div>

              <span>
                AI WELLNESS INSIGHT
              </span>

              <h2>
                Your Emotional Analysis
              </h2>

              <p>
                {analysis}
              </p>

              {recommendedActivity && (

                <div className="recommended-activity">

                  🌿 Recommended Activity:

                  <strong>
                    {recommendedActivity}
                  </strong>

                </div>

              )}

            </div>

          </section>

        )}

        {/* HISTORY AND ACTIVITIES */}

        <div className="mood-dashboard-grid">

          <section className="history-card">

            <div className="card-heading">

              <div>

                <h2>
                  📊 Mood History
                </h2>

                <p>
                  Your recent emotional journey
                </p>

              </div>

              {moodHistory.length > 0 && (

                <button
                  className="clear-button"
                  onClick={clearHistory}
                >
                  Clear
                </button>

              )}

            </div>

            {moodHistory.length === 0 ? (

              <div className="empty-history">

                <span>
                  📭
                </span>

                <p>
                  No mood history yet.
                </p>

                <small>
                  Complete your first emotional check-in.
                </small>

              </div>

            ) : (

              <div className="history-list">

                {moodHistory
                  .slice(0, 5)
                  .map((item, index) => (

                    <div
                      className="history-item"
                      key={item._id || index}
                    >

                      <div className="history-emoji">

                        {item.emoji || "🙂"}

                      </div>

                      <div className="history-info">

                        <strong>
                          {item.mood}
                        </strong>

                        <span>
                          {formatDate(
                            item.createdAt ||
                            item.date
                          )}
                        </span>

                      </div>

                      <div className="history-status">
                        ✓
                      </div>

                    </div>

                  ))}

              </div>

            )}

          </section>

          <section className="activities-card">

            <div className="card-heading">

              <div>

                <h2>
                  🌿 Wellness Activities
                </h2>

                <p>
                  Activities that may support you
                </p>

              </div>

            </div>

            <div className="activities-list">

              {activities.map((activity) => (

                <button
                  className={`activity-item ${recommendedActivity === activity.title
                    ? "recommended-activity-item"
                    : ""
                    }`}
                  key={activity.title}
                  onClick={() =>
                    openActivity(activity)
                  }
                >

                  <span className="activity-emoji">
                    {activity.emoji}
                  </span>

                  <div>

                    <strong>
                      {activity.title}
                    </strong>

                    <span>
                      {activity.duration}
                    </span>

                    {recommendedActivity ===
                      activity.title && (

                        <small className="recommended-label">
                          ✨ Recommended for you
                        </small>

                      )}

                  </div>

                  <span className="activity-arrow">
                    →
                  </span>

                </button>

              ))}

            </div>

          </section>

        </div>

      </main>

      {/* ACTIVITY MODAL */}

      {selectedActivity && (

        <div
          className="activity-overlay"
          onClick={closeActivity}
        >

          <div
            className="activity-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={closeActivity}
            >
              ×
            </button>

            <div className="modal-emoji">
              {selectedActivity.emoji}
            </div>

            <h2>
              {selectedActivity.title}
            </h2>

            <span className="modal-duration">
              ⏱ {selectedActivity.duration}
            </span>

            <p>
              {selectedActivity.description}
            </p>

            {/* ========================================= */}
            {/* DEEP BREATHING */}
            {/* ========================================= */}

            {selectedActivity.title ===
              "Deep Breathing" && (

                <div className="special-activity-content">

                  {!activityStarted ? (

                    <>

                      <h3>
                        🌬️ Guided Breathing Exercise
                      </h3>

                      <p>
                        Follow the breathing pattern:
                        Inhale → Hold → Exhale.
                      </p>

                      <button
                        className="start-activity-button"
                        onClick={startActivity}
                      >
                        Start Breathing ✨
                      </button>

                    </>

                  ) : (

                    <div className="breathing-exercise">

                      <div className="breathing-circle">

                        <span>
                          {breathingPhase}
                        </span>

                        <strong>
                          {breathingCount}
                        </strong>

                      </div>

                      <p>
                        {
                          breathingPhases[breathingPhaseIndex]
                            ?.instruction
                        }
                      </p>

                      <button
                        className="pause-activity-button"
                        onClick={toggleActivityPause}
                      >

                        {activityPaused
                          ? "▶ Resume"
                          : "⏸ Pause"}

                      </button>

                      <button
                        className="stop-activity-button"
                        onClick={stopActivity}
                      >

                        ⏹ Stop

                      </button>

                    </div>

                  )}

                </div>

              )}

            {/* ========================================= */}
            {/* MEDITATION */}
            {/* ========================================= */}

            {selectedActivity.title ===
              "Meditation" && (

                <div className="special-activity-content">

                  {!activityStarted ? (

                    <>

                      <h3>
                        🧘 Mindfulness Meditation
                      </h3>

                      <p>
                        Sit comfortably, close your eyes,
                        and focus on your breathing.
                      </p>

                      <button
                        className="start-activity-button"
                        onClick={startActivity}
                      >
                        Begin Meditation ✨
                      </button>

                    </>

                  ) : (

                    <div className="meditation-exercise">

                      <div className="meditation-time">

                        {Math.floor(
                          meditationTime / 60
                        )
                          .toString()
                          .padStart(2, "0")}

                        :

                        {(meditationTime % 60)
                          .toString()
                          .padStart(2, "0")}

                      </div>

                      <p>
                        🧘 Focus on the present moment.
                      </p>

                      <p>
                        Notice your breathing without
                        trying to change it.
                      </p>

                      <div className="activity-controls">

                        <button
                          className="pause-activity-button"
                          onClick={
                            toggleActivityPause
                          }
                        >

                          {activityPaused
                            ? "▶ Resume"
                            : "⏸ Pause"}

                        </button>

                        <button
                          className="stop-activity-button"
                          onClick={stopActivity}
                        >

                          ⏹ Stop

                        </button>

                      </div>

                    </div>

                  )}

                </div>

              )}

            {/* ========================================= */}
            {/* WRITE A JOURNAL */}
            {/* ========================================= */}

            {selectedActivity.title ===
              "Write a Journal" && (

                <div className="special-activity-content">

                  <h3>
                    📖 Express Your Thoughts
                  </h3>

                  <textarea
                    className="activity-journal-input"
                    placeholder="Write whatever is on your mind..."
                    value={journalText}
                    onChange={(event) =>
                      setJournalText(
                        event.target.value
                      )
                    }
                  />

                  <button
                    className="start-activity-button"
                    onClick={saveJournal}
                  >
                    Save Journal Entry ✨
                  </button>

                </div>

              )}

            {/* ========================================= */}
            {/* TAKE A WALK */}
            {/* ========================================= */}

            {selectedActivity.title ===
              "Take a Walk" && (

                <div className="special-activity-content">

                  {!activityStarted ? (

                    <>

                      <h3>
                        🚶 Mindful Walking
                      </h3>

                      <p>
                        Take a short walk and pay attention
                        to your surroundings.
                      </p>

                      <button
                        className="start-activity-button"
                        onClick={startActivity}
                      >
                        Start Walk ✨
                      </button>

                    </>

                  ) : (

                    <div className="walk-exercise">

                      {walkStep === 1 && (
                        <p>
                          🚶 Step 1: Walk slowly and notice
                          your surroundings.
                        </p>
                      )}

                      {walkStep === 2 && (
                        <p>
                          🌳 Step 2: Notice five things you
                          can see around you.
                        </p>
                      )}

                      {walkStep === 3 && (
                        <p>
                          🌬️ Step 3: Notice the air, sounds,
                          and movement around you.
                        </p>
                      )}

                      {walkStep === 4 && (
                        <p>
                          😊 Step 4: Take a deep breath and
                          notice how you feel now.
                        </p>
                      )}

                      <button
                        className="start-activity-button"
                        onClick={nextWalkStep}
                      >

                        {walkStep === 4
                          ? "Complete Walk ✨"
                          : "Next Step →"}

                      </button>

                    </div>

                  )}

                </div>

              )}

            {/* ========================================= */}
            {/* TALK TO SOMEONE */}
            {/* ========================================= */}

            {selectedActivity.title ===
              "Talk to Someone" && (

                <div className="special-activity-content">

                  <h3>
                    💬 Connect With Someone You Trust
                  </h3>

                  <p>
                    Think of someone you feel comfortable
                    talking to.
                  </p>

                  <p>
                    You can start the conversation with:
                  </p>

                  <div className="conversation-prompt">

                    “I have been feeling a little
                    overwhelmed and I would like to talk.”

                  </div>

                  <textarea
                    className="activity-journal-input"
                    placeholder="After talking, how do you feel?"
                    value={talkReflection}
                    onChange={(event) =>
                      setTalkReflection(
                        event.target.value
                      )
                    }
                  />

                  <button
                    className="start-activity-button"
                    onClick={() => {

                      if (!talkReflection.trim()) {

                        alert(
                          "Please write a short reflection."
                        );

                        return;

                      }

                      alert(
                        "💬 Thank you for reflecting on your feelings."
                      );

                      setTalkReflection("");

                      setActivityStarted(false);

                    }}
                  >
                    Save Reflection ✨
                  </button>

                </div>

              )}

          </div>

        </div>

      )}

    </div>
  );
}

export default MoodTracker;
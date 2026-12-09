const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import "./Reports.css";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

function Reports() {
  // =====================================================
  // USER
  // =====================================================

  const [user, setUser] = useState(null);

  // =====================================================
  // REPORT DATA
  // =====================================================

  const [report, setReport] = useState(null);

  // =====================================================
  // UI
  // =====================================================

  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const reportRef = useRef(null);

  // =====================================================
  // LOAD USER
  // =====================================================

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Invalid user data");
        setLoading(false);
        setError("Invalid user session. Please login again.");
      }
    } else {
      setLoading(false);
      setError("User session not found. Please login again.");
    }
  }, []);

  // =====================================================
  // LOAD REPORT
  // =====================================================

  useEffect(() => {
    if (user) {
      loadReport();
    }
  }, [user]);

  // =====================================================
  // GET USER EMAIL
  // =====================================================

  const getUserEmail = () => {
    if (!user) {
      return null;
    }

    return (
      user.email ||
      user.userEmail ||
      user.username ||
      null
    );
  };

  // =====================================================
  // CALCULATE MOOD SCORE
  // =====================================================

  const calculateMoodScore = (mood) => {
    if (!mood) {
      return 0;
    }

    const normalizedMood = String(mood).toLowerCase();

    if (
      normalizedMood.includes("happy") ||
      normalizedMood.includes("joy") ||
      normalizedMood.includes("excellent") ||
      normalizedMood.includes("excited")
    ) {
      return 90;
    }

    if (
      normalizedMood.includes("good") ||
      normalizedMood.includes("calm") ||
      normalizedMood.includes("relaxed") ||
      normalizedMood.includes("positive")
    ) {
      return 80;
    }

    if (
      normalizedMood.includes("neutral") ||
      normalizedMood.includes("okay") ||
      normalizedMood.includes("normal")
    ) {
      return 60;
    }

    if (
      normalizedMood.includes("sad") ||
      normalizedMood.includes("tired") ||
      normalizedMood.includes("low")
    ) {
      return 40;
    }

    if (
      normalizedMood.includes("angry") ||
      normalizedMood.includes("stress") ||
      normalizedMood.includes("anxious") ||
      normalizedMood.includes("bad")
    ) {
      return 30;
    }

    return 50;
  };

  // =====================================================
  // CALCULATE WELLNESS SCORE
  // =====================================================

  const calculateWellnessScore = (dashboard) => {
    if (!dashboard) {
      return 0;
    }

    // Use existing dashboard wellness score if available
    if (
      dashboard.wellnessScore !== undefined &&
      dashboard.wellnessScore !== null &&
      Number(dashboard.wellnessScore) > 0
    ) {
      return Math.min(
        100,
        Math.max(
          0,
          Math.round(Number(dashboard.wellnessScore))
        )
      );
    }

    const moodScore = calculateMoodScore(
      dashboard.currentMood
    );

    const journalEntries =
      Number(dashboard.journalEntries) || 0;

    const meditationHours =
      Number(dashboard.meditationHours) || 0;

    const moodProgress =
      Math.min(journalEntries * 2, 20);

    const meditationProgress =
      Math.min(meditationHours * 5, 20);

    const score = Math.min(
      100,
      Math.round(
        moodScore * 0.6 +
        moodProgress +
        meditationProgress
      )
    );

    return score;
  };

  // =====================================================
  // CREATE MOOD DISTRIBUTION
  // =====================================================

  const createMoodDistribution = (moodHistory) => {
    if (
      !Array.isArray(moodHistory) ||
      moodHistory.length === 0
    ) {
      return [];
    }

    const moodMap = {};

    moodHistory.forEach((item) => {
      const mood =
        item?.mood || "Unknown";

      if (!moodMap[mood]) {
        moodMap[mood] = 0;
      }

      moodMap[mood]++;
    });

    const total = moodHistory.length;

    const emojiMap = {
      Happy: "😊",
      Sad: "😔",
      Angry: "😠",
      Anxious: "😟",
      Stressed: "😣",
      Calm: "😌",
      Excited: "🤩",
      Neutral: "😐",
      Tired: "😴",
      Relaxed: "😌",
      Good: "🙂",
      Bad: "😞"
    };

    return Object.entries(moodMap)
      .map(([mood, count]) => ({
        mood,
        count,
        percentage: Math.round(
          (count / total) * 100
        ),
        emoji:
          emojiMap[mood] ||
          emojiMap[
            Object.keys(emojiMap).find(
              (key) =>
                key.toLowerCase() ===
                mood.toLowerCase()
            )
          ] ||
          "🙂"
      }))
      .sort(
        (a, b) =>
          b.count - a.count
      );
  };

  // =====================================================
  // CREATE RECENT MOODS
  // =====================================================

  const createRecentMoods = (moodHistory) => {
    if (
      !Array.isArray(moodHistory)
    ) {
      return [];
    }

    return moodHistory
      .slice()
      .sort(
        (a, b) =>
          new Date(
            b.date || b.createdAt
          ) -
          new Date(
            a.date || a.createdAt
          )
      )
      .slice(0, 10)
      .map((item, index) => {
        const score =
          calculateMoodScore(item.mood);

        return {
          _id:
            item._id ||
            `mood-${index}`,
          mood:
            item.mood ||
            "Unknown",
          moodScore: score,
          stressLevel:
            Math.max(
              0,
              100 - score
            ),
          energyLevel:
            Math.min(
              100,
              score + 5
            ),
          emoji:
            item.emoji ||
            "🙂",
          createdAt:
            item.date ||
            item.createdAt ||
            new Date()
        };
      });
  };

  // =====================================================
  // CALCULATE JOURNAL STREAK
  // =====================================================

  const calculateJournalStreak = (dashboard) => {
    /*
      Your current Dashboard model stores the total
      number of journal entries, but does not store
      individual journal dates.

      Therefore, we use a safe approximation based
      on the available dashboard data.
    */

    const journalEntries =
      Number(
        dashboard?.journalEntries
      ) || 0;

    if (journalEntries <= 0) {
      return 0;
    }

    return Math.min(
      journalEntries,
      30
    );
  };

  // =====================================================
  // CREATE AI SUMMARY
  // =====================================================

  const createAISummary = (
    dashboard,
    wellnessScore,
    moodDistribution
  ) => {
    const currentMood =
      dashboard?.currentMood ||
      "Not Set";

    const journalEntries =
      Number(
        dashboard?.journalEntries
      ) || 0;

    const meditationHours =
      Number(
        dashboard?.meditationHours
      ) || 0;

    if (
      wellnessScore >= 80
    ) {
      return `Your current wellness indicators show a positive overall pattern. Your current mood is ${currentMood}. Continue maintaining healthy routines and using MindCare AI regularly to monitor your emotional wellness.`;
    }

    if (
      wellnessScore >= 60
    ) {
      return `Your wellness indicators are showing a generally good pattern. Your current mood is ${currentMood}. Continue tracking your emotions, journaling and maintaining healthy daily habits to strengthen your overall wellness.`;
    }

    if (
      wellnessScore >= 40
    ) {
      return `Your wellness indicators suggest there is room for improvement. Your current mood is ${currentMood}. Regular mood tracking, journaling, relaxation activities and consistent self-care may help you better understand your emotional patterns.`;
    }

    return `Your recent wellness indicators suggest that you may benefit from paying more attention to your emotional wellbeing. Your current mood is ${currentMood}. Consider using the Mood Tracker, Journal and relaxation activities regularly so MindCare AI can provide more personalized insights.`;
  };

  // =====================================================
  // CREATE RECOMMENDATIONS
  // =====================================================

  const createRecommendations = (
    dashboard,
    wellnessScore
  ) => {
    const recommendations = [];

    const currentMood =
      String(
        dashboard?.currentMood ||
          ""
      ).toLowerCase();

    const journalEntries =
      Number(
        dashboard?.journalEntries
      ) || 0;

    const meditationHours =
      Number(
        dashboard?.meditationHours
      ) || 0;

    if (
      currentMood.includes("sad") ||
      currentMood.includes("stress") ||
      currentMood.includes("anxious") ||
      currentMood.includes("angry")
    ) {
      recommendations.push(
        "Practice deep breathing or a short meditation when difficult emotions increase."
      );
    }

    if (
      journalEntries < 5
    ) {
      recommendations.push(
        "Continue maintaining a consistent journaling routine."
      );
    } else {
      recommendations.push(
        "Keep writing regularly to understand your emotional patterns."
      );
    }

    if (
      meditationHours < 1
    ) {
      recommendations.push(
        "Try including a short meditation session in your daily routine."
      );
    } else {
      recommendations.push(
        "Maintain your meditation routine to support emotional balance."
      );
    }

    if (
      wellnessScore < 60
    ) {
      recommendations.push(
        "Use Mood Tracker regularly so MindCare AI can identify changes in your emotional wellness."
      );
    } else {
      recommendations.push(
        "Continue your current healthy wellness habits and monitor your progress."
      );
    }

    return recommendations;
  };

  // =====================================================
  // LOAD REPORT FROM EXISTING DASHBOARD API
  // =====================================================

  const loadReport = async () => {
    try {
      setLoading(true);
      setError("");

      const userEmail =
        getUserEmail();

      if (!userEmail) {
        setError(
          "Unable to identify your email. Please login again."
        );
        return;
      }

      /*
        IMPORTANT:

        We are NOT calling:

        /api/reports/:userId

        because that route does not exist in your
        current server.js.

        We are using your existing:

        /api/dashboard/:userEmail
      */

      const response =
        await axios.get(
          `${API_BASE_URL}/api/dashboard/${encodeURIComponent(
            userEmail
          )}`
        );

      const dashboard =
        response.data?.dashboard ||
        response.data;

      if (!dashboard) {
        setError(
          "No wellness data was found."
        );
        return;
      }

      const moodHistory =
        dashboard.moodHistory || [];

      const moodDistribution =
        createMoodDistribution(
          moodHistory
        );

      const recentMoods =
        createRecentMoods(
          moodHistory
        );

      const wellnessScore =
        calculateWellnessScore(
          dashboard
        );

      const totalMoodEntries =
        moodHistory.length;

      const averageMoodScore =
        totalMoodEntries > 0
          ? Math.round(
              moodHistory.reduce(
                (total, item) =>
                  total +
                  calculateMoodScore(
                    item.mood
                  ),
                0
              ) /
                totalMoodEntries
            )
          : calculateMoodScore(
              dashboard.currentMood
            );

      const averageStress =
        totalMoodEntries > 0
          ? Math.max(
              0,
              100 -
                averageMoodScore
            )
          : 0;

      const averageEnergy =
        totalMoodEntries > 0
          ? Math.min(
              100,
              averageMoodScore + 5
            )
          : 0;

      const emotionalBalance =
        Math.min(
          100,
          Math.round(
            (averageMoodScore +
              wellnessScore) /
              2
          )
        );

      const positiveThinking =
        Math.min(
          100,
          Math.round(
            averageMoodScore
          )
        );

      const journalStreak =
        calculateJournalStreak(
          dashboard
        );

      const aiSummary =
        createAISummary(
          dashboard,
          wellnessScore,
          moodDistribution
        );

      const recommendations =
        createRecommendations(
          dashboard,
          wellnessScore
        );

      const generatedReport = {
        summary: {
          wellnessScore,
          totalMoodEntries,
          totalJournalEntries:
            dashboard.journalEntries ||
            0,
          averageMoodScore,
          averageStress,
          averageEnergy,
          journalStreak,
          emotionalBalance,
          positiveThinking
        },

        moodDistribution,

        recentMoods,

        aiSummary,

        recommendations,

        latestJournal: null,

        dashboard
      };

      setReport(
        generatedReport
      );
    } catch (error) {
      console.error(
        "Report loading error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load your wellness report."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(
      date
    ).toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric"
      }
    );
  };

  // =====================================================
  // FORMAT DATE TIME
  // =====================================================

  const formatDateTime = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(
      date
    ).toLocaleString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    );
  };

  // =====================================================
  // DOWNLOAD JSON
  // =====================================================

  const downloadJSON = () => {
    if (!report) {
      return;
    }

    const data =
      JSON.stringify(
        report,
        null,
        2
      );

    const blob =
      new Blob(
        [data],
        {
          type:
            "application/json"
        }
      );

    const url =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download =
      `MindCare-Wellness-Report-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

    document.body.appendChild(
      link
    );

    link.click();

    document.body.removeChild(
      link
    );

    window.URL.revokeObjectURL(
      url
    );
  };

  // =====================================================
  // CSV HELPER
  // =====================================================

  const escapeCSV = (value) => {
    if (
      value === null ||
      value === undefined
    ) {
      return "";
    }

    const stringValue =
      String(value);

    return `"${stringValue.replace(
      /"/g,
      '""'
    )}"`;
  };

  // =====================================================
  // DOWNLOAD CSV
  // =====================================================

  const downloadCSV = () => {
    if (!report) {
      return;
    }

    const rows = [];

    rows.push([
      "MindCare AI Wellness Report"
    ]);

    rows.push([]);

    rows.push([
      "User",
      user?.name ||
        "Guest User"
    ]);

    rows.push([
      "Email",
      user?.email || ""
    ]);

    rows.push([
      "Generated On",
      new Date().toLocaleString()
    ]);

    rows.push([]);

    rows.push([
      "Wellness Score",
      report.summary
        ?.wellnessScore ?? 0
    ]);

    rows.push([
      "Total Mood Entries",
      report.summary
        ?.totalMoodEntries ?? 0
    ]);

    rows.push([
      "Total Journal Entries",
      report.summary
        ?.totalJournalEntries ?? 0
    ]);

    rows.push([
      "Average Mood Score",
      report.summary
        ?.averageMoodScore ?? 0
    ]);

    rows.push([
      "Average Stress",
      report.summary
        ?.averageStress ?? 0
    ]);

    rows.push([
      "Average Energy",
      report.summary
        ?.averageEnergy ?? 0
    ]);

    rows.push([
      "Journal Streak",
      report.summary
        ?.journalStreak ?? 0
    ]);

    rows.push([]);

    rows.push([
      "Mood",
      "Count",
      "Percentage"
    ]);

    if (
      report.moodDistribution
    ) {
      report.moodDistribution.forEach(
        (item) => {
          rows.push([
            item.mood,
            item.count,
            item.percentage
          ]);
        }
      );
    }

    rows.push([]);

    rows.push([
      "Recent Mood History"
    ]);

    rows.push([
      "Date",
      "Mood",
      "Mood Score",
      "Stress",
      "Energy"
    ]);

    if (
      report.recentMoods
    ) {
      report.recentMoods.forEach(
        (item) => {
          rows.push([
            formatDateTime(
              item.createdAt
            ),
            item.mood,
            item.moodScore,
            item.stressLevel,
            item.energyLevel
          ]);
        }
      );
    }

    const csvContent =
      rows
        .map((row) =>
          row
            .map(
              (value) =>
                escapeCSV(value)
            )
            .join(",")
        )
        .join("\n");

    const blob =
      new Blob(
        [csvContent],
        {
          type:
            "text/csv;charset=utf-8;"
        }
      );

    const url =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download =
      `MindCare-Wellness-Report-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    document.body.appendChild(
      link
    );

    link.click();

    document.body.removeChild(
      link
    );

    window.URL.revokeObjectURL(
      url
    );
  };

  // =====================================================
  // DOWNLOAD PDF
  // =====================================================

  const downloadPDF = async () => {
    if (
      !reportRef.current ||
      !report
    ) {
      return;
    }

    try {
      setDownloading(true);

      const html2canvas =
        (
          await import(
            "html2canvas"
          )
        ).default;

      const jsPDFModule =
        await import(
          "jspdf"
        );

      const jsPDF =
        jsPDFModule.jsPDF;

      const element =
        reportRef.current;

      const canvas =
        await html2canvas(
          element,
          {
            scale: 2,
            useCORS: true,
            backgroundColor:
              "#f4f8ff"
          }
        );

      const imageData =
        canvas.toDataURL(
          "image/png"
        );

      const pdf =
        new jsPDF(
          "p",
          "mm",
          "a4"
        );

      const pdfWidth = 210;

      const pageHeight = 297;

      const margin = 8;

      const imageWidth =
        pdfWidth -
        margin * 2;

      const imageHeight =
        (canvas.height *
          imageWidth) /
        canvas.width;

      let heightLeft =
        imageHeight;

      let position =
        margin;

      pdf.addImage(
        imageData,
        "PNG",
        margin,
        position,
        imageWidth,
        imageHeight
      );

      heightLeft -=
        pageHeight -
        margin * 2;

      while (
        heightLeft > 0
      ) {
        position =
          heightLeft -
          imageHeight +
          margin;

        pdf.addPage();

        pdf.addImage(
          imageData,
          "PNG",
          margin,
          position,
          imageWidth,
          imageHeight
        );

        heightLeft -=
          pageHeight -
          margin * 2;
      }

      pdf.save(
        `MindCare-Wellness-Report-${new Date()
          .toISOString()
          .slice(0, 10)}.pdf`
      );
    } catch (error) {
      console.error(
        "PDF generation error:",
        error
      );

      alert(
        "Unable to generate PDF. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  // =====================================================
  // WELLNESS STATUS
  // =====================================================

  const getWellnessStatus = (
    score
  ) => {
    if (score >= 80) {
      return "Excellent";
    }

    if (score >= 60) {
      return "Good";
    }

    if (score >= 40) {
      return "Needs Improvement";
    }

    return "Needs Attention";
  };

  // =====================================================
  // WELLNESS ICON
  // =====================================================

  const getWellnessIcon = (
    score
  ) => {
    if (score >= 80) {
      return "🌟";
    }

    if (score >= 60) {
      return "😊";
    }

    if (score >= 40) {
      return "🌿";
    }

    return "💙";
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="reports-loading-page">
        <div className="reports-loading-card">
          <div className="reports-spinner"></div>

          <h2>
            🤖 Preparing Your Wellness Report
          </h2>

          <p>
            MindCare AI is analyzing your mood,
            journal and wellness data...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="reports-error-page">
        <div className="reports-error-card">
          <div className="reports-error-icon">
            ⚠️
          </div>

          <h2>
            Unable to Load Report
          </h2>

          <p>
            {error}
          </p>

          <button
            className="reports-retry-button"
            onClick={loadReport}
          >
            🔄 Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!report) {
    return null;
  }

  const summary =
    report.summary || {};

  const wellnessScore =
    summary.wellnessScore || 0;

  return (
    <div className="reports-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="reports-header">

        <div className="reports-brand">

          <div className="reports-logo">
            🧠
          </div>

          <div>
            <h1>
              MindCare AI
            </h1>

            <p>
              Personal Wellness Reports
            </p>
          </div>

        </div>

        <div className="reports-user">

          <div className="reports-avatar">
            {user?.name
              ? user.name
                  .charAt(0)
                  .toUpperCase()
              : "G"}
          </div>

          <div>
            <strong>
              {user?.name ||
                "Guest User"}
            </strong>

            <span>
              {user?.email ||
                "guest@example.com"}
            </span>
          </div>

        </div>

      </header>

      {/* =====================================================
          MAIN REPORT
      ===================================================== */}

      <main
        className="reports-container"
        ref={reportRef}
      >

        {/* =====================================================
            REPORT HERO
        ===================================================== */}

        <section className="reports-hero">

          <div className="reports-hero-content">

            <span className="reports-badge">
              ✨ AI WELLNESS ANALYSIS
            </span>

            <h2>
              Your Mental Wellness Report
            </h2>

            <p>
              A personalized overview of your
              emotional patterns, wellness progress
              and recent activities.
            </p>

            <span className="reports-generated">
              Generated on{" "}
              {new Date().toLocaleString()}
            </span>

          </div>

          <div className="reports-hero-icon">
            📊
          </div>

        </section>

        {/* =====================================================
            DOWNLOAD ACTIONS
        ===================================================== */}

        <section className="reports-actions">

          <div>

            <h2>
              📥 Export Your Report
            </h2>

            <p>
              Save your wellness analysis for
              personal tracking.
            </p>

          </div>

          <div className="download-buttons">

            <button
              className="download-pdf"
              onClick={downloadPDF}
              disabled={downloading}
            >
              {downloading
                ? "⏳ Generating..."
                : "📄 Download PDF"}
            </button>

            <button
              className="download-csv"
              onClick={downloadCSV}
            >
              📊 Download CSV
            </button>

            <button
              className="download-json"
              onClick={downloadJSON}
            >
              💾 Download JSON
            </button>

            <button
              className="refresh-report"
              onClick={loadReport}
            >
              🔄 Refresh
            </button>

          </div>

        </section>

        {/* =====================================================
            WELLNESS SCORE
        ===================================================== */}

        <section className="report-score-section">

          <div className="score-card-main">

            <div className="score-circle-large">

              <div>
                <strong>
                  {wellnessScore}%
                </strong>

                <span>
                  Wellness
                </span>
              </div>

            </div>

            <div className="score-content">

              <span className="score-label">
                OVERALL WELLNESS SCORE
              </span>

              <h2>
                {getWellnessIcon(
                  wellnessScore
                )}{" "}
                {getWellnessStatus(
                  wellnessScore
                )}
              </h2>

              <p>
                {report.aiSummary ||
                  "Continue tracking your emotional wellness to receive more personalized insights."}
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            STATISTICS
        ===================================================== */}

        <section className="report-stat-grid">

          <div className="report-stat-card">

            <div className="report-stat-icon">
              😊
            </div>

            <span>
              Average Mood
            </span>

            <strong>
              {summary.averageMoodScore ||
                0}%
            </strong>

            <small>
              Emotional positivity
            </small>

          </div>

          <div className="report-stat-card">

            <div className="report-stat-icon">
              🧠
            </div>

            <span>
              Average Stress
            </span>

            <strong>
              {summary.averageStress ||
                0}%
            </strong>

            <small>
              Lower is better
            </small>

          </div>

          <div className="report-stat-card">

            <div className="report-stat-icon">
              ⚡
            </div>

            <span>
              Average Energy
            </span>

            <strong>
              {summary.averageEnergy ||
                0}%
            </strong>

            <small>
              Daily energy level
            </small>

          </div>

          <div className="report-stat-card">

            <div className="report-stat-icon">
              🔥
            </div>

            <span>
              Journal Streak
            </span>

            <strong>
              {summary.journalStreak ||
                0}
            </strong>

            <small>
              Consecutive days
            </small>

          </div>

        </section>

        {/* =====================================================
            TWO COLUMN SECTION
        ===================================================== */}

        <section className="reports-two-column">

          {/* MOOD DISTRIBUTION */}

          <div className="report-panel">

            <div className="panel-heading">

              <div>
                <h2>
                  😊 Mood Distribution
                </h2>

                <p>
                  Your recorded emotional states
                </p>
              </div>

              <span>
                {summary.totalMoodEntries ||
                  0}{" "}
                entries
              </span>

            </div>

            <div className="mood-distribution">

              {report.moodDistribution?.length >
              0 ? (
                report.moodDistribution.map(
                  (item) => (
                    <div
                      className="mood-distribution-row"
                      key={item.mood}
                    >

                      <div className="mood-row-label">

                        <span>
                          {item.emoji ||
                            "🙂"}
                        </span>

                        <strong>
                          {item.mood}
                        </strong>

                      </div>

                      <div className="mood-row-bar">

                        <div
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(
                                0,
                                Number(
                                  item.percentage
                                ) || 0
                              )
                            )}%`
                          }}
                        ></div>

                      </div>

                      <span className="mood-percentage">
                        {item.percentage}%
                      </span>

                    </div>
                  )
                )
              ) : (
                <div className="empty-report">
                  No mood data available yet.
                </div>
              )}

            </div>

          </div>

          {/* WELLNESS BREAKDOWN */}

          <div className="report-panel">

            <div className="panel-heading">

              <div>
                <h2>
                  📈 Wellness Breakdown
                </h2>

                <p>
                  Your average wellness indicators
                </p>
              </div>

            </div>

            <div className="wellness-bars">

              <div className="wellness-bar-item">

                <div>
                  <span>
                    😊 Mood
                  </span>

                  <strong>
                    {summary.averageMoodScore ||
                      0}%
                  </strong>
                </div>

                <div className="wellness-track">

                  <div
                    style={{
                      width: `${
                        summary.averageMoodScore ||
                        0
                      }%`
                    }}
                  ></div>

                </div>

              </div>

              <div className="wellness-bar-item">

                <div>
                  <span>
                    ⚡ Energy
                  </span>

                  <strong>
                    {summary.averageEnergy ||
                      0}%
                  </strong>
                </div>

                <div className="wellness-track">

                  <div
                    style={{
                      width: `${
                        summary.averageEnergy ||
                        0
                      }%`
                    }}
                  ></div>

                </div>

              </div>

              <div className="wellness-bar-item">

                <div>
                  <span>
                    🧘 Emotional Balance
                  </span>

                  <strong>
                    {summary.emotionalBalance ||
                      0}%
                  </strong>
                </div>

                <div className="wellness-track">

                  <div
                    style={{
                      width: `${
                        summary.emotionalBalance ||
                        0
                      }%`
                    }}
                  ></div>

                </div>

              </div>

              <div className="wellness-bar-item">

                <div>
                  <span>
                    💖 Positive Thinking
                  </span>

                  <strong>
                    {summary.positiveThinking ||
                      0}%
                  </strong>
                </div>

                <div className="wellness-track">

                  <div
                    style={{
                      width: `${
                        summary.positiveThinking ||
                        0
                      }%`
                    }}
                  ></div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            AI INSIGHT
        ===================================================== */}

        <section className="ai-report-insight">

          <div className="ai-insight-icon">
            🤖
          </div>

          <div>

            <span>
              MINDCARE AI INSIGHT
            </span>

            <h2>
              Personalized Wellness Analysis
            </h2>

            <p>
              {report.aiSummary ||
                "Continue using Mood Tracker and Journal regularly so MindCare AI can build a more detailed understanding of your wellness patterns."}
            </p>

          </div>

        </section>

        {/* =====================================================
            RECOMMENDATIONS
        ===================================================== */}

        <section className="recommendations-section">

          <div className="section-heading">

            <div>
              <h2>
                🌿 Personalized Recommendations
              </h2>

              <p>
                Suggestions based on your recent
                wellness patterns.
              </p>
            </div>

          </div>

          <div className="recommendation-grid">

            {(
              report.recommendations || [
                "Continue daily mood tracking.",
                "Maintain a consistent journaling routine.",
                "Practice deep breathing when stress increases."
              ]
            ).map(
              (
                recommendation,
                index
              ) => (
                <div
                  className="recommendation-card"
                  key={index}
                >

                  <div className="recommendation-number">
                    {index + 1}
                  </div>

                  <p>
                    {recommendation}
                  </p>

                </div>
              )
            )}

          </div>

        </section>

        {/* =====================================================
            RECENT MOODS
        ===================================================== */}

        <section className="recent-moods-section">

          <div className="section-heading">

            <div>
              <h2>
                📅 Recent Mood Activity
              </h2>

              <p>
                Your latest emotional check-ins.
              </p>
            </div>

          </div>

          {report.recentMoods?.length >
          0 ? (

            <div className="recent-moods-table-wrapper">

              <table className="recent-moods-table">

                <thead>

                  <tr>
                    <th>
                      Date
                    </th>

                    <th>
                      Mood
                    </th>

                    <th>
                      Mood Score
                    </th>

                    <th>
                      Stress
                    </th>

                    <th>
                      Energy
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {report.recentMoods.map(
                    (
                      item,
                      index
                    ) => (
                      <tr
                        key={
                          item._id ||
                          index
                        }
                      >

                        <td>
                          {formatDateTime(
                            item.createdAt
                          )}
                        </td>

                        <td>
                          <span className="table-mood">
                            {item.emoji ||
                              "🙂"}{" "}
                            {item.mood}
                          </span>
                        </td>

                        <td>
                          <strong>
                            {item.moodScore ||
                              0}%
                          </strong>
                        </td>

                        <td>
                          {item.stressLevel ||
                            0}%
                        </td>

                        <td>
                          {item.energyLevel ||
                            0}%
                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="no-data-card">
              📭 No recent mood records found.
            </div>

          )}

        </section>

        {/* =====================================================
            JOURNAL SUMMARY
        ===================================================== */}

        <section className="journal-report-section">

          <div className="journal-report-icon">
            📖
          </div>

          <div className="journal-report-content">

            <span>
              JOURNAL ANALYSIS
            </span>

            <h2>
              Your Writing Journey
            </h2>

            <p>
              You have recorded{" "}
              <strong>
                {summary.totalJournalEntries ||
                  0}
              </strong>{" "}
              journal entries with a current
              writing streak of{" "}
              <strong>
                {summary.journalStreak ||
                  0}
              </strong>{" "}
              days.
            </p>

            {report.latestJournal && (
              <div className="latest-journal">

                <strong>
                  Latest Journal
                </strong>

                <h3>
                  {report.latestJournal.title ||
                    "Untitled Journal"}
                </h3>

                <p>
                  {report.latestJournal.content ||
                    "No content available."}
                </p>

                <small>
                  {formatDate(
                    report.latestJournal.createdAt
                  )}
                </small>

              </div>
            )}

          </div>

        </section>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <footer className="reports-footer">

          <div>
            <strong>
              🧠 MindCare AI
            </strong>

            <p>
              AI-powered personal wellness companion
            </p>
          </div>

          <span>
            This report is generated from your
            recorded wellness activity.
          </span>

        </footer>

      </main>

    </div>
  );
}

export default Reports;

import "./Goals.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Goals() {
  const navigate = useNavigate();

  // =====================================================
  // USER
  // =====================================================

  const [user, setUser] = useState(null);

  // =====================================================
  // GOALS
  // =====================================================

  const [goals, setGoals] = useState([]);

  // =====================================================
  // FORM
  // =====================================================

  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Mental Wellness",
    description: "",
    target: 7,
    unit: "days",
  });

  // =====================================================
  // LOAD USER + GOALS
  // =====================================================

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        const userKey =
          parsedUser?.email ||
          parsedUser?._id ||
          parsedUser?.id ||
          "guest";

        const storedGoals = localStorage.getItem(
          `mindcare_goals_${userKey}`
        );

        if (storedGoals) {
          try {
            setGoals(JSON.parse(storedGoals));
          } catch (error) {
            console.error("Invalid goals data");
          }
        }
      } catch (error) {
        console.error("Invalid user data");
      }
    } else {
      const storedGoals = localStorage.getItem(
        "mindcare_goals_guest"
      );

      if (storedGoals) {
        try {
          setGoals(JSON.parse(storedGoals));
        } catch (error) {
          console.error("Invalid guest goals");
        }
      }
    }
  }, []);

  // =====================================================
  // SAVE GOALS
  // =====================================================

  useEffect(() => {
    const userKey =
      user?.email ||
      user?._id ||
      user?.id ||
      "guest";

    localStorage.setItem(
      `mindcare_goals_${userKey}`,
      JSON.stringify(goals)
    );
  }, [goals, user]);

  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // OPEN ADD FORM
  // =====================================================

  const openAddForm = () => {
    setEditingGoal(null);

    setFormData({
      title: "",
      category: "Mental Wellness",
      description: "",
      target: 7,
      unit: "days",
    });

    setShowForm(true);
  };

  // =====================================================
  // OPEN EDIT FORM
  // =====================================================

  const openEditForm = (goal) => {
    setEditingGoal(goal);

    setFormData({
      title: goal.title || "",
      category: goal.category || "Mental Wellness",
      description: goal.description || "",
      target: goal.target || 7,
      unit: goal.unit || "days",
    });

    setShowForm(true);
  };

  // =====================================================
  // CLOSE FORM
  // =====================================================

  const closeForm = () => {
    setShowForm(false);
    setEditingGoal(null);
  };

  // =====================================================
  // ADD / UPDATE GOAL
  // =====================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a goal title.");
      return;
    }

    const target = Math.max(
      1,
      Number(formData.target) || 1
    );

    if (editingGoal) {
      setGoals((previousGoals) =>
        previousGoals.map((goal) =>
          goal.id === editingGoal.id
            ? {
                ...goal,
                title: formData.title.trim(),
                category: formData.category,
                description:
                  formData.description.trim(),
                target,
                unit: formData.unit,
              }
            : goal
        )
      );
    } else {
      const newGoal = {
        id: Date.now(),
        title: formData.title.trim(),
        category: formData.category,
        description:
          formData.description.trim(),
        target,
        current: 0,
        unit: formData.unit,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setGoals((previousGoals) => [
        newGoal,
        ...previousGoals,
      ]);
    }

    closeForm();
  };

  // =====================================================
  // UPDATE PROGRESS
  // =====================================================

  const updateProgress = (id, amount) => {
    setGoals((previousGoals) =>
      previousGoals.map((goal) => {
        if (goal.id !== id) {
          return goal;
        }

        const target = Number(goal.target) || 1;

        const newCurrent = Math.max(
          0,
          Math.min(
            target,
            Number(goal.current || 0) + amount
          )
        );

        return {
          ...goal,
          current: newCurrent,
          completed: newCurrent >= target,
        };
      })
    );
  };

  // =====================================================
  // SET COMPLETE
  // =====================================================

  const completeGoal = (id) => {
    setGoals((previousGoals) =>
      previousGoals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              current: goal.target,
              completed: true,
            }
          : goal
      )
    );
  };

  // =====================================================
  // DELETE GOAL
  // =====================================================

  const deleteGoal = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this goal?"
    );

    if (!confirmed) {
      return;
    }

    setGoals((previousGoals) =>
      previousGoals.filter((goal) => goal.id !== id)
    );
  };

  // =====================================================
  // ADD QUICK GOAL
  // =====================================================

  const addQuickGoal = (
    title,
    category,
    description,
    target,
    unit
  ) => {
    const newGoal = {
      id: Date.now(),
      title,
      category,
      description,
      target,
      current: 0,
      unit,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setGoals((previousGoals) => [
      newGoal,
      ...previousGoals,
    ]);
  };

  // =====================================================
  // CALCULATE PROGRESS
  // =====================================================

  const getProgress = (goal) => {
    const target = Number(goal.target) || 1;
    const current = Number(goal.current) || 0;

    return Math.min(
      100,
      Math.round((current / target) * 100)
    );
  };

  // =====================================================
  // CATEGORY ICON
  // =====================================================

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Mental Wellness":
        return "🧠";

      case "Mood":
        return "😊";

      case "Stress":
        return "🧘";

      case "Sleep":
        return "😴";

      case "Journaling":
        return "📖";

      case "Meditation":
        return "🌿";

      case "Self Care":
        return "💖";

      default:
        return "🎯";
    }
  };

  // =====================================================
  // CATEGORY CLASS
  // =====================================================

  const getCategoryClass = (category) => {
    switch (category) {
      case "Mental Wellness":
        return "goal-category-blue";

      case "Mood":
        return "goal-category-yellow";

      case "Stress":
        return "goal-category-purple";

      case "Sleep":
        return "goal-category-indigo";

      case "Journaling":
        return "goal-category-green";

      case "Meditation":
        return "goal-category-cyan";

      case "Self Care":
        return "goal-category-pink";

      default:
        return "goal-category-blue";
    }
  };

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalGoals = goals.length;

  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length;

  const activeGoals = goals.filter(
    (goal) => !goal.completed
  ).length;

  const averageProgress =
    totalGoals > 0
      ? Math.round(
          goals.reduce(
            (total, goal) =>
              total + getProgress(goal),
            0
          ) / totalGoals
        )
      : 0;

  // =====================================================
  // NAVIGATION
  // =====================================================

  const goDashboard = () => {
    navigate("/dashboard");
  };

  const goReports = () => {
    navigate("/reports");
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="goals-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="goals-header">

        <div className="goals-brand">

          <div className="goals-logo">
            🧠
          </div>

          <div>
            <h1>MindCare AI</h1>

            <p>
              Personal Wellness Goals
            </p>
          </div>

        </div>

        <nav className="goals-navigation">

          <button
            onClick={goDashboard}
            className="goals-nav-button"
          >
            🏠 Dashboard
          </button>

          <button
            onClick={goReports}
            className="goals-nav-button"
          >
            📊 Reports
          </button>

          <button
            onClick={openAddForm}
            className="goals-add-header-button"
          >
            + Add Goal
          </button>

        </nav>

        <div className="goals-user">

          <div className="goals-avatar">
            {user?.name
              ? user.name
                  .charAt(0)
                  .toUpperCase()
              : "G"}
          </div>

          <div className="goals-user-info">

            <strong>
              {user?.name || "Guest User"}
            </strong>

            <span>
              {user?.email ||
                "guest@example.com"}
            </span>

          </div>

        </div>

      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="goals-container">

        {/* =================================================
            HERO
        ================================================= */}

        <section className="goals-hero">

          <div className="goals-hero-content">

            <span className="goals-hero-badge">
              🎯 PERSONAL WELLNESS JOURNEY
            </span>

            <h2>
              Build Better Habits,
              <br />
              One Goal at a Time.
            </h2>

            <p>
              Set meaningful wellness goals,
              track your progress and let
              MindCare AI help you stay
              consistent.
            </p>

            <button
              className="goals-primary-button"
              onClick={openAddForm}
            >
              ✨ Create New Goal
            </button>

          </div>

          <div className="goals-hero-visual">

            <div className="goals-target-circle">
              🎯
            </div>

            <div className="floating-goal-card goal-card-one">
              😊 Mood
              <strong>Improving</strong>
            </div>

            <div className="floating-goal-card goal-card-two">
              📖 Journal
              <strong>7 Day Streak</strong>
            </div>

          </div>

        </section>

        {/* =================================================
            STATISTICS
        ================================================= */}

        <section className="goals-stat-grid">

          <div className="goal-stat-card">

            <div className="goal-stat-icon">
              🎯
            </div>

            <div>
              <span>Total Goals</span>

              <strong>{totalGoals}</strong>

              <small>
                Goals created
              </small>
            </div>

          </div>

          <div className="goal-stat-card">

            <div className="goal-stat-icon">
              ⚡
            </div>

            <div>
              <span>Active Goals</span>

              <strong>{activeGoals}</strong>

              <small>
                Currently working on
              </small>
            </div>

          </div>

          <div className="goal-stat-card">

            <div className="goal-stat-icon">
              🏆
            </div>

            <div>
              <span>Completed</span>

              <strong>{completedGoals}</strong>

              <small>
                Goals achieved
              </small>

            </div>

          </div>

          <div className="goal-stat-card">

            <div className="goal-stat-icon">
              📈
            </div>

            <div>
              <span>Average Progress</span>

              <strong>
                {averageProgress}%
              </strong>

              <small>
                Overall progress
              </small>
            </div>

          </div>

        </section>

        {/* =================================================
            QUICK GOALS
        ================================================= */}

        <section className="quick-goals-section">

          <div className="goals-section-heading">

            <div>
              <h2>
                ⚡ Quick Wellness Goals
              </h2>

              <p>
                Start with a goal recommended
                for everyday wellness.
              </p>
            </div>

          </div>

          <div className="quick-goals-grid">

            <button
              className="quick-goal-card"
              onClick={() =>
                addQuickGoal(
                  "Track my mood daily",
                  "Mood",
                  "Record your emotional state every day.",
                  7,
                  "days"
                )
              }
            >
              <span>😊</span>

              <strong>
                Daily Mood Tracking
              </strong>

              <small>
                Track your mood for 7 days
              </small>

              <b>+ Add</b>
            </button>

            <button
              className="quick-goal-card"
              onClick={() =>
                addQuickGoal(
                  "Journal every day",
                  "Journaling",
                  "Write a short journal entry every day.",
                  7,
                  "days"
                )
              }
            >
              <span>📖</span>

              <strong>
                Daily Journaling
              </strong>

              <small>
                Build a 7-day journal streak
              </small>

              <b>+ Add</b>
            </button>

            <button
              className="quick-goal-card"
              onClick={() =>
                addQuickGoal(
                  "Practice meditation",
                  "Meditation",
                  "Spend time practicing mindful meditation.",
                  10,
                  "sessions"
                )
              }
            >
              <span>🌿</span>

              <strong>
                Meditation
              </strong>

              <small>
                Complete 10 meditation sessions
              </small>

              <b>+ Add</b>
            </button>

            <button
              className="quick-goal-card"
              onClick={() =>
                addQuickGoal(
                  "Improve sleep routine",
                  "Sleep",
                  "Maintain a consistent healthy sleep routine.",
                  7,
                  "days"
                )
              }
            >
              <span>😴</span>

              <strong>
                Better Sleep
              </strong>

              <small>
                Follow your sleep routine for 7 days
              </small>

              <b>+ Add</b>
            </button>

          </div>

        </section>

        {/* =================================================
            GOALS HEADER
        ================================================= */}

        <section className="my-goals-section">

          <div className="goals-section-heading">

            <div>
              <h2>
                🎯 My Wellness Goals
              </h2>

              <p>
                Track your personal wellness
                journey and daily progress.
              </p>
            </div>

            <button
              className="goals-small-add-button"
              onClick={openAddForm}
            >
              + New Goal
            </button>

          </div>

          {/* =================================================
              GOALS
          ================================================= */}

          {goals.length > 0 ? (

            <div className="goals-grid">

              {goals.map((goal) => {

                const progress =
                  getProgress(goal);

                return (
                  <article
                    className={`goal-card ${
                      goal.completed
                        ? "goal-card-completed"
                        : ""
                    }`}
                    key={goal.id}
                  >

                    {/* CARD TOP */}

                    <div className="goal-card-top">

                      <div
                        className={`goal-category-icon ${getCategoryClass(
                          goal.category
                        )}`}
                      >
                        {getCategoryIcon(
                          goal.category
                        )}
                      </div>

                      <div className="goal-card-actions">

                        <button
                          className="goal-action-button"
                          onClick={() =>
                            openEditForm(goal)
                          }
                          title="Edit goal"
                        >
                          ✏️
                        </button>

                        <button
                          className="goal-action-button goal-delete-button"
                          onClick={() =>
                            deleteGoal(goal.id)
                          }
                          title="Delete goal"
                        >
                          🗑️
                        </button>

                      </div>

                    </div>

                    {/* CATEGORY */}

                    <span className="goal-category-label">
                      {goal.category}
                    </span>

                    {/* TITLE */}

                    <h3>
                      {goal.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="goal-description">
                      {goal.description ||
                        "Keep working toward your wellness goal."}
                    </p>

                    {/* PROGRESS */}

                    <div className="goal-progress-header">

                      <span>
                        Progress
                      </span>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                    <div className="goal-progress-track">

                      <div
                        className="goal-progress-fill"
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>

                    {/* VALUES */}

                    <div className="goal-values">

                      <span>
                        <strong>
                          {goal.current || 0}
                        </strong>{" "}
                        {goal.unit}
                      </span>

                      <span>
                        Target{" "}
                        <strong>
                          {goal.target}
                        </strong>
                      </span>

                    </div>

                    {/* STATUS */}

                    {goal.completed ? (

                      <div className="goal-completed-message">
                        🏆 Goal Completed!
                      </div>

                    ) : (

                      <div className="goal-progress-actions">

                        <button
                          onClick={() =>
                            updateProgress(
                              goal.id,
                              -1
                            )
                          }
                          disabled={
                            Number(
                              goal.current || 0
                            ) <= 0
                          }
                        >
                          −
                        </button>

                        <span>
                          Update Progress
                        </span>

                        <button
                          onClick={() =>
                            updateProgress(
                              goal.id,
                              1
                            )
                          }
                        >
                          +
                        </button>

                      </div>

                    )}

                    {!goal.completed &&
                      progress >= 80 && (
                        <button
                          className="complete-goal-button"
                          onClick={() =>
                            completeGoal(goal.id)
                          }
                        >
                          ✓ Mark as Completed
                        </button>
                      )}

                  </article>
                );
              })}

            </div>

          ) : (

            <div className="goals-empty-state">

              <div className="goals-empty-icon">
                🎯
              </div>

              <h3>
                No Goals Yet
              </h3>

              <p>
                Create your first wellness goal
                and start building healthier
                habits today.
              </p>

              <button
                onClick={openAddForm}
                className="goals-primary-button"
              >
                + Create Your First Goal
              </button>

            </div>

          )}

        </section>

        {/* =================================================
            AI MOTIVATION
        ================================================= */}

        <section className="goals-ai-section">

          <div className="goals-ai-icon">
            🤖
          </div>

          <div>

            <span>
              MINDCARE AI MOTIVATION
            </span>

            <h2>
              Small Steps Create Big Changes
            </h2>

            <p>
              Consistency matters more than
              perfection. Keep working toward
              your goals and celebrate every
              small improvement along the way.
            </p>

          </div>

        </section>

        {/* =================================================
            FOOTER
        ================================================= */}

        <footer className="goals-footer">

          <div>
            <strong>
              🧠 MindCare AI
            </strong>

            <p>
              AI-powered personal wellness companion
            </p>
          </div>

          <span>
            Your goals are stored locally for
            your personal wellness tracking.
          </span>

        </footer>

      </main>

      {/* =================================================
          ADD / EDIT MODAL
      ================================================= */}

      {showForm && (

        <div
          className="goal-modal-overlay"
          onClick={closeForm}
        >

          <div
            className="goal-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="goal-modal-header">

              <div>

                <span>
                  🎯 GOAL MANAGEMENT
                </span>

                <h2>
                  {editingGoal
                    ? "Edit Wellness Goal"
                    : "Create New Goal"}
                </h2>

              </div>

              <button
                className="goal-modal-close"
                onClick={closeForm}
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="goal-form"
            >

              <div className="goal-form-group">

                <label>
                  Goal Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Example: Track my mood daily"
                  required
                />

              </div>

              <div className="goal-form-group">

                <label>
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option>
                    Mental Wellness
                  </option>

                  <option>
                    Mood
                  </option>

                  <option>
                    Stress
                  </option>

                  <option>
                    Sleep
                  </option>

                  <option>
                    Journaling
                  </option>

                  <option>
                    Meditation
                  </option>

                  <option>
                    Self Care
                  </option>
                </select>

              </div>

              <div className="goal-form-group">

                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  value={
                    formData.description
                  }
                  onChange={handleInputChange}
                  placeholder="Describe what you want to achieve..."
                  rows="3"
                />

              </div>

              <div className="goal-form-row">

                <div className="goal-form-group">

                  <label>
                    Target
                  </label>

                  <input
                    type="number"
                    name="target"
                    value={formData.target}
                    onChange={handleInputChange}
                    min="1"
                    required
                  />

                </div>

                <div className="goal-form-group">

                  <label>
                    Unit
                  </label>

                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                  >
                    <option value="days">
                      Days
                    </option>

                    <option value="sessions">
                      Sessions
                    </option>

                    <option value="minutes">
                      Minutes
                    </option>

                    <option value="entries">
                      Entries
                    </option>

                    <option value="times">
                      Times
                    </option>

                  </select>

                </div>

              </div>

              <div className="goal-form-actions">

                <button
                  type="button"
                  className="goal-cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="goal-save-button"
                >
                  {editingGoal
                    ? "💾 Save Changes"
                    : "✨ Create Goal"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Goals;
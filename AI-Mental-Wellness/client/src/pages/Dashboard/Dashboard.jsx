const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";


// =====================================================
// BACKEND URL
// =====================================================

const API_URL = API_BASE_URL;


// =====================================================
// DASHBOARD COMPONENT
// =====================================================

function Dashboard() {


  // =====================================================
  // NAVIGATION
  // =====================================================

  const navigate = useNavigate();


  // =====================================================
  // USER STATE
  // =====================================================

  const [user, setUser] = useState(null);


  // =====================================================
  // LOADING STATE
  // =====================================================

  const [loading, setLoading] = useState(true);


  // =====================================================
  // ERROR STATE
  // =====================================================

  const [error, setError] = useState("");


  // =====================================================
  // DASHBOARD DATA
  // =====================================================

  const [dashboardData, setDashboardData] = useState({

    wellnessScore: 0,

    mood: "😊 No mood recorded",

    chatSessions: 0,

    journalEntries: 0,

    meditationHours: 0,

    motivation: "Keep Going 💪",

    weeklyProgress: {

      mood: 0,

      meditation: 0,

      journal: 0

    }

  });


  // =====================================================
  // LOAD USER AND DASHBOARD
  // =====================================================

  useEffect(() => {


    const loggedUser = localStorage.getItem("user");


    // -------------------------------------------------
    // CHECK LOGIN
    // -------------------------------------------------

    if (!loggedUser) {

      navigate("/login");

      return;

    }


    try {


      const parsedUser = JSON.parse(loggedUser);


      setUser(parsedUser);


      // -------------------------------------------------
      // LOAD DASHBOARD DATA
      // -------------------------------------------------

      loadDashboardData(parsedUser);


    }


    catch (error) {


      console.log(

        "User data error:",

        error

      );


      localStorage.removeItem("user");


      navigate("/login");


    }


  }, [navigate]);


  // =====================================================
  // LOAD DASHBOARD DATA FROM BACKEND
  // =====================================================

  const loadDashboardData = async (loggedUser) => {


    try {


      setLoading(true);


      setError("");


      // -------------------------------------------------
      // USER EMAIL
      // -------------------------------------------------

      const userEmail = encodeURIComponent(

        loggedUser.email

      );


      // -------------------------------------------------
      // API REQUEST
      // -------------------------------------------------

      const response = await axios.get(

        `${API_URL}/api/dashboard/${userEmail}`

      );


      // -------------------------------------------------
      // UPDATE DASHBOARD
      // -------------------------------------------------

      if (response.data.success) {


        setDashboardData(

          response.data.dashboard

        );


      }


    }


    catch (error) {


      console.error(

        "Dashboard Loading Error:",

        error

      );


      setError(

        "Unable to load dashboard data"

      );


    }


    finally {


      setLoading(false);


    }


  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {


    localStorage.removeItem("user");


    localStorage.removeItem("token");


    navigate("/");


  };


  // =====================================================
  // START AI CHAT
  // =====================================================

  const handleStartChat = () => {


    navigate("/chat");


  };


  // =====================================================
  // USER NAME
  // =====================================================

  const userName = user?.name || "Guest User";


  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {


    return (


      <div className="dashboard-loading">


        <div className="loading-spinner"></div>


        <h2>

          Loading your wellness dashboard...

        </h2>


        <p>

          Please wait while we load your mental wellness data.

        </p>


      </div>


    );


  }


  // =====================================================
  // DASHBOARD UI
  // =====================================================

  return (


    <div className="dashboard">


      {/* =================================================
          SIDEBAR
      ================================================= */}


      <aside className="sidebar">


        {/* LOGO */}


        <div className="logo-section">


          <div className="logo-circle">

            🧠

          </div>


          <div>


            <h2>

              Neuro AI

            </h2>


            <p>

              Mental Wellness

            </p>


          </div>


        </div>


        {/* =================================================
            MENU
        ================================================= */}


        <ul className="menu">


          <li>


            <NavLink to="/dashboard">


              🏠 Dashboard


            </NavLink>


          </li>


          <li>


            <NavLink to="/chat">


              🤖 AI Therapist


            </NavLink>


          </li>


          <li>


            <NavLink to="/mood">


              😊 Mood Tracker


            </NavLink>


          </li>


          <li>


            <NavLink to="/journal">


              📖 Journal


            </NavLink>


          </li>


          <li>


            <NavLink to="/meditation">


              🧘 Meditation


            </NavLink>


          </li>

          <li>


            <NavLink to="/reports">


              📊 Reports


            </NavLink>


          </li>


          <li>


            <NavLink to="/goals">


              🎯 Goals


            </NavLink>


          </li>


        </ul>


        {/* =================================================
            LOGOUT
        ================================================= */}


        <button


          className="logout-btn"


          onClick={handleLogout}


        >


          🚪 Logout


        </button>


      </aside>


      {/* =================================================
          MAIN CONTENT
      ================================================= */}


      <main className="main-content">


        {/* =================================================
            HEADER
        ================================================= */}


        <div className="top-header">


          <div>


            <h1>

              Good to see you | {userName}


            </h1>

            <p>


              Let’s make today a little lighter, calmer, and brighter.


            </p>


          </div>


          {/* PROFILE */}


          <div className="profile">


            <div className="notification">


              🔔


            </div>


            <div className="profile-card">


              <div className="profile-avatar">


                {user?.name


                  ? user.name.charAt(0).toUpperCase()


                  : "G"


                }


              </div>


              <div className="profile-info">


                <span className="welcome-text">


                  Welcome


                </span>


                <h3>


                  {user?.name || "Guest User"}


                </h3>


                <p>


                  {user?.email || "guest@example.com"}


                </p>


              </div>


            </div>


          </div>


        </div>


        {/* =================================================
            ERROR MESSAGE
        ================================================= */}


        {error && (


          <div className="dashboard-error">


            ⚠️ {error}


          </div>


        )}


        {/* =================================================
            WELLNESS BANNER
        ================================================= */}


        <section className="hero-banner">


          <div>


            <h2>


              🧠 Your Wellness Score


            </h2>


            <h1>


              {dashboardData.wellnessScore}%


            </h1>


            <p>


              {dashboardData.wellnessScore >= 80


                ? "Excellent! Keep maintaining your healthy routine."


                : dashboardData.wellnessScore >= 50


                  ? "Good progress! Keep taking care of yourself."


                  : "Every small step matters. Keep moving forward."


              }


            </p>


          </div>


          <button


            onClick={handleStartChat}


          >


            Start AI Session →


          </button>


        </section>


        {/* =================================================
            STATISTICS
        ================================================= */}


        <section className="stats-grid">


          {/* MOOD */}


          <Link


            to="/mood"


            className="stat-card"


          >


            <h2>

              😊

            </h2>


            <h3>

              Mood

            </h3>


            <p>


              {dashboardData.mood}


            </p>


          </Link>


          {/* AI CHAT */}


          <Link


            to="/chat"


            className="stat-card"


          >


            <h2>

              🤖

            </h2>


            <h3>

              AI Chats

            </h3>


            <p>


              {dashboardData.chatSessions} Sessions


            </p>


          </Link>


          {/* JOURNAL */}


          <Link


            to="/journal"


            className="stat-card"


          >


            <h2>

              📖

            </h2>


            <h3>

              Journal

            </h3>


            <p>


              {dashboardData.journalEntries} Entries


            </p>


          </Link>


          {/* MEDITATION */}


          <Link


            to="/meditation"


            className="stat-card"


          >


            <h2>

              🧘

            </h2>


            <h3>

              Meditation

            </h3>


            <p>


              {dashboardData.meditationHours} Hours


            </p>


          </Link>


          {/* MOTIVATION */}


          <Link


            to="/motivation"


            className="stat-card"


          >


            <h2>

              🔥

            </h2>


            <h3>

              Motivation

            </h3>


            <p>


              {dashboardData.motivation}


            </p>


          </Link>


        </section>


        {/* =================================================
            DASHBOARD GRID
        ================================================= */}


        <section className="dashboard-grid">


          {/* =================================================
              TODAY'S MOOD
          ================================================= */}


          <div className="dashboard-card">


            <h2>


              😊 Today's Mood


            </h2>


            <div className="mood-row">


              <div>😁</div>


              <div>😊</div>


              <div>😐</div>


              <div>😔</div>


              <div>😢</div>


            </div>


            <p>


              Your current mood is:


              <strong>


                {" "}

                {dashboardData.mood}


              </strong>


            </p>


          </div>


          {/* =================================================
              AI ASSISTANT
          ================================================= */}


          <div className="dashboard-card">


            <h2>


              🤖 AI Assistant


            </h2>


            <p>


              Ready to talk whenever you need emotional support.


            </p>


            <button


              className="card-btn"


              onClick={handleStartChat}


            >


              Start Chat


            </button>


          </div>


          {/* =================================================
              TODAY'S GOALS
          ================================================= */}


          <div className="dashboard-card">


            <h2>


              🎯 Today's Goals


            </h2>


            <ul>


              <li>

                ✅ Drink 8 glasses of water

              </li>


              <li>

                ✅ Write Journal

              </li>


              <li>

                ⬜ 15 Minutes Meditation

              </li>


              <li>

                ⬜ Evening Walk

              </li>


            </ul>


          </div>


          {/* =================================================
              WEEKLY PROGRESS
          ================================================= */}


          <div className="dashboard-card">


            <h2>


              📈 Weekly Progress


            </h2>


            {/* MOOD */}


            <div className="progress-box">


              <div className="progress-bar">


                <div


                  className="progress-fill"


                  style={{


                    width: `${dashboardData.weeklyProgress.mood}%`


                  }}


                ></div>


              </div>


              <span>


                {dashboardData.weeklyProgress.mood}%


              </span>


            </div>


            {/* MEDITATION */}


            <div className="progress-box">


              <div className="progress-bar">


                <div


                  className="progress-fill blue"


                  style={{


                    width: `${dashboardData.weeklyProgress.meditation}%`


                  }}


                ></div>


              </div>


              <span>


                {dashboardData.weeklyProgress.meditation}%


              </span>


            </div>


            {/* JOURNAL */}


            <div className="progress-box">


              <div className="progress-bar">


                <div


                  className="progress-fill purple"


                  style={{


                    width: `${dashboardData.weeklyProgress.journal}%`


                  }}


                ></div>


              </div>


              <span>


                {dashboardData.weeklyProgress.journal}%


              </span>


            </div>


          </div>


        </section>


        {/* =================================================
            QUOTE
        ================================================= */}


        <section className="quote-card">


          <h2>


            ✨ Quote of the Day


          </h2>


          <p>


            "Healing takes time, and asking for help is a courageous step.


            Every small effort you make today builds a stronger tomorrow."


          </p>


        </section>


      </main>


    </div>


  );


}


// =====================================================
// EXPORT
// =====================================================


export default Dashboard;
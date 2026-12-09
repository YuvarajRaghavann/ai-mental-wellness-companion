import "./Motivation.css";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Motivation() {

    const navigate = useNavigate();
    const location = useLocation();

    const quotes = [

        "Calm your mind. Every storm eventually runs out of rain.",

        "Anger is temporary. Your future is permanent.",

        "The strongest person is the one who controls themselves.",

        "Every deep breath is a victory.",

        "Today is another chance to become better."

    ];

    const [quoteIndex, setQuoteIndex] = useState(0);
    const [sessionStarted, setSessionStarted] = useState(false);
    const [sessionCompleted, setSessionCompleted] = useState(false);

    const nextQuote = () => {

        if (quoteIndex === quotes.length - 1) {

            setQuoteIndex(0);

        }

        else {

            setQuoteIndex(quoteIndex + 1);

        }

    };

    const finishSession = () => {

        // User must complete/start the session first
        if (!sessionStarted) {
            alert("Please start the motivation session before finishing.");
            return;
        }

        setSessionCompleted(true);

        // Return to AI Chat
        // The state tells AIChat that the user came back
        navigate("/chat", {
            state: {
                fromWellnessSession: true,
                returnTo: "/chat",
                sessionType: "motivation",
                emotion: location.state?.emotion || "motivation",
                conversationId:
                    location.state?.conversationId || null
            }
        });

    };

    return (

        <div className="motivation-page">

            <div className="motivation-background"></div>

            <div className="motivation-glow-one"></div>

            <div className="motivation-glow-two"></div>

            <div className="motivation-main">

                <header className="motivation-header">

                    <div className="motivation-logo">

                        <div className="motivation-logo-icon">

                            🧠

                        </div>

                        <div>

                            <h2>

                                Neuro AI

                            </h2>

                            <p>

                                Mental Wellness Companion

                            </p>

                        </div>

                    </div>

                    <div className="motivation-header-right">

                        <button className="motivation-home-btn">

                            🏠 Dashboard

                        </button>

                        <button className="motivation-chat-btn">

                            💬 AI Chat

                        </button>

                        <div className="motivation-profile">

                            👤

                        </div>

                    </div>

                </header>

                <section className="motivation-hero">

                    <div className="motivation-left">

                        <div className="motivation-badge">

                            ✨ Emotional Recovery Session

                        </div>

                        <h1>

                            Calm

                            <br />

                            The Storm

                        </h1>

                        <p>

                            Take a deep breath.

                            Your emotions do not define your future.

                            Let today's session guide you toward confidence,

                            peace and positive thinking.

                        </p>

                        <div className="motivation-buttons">

                            <button
                                className="motivation-start-btn"
                                onClick={() => {
                                    setSessionStarted(true);
                                    setSessionCompleted(false);
                                }}
                            >
                                {sessionStarted
                                    ? "🎧 Session Started"
                                    : "▶ Start Listening"}
                            </button>

                            <button

                                className="motivation-next-btn"

                                onClick={nextQuote}

                            >

                                Next Quote →

                            </button>

                        </div>

                    </div>

                    <div className="motivation-right">

                        <div className="motivation-quote-card">

                            <div className="motivation-quote-icon">

                                ❝

                            </div>

                            <h3>

                                {quotes[quoteIndex]}

                            </h3>

                            <div className="motivation-wave">

                                <div></div>

                                <div></div>

                                <div></div>

                                <div></div>

                                <div></div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* =====================================================
    DAILY RECOVERY
===================================================== */}

                <section className="motivation-recovery">

                    <div className="motivation-recovery-card">

                        <div className="motivation-recovery-header">

                            <h2>

                                🌿 Recovery Progress

                            </h2>

                            <span>

                                Day 12

                            </span>

                        </div>

                        <div className="motivation-progress-bar">

                            <div className="motivation-progress-fill"></div>

                        </div>

                        <div className="motivation-progress-info">

                            <div>

                                <h3>

                                    82%

                                </h3>

                                <p>

                                    Emotional Balance

                                </p>

                            </div>

                            <div>

                                <h3>

                                    15 min

                                </h3>

                                <p>

                                    Meditation

                                </p>

                            </div>

                            <div>

                                <h3>

                                    7 Days

                                </h3>

                                <p>

                                    Streak

                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* =====================================================
    MEDITATION PLAYER
===================================================== */}

                <section className="motivation-player">

                    <div className="motivation-player-card">

                        <div className="motivation-player-left">

                            <div className="motivation-player-image">

                                🌅

                            </div>

                            <div>

                                <h2>

                                    Calm Meditation

                                </h2>

                                <p>

                                    Relax your mind with peaceful sounds.

                                </p>

                            </div>

                        </div>

                        <div className="motivation-player-controls">

                            <button>

                                ⏮

                            </button>

                            <button className="motivation-play">

                                ▶

                            </button>

                            <button>

                                ⏭

                            </button>

                        </div>

                    </div>

                </section>

                {/* =====================================================
    JOURNEY
===================================================== */}

                <section className="motivation-journey">

                    <h2>

                        🌈 Your Healing Journey

                    </h2>

                    <div className="motivation-journey-grid">

                        <div className="motivation-journey-box completed">

                            <div className="motivation-circle">

                                ✔

                            </div>

                            <h3>

                                Emotion Detected

                            </h3>

                            <p>

                                Neuro AI identified your current emotional state.

                            </p>

                        </div>

                        <div className="motivation-journey-box completed">

                            <div className="motivation-circle">

                                ✔

                            </div>

                            <h3>

                                Breathing Exercise

                            </h3>

                            <p>

                                Completed successfully.

                            </p>

                        </div>

                        <div className="motivation-journey-box active">

                            <div className="motivation-circle">

                                ⭐

                            </div>

                            <h3>

                                Motivation Session

                            </h3>

                            <p>

                                Reading positive affirmations.

                            </p>

                        </div>

                        <div className="motivation-journey-box">

                            <div className="motivation-circle">

                                4

                            </div>

                            <h3>

                                Positive Action

                            </h3>

                            <p>

                                Complete today's mission.

                            </p>

                        </div>

                    </div>

                </section>

                {/* =====================================================
    DAILY CHALLENGE
===================================================== */}

                <section className="motivation-daily">

                    <div className="motivation-daily-card">

                        <div>

                            <h2>

                                🏆 Daily Challenge

                            </h2>

                            <h3>

                                Smile at 3 people today 😊

                            </h3>

                            <p>

                                Simple positive actions improve emotional health.

                            </p>

                        </div>

                        <button>

                            Complete Mission

                        </button>

                    </div>

                </section>

                {/* =====================================================
    POWER CARDS
===================================================== */}

                <section className="motivation-power-section">

                    <h2>

                        ⚡ Build Your Inner Strength

                    </h2>

                    <div className="motivation-power-grid">

                        <div className="motivation-power-card">

                            <div className="motivation-power-icon">

                                💪

                            </div>

                            <h3>

                                Confidence

                            </h3>

                            <p>

                                Believe in yourself. Every challenge you overcome makes you stronger.

                            </p>

                        </div>

                        <div className="motivation-power-card">

                            <div className="motivation-power-icon">

                                🌿

                            </div>

                            <h3>

                                Mindfulness

                            </h3>

                            <p>

                                Focus on the present moment and allow your thoughts to settle peacefully.

                            </p>

                        </div>

                        <div className="motivation-power-card">

                            <div className="motivation-power-icon">

                                🚀

                            </div>

                            <h3>

                                Growth

                            </h3>

                            <p>

                                Progress may be slow, but every small step moves you forward.

                            </p>

                        </div>

                    </div>

                </section>

                {/* =====================================================
    RIGHT PANEL
===================================================== */}

                <aside className="motivation-sidebar">

                    <div className="motivation-score-card">

                        <h2>

                            📊 Wellness Score

                        </h2>

                        <div className="motivation-score-circle">

                            92%

                        </div>

                        <p>

                            Excellent Progress

                        </p>

                    </div>

                    <div className="motivation-affirmation-card">

                        <h2>

                            🌸 Daily Affirmation

                        </h2>

                        <p>

                            "I am stronger than my emotions.

                            I choose peace over anger.

                            I grow stronger every single day."

                        </p>

                    </div>

                    <div className="motivation-tip-card">

                        <h2>

                            💡 AI Suggestion

                        </h2>

                        <ul>

                            <li>

                                ✅ Drink one glass of water

                            </li>

                            <li>

                                ✅ Take five deep breaths

                            </li>

                            <li>

                                ✅ Listen to calming music

                            </li>

                            <li>

                                ✅ Think of one happy memory

                            </li>

                        </ul>

                    </div>

                    <div className="motivation-statistics-card">

                        <h2>

                            📈 Today's Statistics

                        </h2>

                        <div className="motivation-stat-row">

                            <span>

                                Meditation

                            </span>

                            <strong>

                                15 min

                            </strong>

                        </div>

                        <div className="motivation-stat-row">

                            <span>

                                Mood Score

                            </span>

                            <strong>

                                90%

                            </strong>

                        </div>

                        <div className="motivation-stat-row">

                            <span>

                                Positive Thoughts

                            </span>

                            <strong>

                                28

                            </strong>

                        </div>

                        <div className="motivation-stat-row">

                            <span>

                                Stress Level

                            </span>

                            <strong>

                                Low

                            </strong>

                        </div>

                    </div>

                    <button

                        className="motivation-finish-button"

                        onClick={finishSession}

                    >

                        ✅ Finish Session & Return to Chat

                    </button>

                </aside>

            </div>

        </div>

    );

}

export default Motivation;
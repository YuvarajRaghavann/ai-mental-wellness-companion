const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import "./Journal.css";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Journal() {

    const navigate = useNavigate();
    const location = useLocation();

    // =====================================================
    // USER
    // =====================================================

    const [user, setUser] = useState(null);


    // =====================================================
    // JOURNAL FORM
    // =====================================================

    const [title, setTitle] = useState("");

    const [content, setContent] = useState("");

    const [emotion, setEmotion] = useState("😊");


    // =====================================================
    // JOURNALS
    // =====================================================

    const [journals, setJournals] = useState([]);


    // =====================================================
    // STATISTICS
    // =====================================================

    const [stats, setStats] = useState({

        totalJournals: 0,

        wellnessScore: 0,

        streak: 0,

        averagePositiveThinking: 0,

        averageGratitude: 0,

        averageConfidence: 0,

    });


    // =====================================================
    // UI STATES
    // =====================================================

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [sessionCompleted, setSessionCompleted] = useState(false);


    // =====================================================
    // LOAD USER
    // =====================================================

    useEffect(() => {

        const loggedUser = JSON.parse(

            localStorage.getItem("user")

        );

        setUser(loggedUser);

    }, []);


    // =====================================================
    // LOAD JOURNALS AFTER USER LOADS
    // =====================================================

    useEffect(() => {

        if (user) {

            loadJournals();

            loadStats();

        }

    }, [user]);


    // =====================================================
    // GET USER ID
    // =====================================================

    const getUserId = () => {

        if (!user) {

            return null;

        }

        return (

            user._id ||

            user.id ||

            user.email

        );

    };


    // =====================================================
    // LOAD JOURNALS
    // =====================================================

    const loadJournals = async () => {

        try {

            const userId = getUserId();

            if (!userId) {

                return;

            }

            const response = await axios.get(

                `${API_BASE_URL}/api/journals/user/${userId}`

            );

            setJournals(response.data);

        }

        catch (error) {

            console.error(

                "Failed to load journals:",

                error

            );

        }

    };


    // =====================================================
    // LOAD STATISTICS
    // =====================================================

    const loadStats = async () => {

        try {

            const userId = getUserId();

            if (!userId) {

                return;

            }

            const response = await axios.get(

                `${API_BASE_URL}/api/journals/stats/${userId}`

            );

            setStats(response.data);

        }

        catch (error) {

            console.error(

                "Failed to load statistics:",

                error

            );

        }

    };


    // =====================================================
    // SAVE JOURNAL
    // =====================================================

    const saveJournal = async () => {

        try {

            if (!title.trim()) {

                alert(

                    "Please enter a journal title"

                );

                return;

            }


            if (!content.trim()) {

                alert(

                    "Please write something in your journal"

                );

                return;

            }


            const userId = getUserId();


            if (!userId) {

                alert(

                    "User not found. Please login again."

                );

                return;

            }


            setLoading(true);

            setMessage("");


            const response = await axios.post(

                `${API_BASE_URL}/api/journals`,

                {

                    userId,

                    title,

                    content,

                    emotion,

                    tags: [],

                }

            );


            console.log(

                "Saved Journal:",

                response.data.journal

            );


            setMessage(
                "✅ Journal saved successfully!"
            );

            // Mark wellness session as completed
            if (location.state?.fromAIChat) {

                setSessionCompleted(true);

            }

            setTitle("");
            setContent("");
            setEmotion("😊");

            await loadJournals();
            await loadStats();

        }


        catch (error) {

            console.error(

                "Save Journal Error:",

                error

            );


            setMessage(

                "❌ Failed to save journal"

            );

        }


        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // NEW JOURNAL
    // =====================================================

    const handleNewJournal = () => {

        setTitle("");

        setContent("");

        setEmotion("😊");

        setMessage("");


        window.scrollTo({

            top: 0,

            behavior: "smooth",

        });

    };


    // =====================================================
    // DELETE JOURNAL
    // =====================================================

    const deleteJournal = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this journal?"

        );


        if (!confirmDelete) {

            return;

        }


        try {

            await axios.delete(

                `${API_BASE_URL}/api/journals/${id}`

            );


            await loadJournals();

            await loadStats();

        }


        catch (error) {

            console.error(

                "Delete Journal Error:",

                error

            );

        }

    };


    // =====================================================
    // MOOD NAME
    // =====================================================

    const getMoodName = () => {

        const moods = {

            "😍": "Very Happy",

            "😊": "Happy",

            "🙂": "Good",

            "😌": "Calm",

            "😐": "Neutral",

            "😢": "Sad",

            "😡": "Angry",

            "😴": "Tired",

        };


        return moods[emotion] || "Neutral";

    };


    // =====================================================
    // WELLNESS MESSAGE
    // =====================================================

    const getWellnessMessage = () => {

        if (stats.wellnessScore >= 80) {

            return "Excellent Progress";

        }


        if (stats.wellnessScore >= 60) {

            return "Good Progress";

        }


        if (stats.wellnessScore >= 40) {

            return "Keep Improving";

        }


        return "Needs Attention";

    };


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        return new Date(date).toLocaleDateString(

            "en-US",

            {

                month: "long",

                day: "numeric",

                year: "numeric",

            }

        );

    };


    // =====================================================
    // RETURN TO AI CHAT AFTER JOURNAL SESSION
    // =====================================================

    const finishJournalSession = () => {

        if (!sessionCompleted) {

            alert(
                "Please save your journal entry before returning to Neuro AI."
            );

            return;

        }

        navigate("/chat", {

            state: {

                fromWellnessSession: true,

                returnTo: "/chat",

                sessionType: "journal",

                emotion:
                    location.state?.emotion || "sad",

                conversationId:
                    location.state?.conversationId || null,

            }

        });

    };

    return (

        <div className="journal-page">


            {/* =====================================================
                MAIN
            ===================================================== */}

            <main className="journal-main">


                {/* =====================================================
                    WELCOME
                ===================================================== */}

                <section className="welcome-section">

                    <div>

                        <h2>

                            Good Evening 👋

                        </h2>

                        <p>

                            Every journal you write helps AI understand your emotional well-being.

                        </p>

                    </div>


                    <button

                        className="new-journal"

                        onClick={handleNewJournal}

                    >

                        + New Journal

                    </button>

                </section>


                {/* =====================================================
                    MESSAGE
                ===================================================== */}

                {message && (

                    <div className="journal-message">

                        {message}

                    </div>

                )}


                {/* =====================================================
                    TOP CARDS
                ===================================================== */}

                <section className="top-cards">


                    {/* WELLNESS SCORE */}

                    <div className="top-card big-card">

                        <div className="score-circle">

                            {stats.wellnessScore}%

                        </div>


                        <div>

                            <h3>

                                Wellness Score

                            </h3>


                            <p>

                                {getWellnessMessage()}

                            </p>

                        </div>

                    </div>


                    {/* MOOD */}

                    <div className="top-card">

                        <h4>

                            {emotion} Today's Mood

                        </h4>


                        <h2>

                            {getMoodName()}

                        </h2>


                        <span>

                            Emotional State

                        </span>

                    </div>


                    {/* STRESS */}

                    <div className="top-card">

                        <h4>

                            😌 Stress

                        </h4>


                        <h2>

                            {100 - stats.averagePositiveThinking}%

                        </h2>


                        <span>

                            Based on Journal Analysis

                        </span>

                    </div>


                    {/* SLEEP */}

                    <div className="top-card">

                        <h4>

                            💤 Sleep

                        </h4>


                        <h2>

                            7h 45m

                        </h2>


                        <span>

                            Sleep tracking coming soon

                        </span>

                    </div>


                    {/* JOURNAL COUNT */}

                    <div className="top-card">

                        <h4>

                            📖 Journals

                        </h4>


                        <h2>

                            {stats.totalJournals}

                        </h2>


                        <span>

                            Total Entries

                        </span>

                    </div>


                </section>


                {/* =====================================================
                    DASHBOARD
                ===================================================== */}

                <section className="journal-dashboard">


                    {/* =====================================================
                        LEFT PANEL
                    ===================================================== */}

                    <div className="left-panel">


                        {/* TODAY'S OVERVIEW */}

                        <div className="glass-card">

                            <h2>

                                📊 Today's Overview

                            </h2>


                            {/* ENERGY */}

                            <div className="progress-box">

                                <div className="progress-title">

                                    <span>

                                        ⚡ Energy

                                    </span>


                                    <span>

                                        {stats.wellnessScore}%

                                    </span>

                                </div>


                                <div className="progress">

                                    <div

                                        className="progress-fill"

                                        style={{

                                            width:

                                                `${stats.wellnessScore}%`,

                                        }}

                                    >

                                    </div>

                                </div>

                            </div>


                            {/* FOCUS */}

                            <div className="progress-box">

                                <div className="progress-title">

                                    <span>

                                        🧠 Focus

                                    </span>


                                    <span>

                                        {stats.averageConfidence}%

                                    </span>

                                </div>


                                <div className="progress">

                                    <div

                                        className="progress-fill"

                                        style={{

                                            width:

                                                `${stats.averageConfidence}%`,

                                        }}

                                    >

                                    </div>

                                </div>

                            </div>


                            {/* HAPPINESS */}

                            <div className="progress-box">

                                <div className="progress-title">

                                    <span>

                                        💖 Happiness

                                    </span>


                                    <span>

                                        {stats.averagePositiveThinking}%

                                    </span>

                                </div>


                                <div className="progress">

                                    <div

                                        className="progress-fill"

                                        style={{

                                            width:

                                                `${stats.averagePositiveThinking}%`,

                                        }}

                                    >

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* JOURNAL STREAK */}

                        <div className="glass-card">

                            <h2>

                                🔥 Journal Streak

                            </h2>


                            <h1 className="streak-number">

                                {stats.streak} Days

                            </h1>


                            <p>

                                Keep writing every day to unlock more AI insights.

                            </p>

                        </div>


                        {/* AI INSIGHT */}

                        <div className="glass-card">

                            <h2>

                                🧠 AI Insight

                            </h2>


                            {journals.length > 0 ? (

                                <>

                                    <p>

                                        {journals[0].aiAnalysis}

                                    </p>


                                    <p>

                                        Your latest journal was analyzed using your emotional patterns.

                                    </p>

                                </>

                            ) : (

                                <p>

                                    Start writing journals to receive personalized AI insights.

                                </p>

                            )}

                        </div>


                    </div>


                    {/* =====================================================
                        CENTER PANEL
                    ===================================================== */}

                    <div className="center-panel">

                        <div className="glass-card journal-editor">


                            <h2>

                                ✍️ AI Smart Journal

                            </h2>


                            {/* TITLE */}

                            <input

                                type="text"

                                placeholder="Journal Title"

                                className="journal-input"

                                value={title}

                                onChange={(e) =>

                                    setTitle(e.target.value)

                                }

                            />


                            {/* CONTENT */}

                            <textarea

                                className="journal-textarea"

                                placeholder="Write what's on your mind today..."

                                value={content}

                                onChange={(e) =>

                                    setContent(e.target.value)

                                }

                            >

                            </textarea>


                            {/* EMOTION */}

                            <h3>

                                Today's Emotion

                            </h3>


                            <div className="mood-list">


                                {[

                                    "😍",

                                    "😊",

                                    "🙂",

                                    "😌",

                                    "😐",

                                    "😢",

                                    "😡",

                                    "😴",

                                ].map((mood) => (

                                    <button

                                        type="button"

                                        key={mood}

                                        className={

                                            emotion === mood

                                                ? "active"

                                                : ""

                                        }

                                        onClick={() =>

                                            setEmotion(mood)

                                        }

                                    >

                                        {mood}

                                    </button>

                                ))}

                            </div>


                            {/* TAGS */}

                            <h3>

                                AI Suggested Tags

                            </h3>


                            <div className="tags">

                                <span>

                                    #Emotion

                                </span>


                                <span>

                                    #Personal

                                </span>


                                <span>

                                    #Wellness

                                </span>


                                <span>

                                    #Mindfulness

                                </span>

                            </div>


                            {/* SAVE */}

                            <button

                                className="save-btn"

                                onClick={saveJournal}

                                disabled={loading}

                            >

                                {loading

                                    ? "⏳ Analyzing..."

                                    : "💾 Save Journal"}

                            </button>

                            {location.state?.fromAIChat && (
                                <button
                                    type="button"
                                    className="return-chat-btn"
                                    onClick={finishJournalSession}
                                    disabled={!sessionCompleted}
                                >
                                    {sessionCompleted
                                        ? "✅ Finish Session & Return to Chat"
                                        : "✍️ Save Journal to Continue"}
                                </button>
                            )}


                        </div>

                    </div>


                    {/* =====================================================
                        RIGHT PANEL
                    ===================================================== */}

                    <div className="right-panel">


                        {/* AI EMOTION ANALYSIS */}

                        <div className="glass-card">


                            <h2>

                                🤖 AI Emotion Analysis

                            </h2>


                            <p>

                                Positive Thinking

                            </p>


                            <div className="progress">

                                <div

                                    className="progress-fill"

                                    style={{

                                        width:

                                            `${stats.averagePositiveThinking}%`,

                                    }}

                                >

                                </div>

                            </div>


                            <p>

                                Gratitude

                            </p>


                            <div className="progress">

                                <div

                                    className="progress-fill"

                                    style={{

                                        width:

                                            `${stats.averageGratitude}%`,

                                    }}

                                >

                                </div>

                            </div>


                            <p>

                                Confidence

                            </p>


                            <div className="progress">

                                <div

                                    className="progress-fill"

                                    style={{

                                        width:

                                            `${stats.averageConfidence}%`,

                                    }}

                                >

                                </div>

                            </div>

                        </div>


                        {/* PREVIOUS JOURNALS */}

                        <div className="glass-card">


                            <h2>

                                📖 Previous Journals

                            </h2>


                            {journals.length === 0 ? (

                                <p>

                                    No journals yet. Start writing today!

                                </p>

                            ) : (

                                journals.slice(0, 5).map((journal) => (

                                    <div

                                        className="journal-history"

                                        key={journal._id}

                                    >

                                        <h4>

                                            {formatDate(

                                                journal.createdAt

                                            )}

                                        </h4>


                                        <p>

                                            {journal.content.length > 70

                                                ? journal.content.substring(

                                                    0,

                                                    70

                                                ) + "..."

                                                : journal.content}

                                        </p>


                                        <small>

                                            {journal.emotion}{" "}

                                            {journal.sentiment}

                                        </small>


                                        <button

                                            type="button"

                                            className="delete-journal"

                                            onClick={() =>

                                                deleteJournal(

                                                    journal._id

                                                )

                                            }

                                        >

                                            Delete

                                        </button>

                                    </div>

                                ))

                            )}

                        </div>


                    </div>


                </section>


            </main>


        </div>

    );

}


export default Journal;
import "./Meditation.css";
import { useState, useEffect, useRef } from "react";
import {
    useNavigate,
    useLocation
} from "react-router-dom";
import Bird from "../../assets/bird.mp3";
import Rain from "../../assets/Rain.mp3";
import NightCricket from "../../assets/night-cricket.mp3";
import Forest from "../../assets/forest.mp3";

function Meditation() {

    // ==================================================
    // RETURN TO AI CHAT
    // ==================================================

    const navigate = useNavigate();
    const location = useLocation();

    const fromAIChat =
        location.state?.fromAIChat === true;

    const returnToAIChat = () => {

        if (fromAIChat) {

            navigate("/chat");

        }

    };

    const [user, setUser] = useState(null);

    const breathingCycle = [
        { text: "Inhale", time: 4 },
        { text: "Hold", time: 4 },
        { text: "Exhale", time: 6 }
    ];

    const [phaseIndex, setPhaseIndex] = useState(0);
    const [phase, setPhase] = useState(breathingCycle[0].text);
    const [seconds, setSeconds] = useState(breathingCycle[0].time);

    const [isRunning, setIsRunning] = useState(false);

    const [progress, setProgress] = useState(0);

    const [sessionComplete, setSessionComplete] = useState(false);

    const [sessionMinutes, setSessionMinutes] = useState(5);

    const [totalSeconds, setTotalSeconds] = useState(5 * 60);

    const timerRef = useRef(null);

    const audioRef = useRef(null);

    const playSound = (sound) => {

        if (audioRef.current) {

            audioRef.current.pause();

        }

        let src = "";

        switch (sound) {

            case "bird":
                src = Bird;
                break;

            case "rain":
                src = Rain;
                break;

            case "night":
                src = NightCricket;
                break;

            case "forest":
                src = Forest;
                break;

            default:
                return;
        }

        audioRef.current = new Audio(src);

        audioRef.current.loop = true;

        audioRef.current.play();

    };

    const stopSound = () => {

        if (audioRef.current) {

            audioRef.current.pause();

            audioRef.current.currentTime = 0;

        }

    };

    useEffect(() => {

        const loggedUser = JSON.parse(localStorage.getItem("user"));

        setUser(loggedUser);

    }, []);

    useEffect(() => {

        if (!isRunning) return;

        timerRef.current = setInterval(() => {

            setSeconds((prev) => {

                if (prev > 1) {
                    return prev - 1;
                }

                const nextIndex =
                    (phaseIndex + 1) % breathingCycle.length;

                setPhaseIndex(nextIndex);

                setPhase(breathingCycle[nextIndex].text);

                return breathingCycle[nextIndex].time;

            });

            setTotalSeconds((prev) => {

                if (prev <= 1) {

                    clearInterval(timerRef.current);

                    setIsRunning(false);

                    setSessionComplete(true);

                    // ==================================================
                    // RETURN TO AI CHAT AFTER MEDITATION COMPLETES
                    // ==================================================

                    if (fromAIChat) {

                        setTimeout(() => {

                            navigate("/chat");

                        }, 1500);

                    }

                    return 0;

                }

                return prev - 1;

            });

            setProgress((prev) => {

                const total = sessionMinutes * 60;

                const done = total - (totalSeconds - 1);

                return Math.min(
                    100,
                    Math.floor((done / total) * 100)
                );

            });

        }, 1000);

        return () => clearInterval(timerRef.current);

    }, [isRunning, phaseIndex, totalSeconds]);



    const startMeditation = () => {

        if (sessionComplete) return;

        setIsRunning(true);

    };

    const pauseMeditation = () => {

        setIsRunning(false);

        clearInterval(timerRef.current);

    };

    const resetMeditation = () => {

        clearInterval(timerRef.current);

        setIsRunning(false);

        setSessionComplete(false);

        setPhaseIndex(0);

        setPhase("Inhale");

        setSeconds(4);

        setProgress(0);

        setTotalSeconds(sessionMinutes * 60);

    };

    const changeSession = (minutes) => {

        resetMeditation();

        setSessionMinutes(minutes);

        setTotalSeconds(minutes * 60);

    };

    const formatTime = () => {

        const min = Math.floor(totalSeconds / 60);

        const sec = totalSeconds % 60;

        return `${min}:${sec.toString().padStart(2, "0")}`;

    };

    return (

        <div className="nm-page">

            <div className="nm-stars"></div>
            <div className="nm-stars2"></div>
            <div className="nm-glow"></div>

            <div className="nm-container">

                {/* ================= HEADER ================= */}

                <header className="nm-header">

                    <div className="nm-logo-box">

                        <div className="nm-logo">
                            🧠
                        </div>

                        <div>

                            <h2>Neuro AI Meditation</h2>

                            <p>AI Guided Meditation Session</p>

                        </div>

                    </div>

                    <div className="nm-user">

                        <div className="nm-avatar">

                            {user?.name
                                ? user.name.charAt(0).toUpperCase()
                                : "G"}

                        </div>

                        <div>

                            <h4>{user?.name || "Guest"}</h4>

                            <p>Stay Calm • Stay Focused</p>

                        </div>

                    </div>

                </header>

                {/* ================= HERO ================= */}

                <section className="nm-hero">

                    <div className="nm-session-time">

                        <h3>Remaining Time</h3>

                        <h1>{formatTime()}</h1>

                    </div>

                    <div className="nm-duration">

                        <button
                            onClick={() => changeSession(5)}
                            disabled={isRunning}
                        >
                            5 Min
                        </button>

                        <button
                            onClick={() => changeSession(10)}
                            disabled={isRunning}
                        >
                            10 Min
                        </button>

                        <button
                            onClick={() => changeSession(15)}
                            disabled={isRunning}
                        >
                            15 Min
                        </button>

                    </div>

                    <div className="nm-breath-wrapper">

                        <div
                            className={
                                `nm-circle ${phase === "Inhale"
                                    ? "inhale"
                                    : phase === "Hold"
                                        ? "hold"
                                        : "exhale"
                                } ${!isRunning ? "paused" : ""}`
                            }
                        >

                            <div className="nm-inner">

                                <h2>{phase}</h2>

                                <h1>{seconds}</h1>

                                <p>

                                    Relax • Focus • Breathe

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="nm-controls">

                        <button

                            onClick={startMeditation}

                            disabled={isRunning || sessionComplete}

                        >

                            ▶ Start

                        </button>

                        <button

                            onClick={pauseMeditation}

                            disabled={!isRunning}

                        >

                            ⏸ Pause

                        </button>

                        <button

                            onClick={resetMeditation}

                        >

                            ⟳ Reset

                        </button>

                    </div>

                    <div className="nm-progress">

                        <div
                            className="nm-progress-fill"
                            style={{
                                width: `${progress}%`
                            }}
                        ></div>

                    </div>

                    <p>

                        Progress : {progress}%

                    </p>

                </section>

                {/* ================= TODAY'S MISSION ================= */}

                <section className="nm-mission">

                    <h2>🎯 Today's Mission</h2>

                    <div className="nm-mission-card">

                        <div className="nm-mission-icon">

                            🏆

                        </div>

                        <div className="nm-mission-content">

                            <h3>

                                Complete Your Meditation Session

                            </h3>

                            <p>

                                Stay calm and complete today's meditation session
                                to improve your focus and reduce stress.

                            </p>

                            <div className="nm-mission-progress">

                                <div
                                    className="nm-progress-fill"
                                    style={{
                                        width: `${progress}%`
                                    }}
                                ></div>

                            </div>

                            <span>

                                Completed : {progress}%

                            </span>

                        </div>

                    </div>

                </section>

                {/* ================= DAILY QUOTE ================= */}

                <section className="nm-quote">

                    <div className="nm-quote-card">

                        <h2>

                            Daily Quote

                        </h2>

                        <p>

                            "Peace begins with one breath.
                            Every calm moment makes you stronger."

                        </p>

                    </div>

                </section>

                {/* ================= SESSION ================= */}

                <section className="nm-session">

                    <div className="nm-session-card">

                        <div className="nm-session-icon">
                            🎵
                        </div>

                        <h2>Nature Sounds</h2>

                        <p>
                            Choose a relaxing background sound during your meditation session.
                        </p>

                        <div className="nm-sounds">

                            <button onClick={() => playSound("rain")}>
                                Rain
                            </button>

                            <button onClick={() => playSound("forest")}>
                                Forest
                            </button>

                            <button onClick={() => playSound("bird")}>
                                Bird
                            </button>

                            <button onClick={() => playSound("night")}>
                                night-cricket
                            </button>

                        </div>

                        <button
                            className="nm-stop-sound"
                            onClick={stopSound}
                        >
                            ⏹ Stop Sound
                        </button>

                    </div>

                </section>

            </div>

        </div>

    );

}

export default Meditation;
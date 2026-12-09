const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import "./AIChat.css";

import {
  useState,
  useEffect,
  useRef
} from "react";

import {
  useNavigate
} from "react-router-dom";

import axios from "axios";


function AIChat() {


  // ==================================================
  // NAVIGATION
  // ==================================================

  const navigate = useNavigate();
  const recognitionRef = useRef(null);


  // ==================================================
  // USER
  // ==================================================

  const [user, setUser] = useState(null);


  // ==================================================
  // CONVERSATIONS / SESSIONS
  // ==================================================

  const [conversations, setConversations] = useState([]);


  // ==================================================
  // ACTIVE SESSION
  // ==================================================

  const [activeConversation, setActiveConversation] = useState(null);
  const [listening, setListening] = useState(false);


  // ==================================================
  // CHAT MESSAGES
  // ==================================================

  const [chat, setChat] = useState([]);


  // ==================================================
  // MESSAGE INPUT
  // ==================================================

  const [message, setMessage] = useState("");


  // ==================================================
  // TYPING
  // ==================================================

  const [typing, setTyping] = useState(false);


  // ==================================================
  // LOADING
  // ==================================================

  const [loading, setLoading] = useState(false);


  // ==================================================
  // AUTO SCROLL
  // ==================================================

  const messagesEndRef = useRef(null);


  // ==================================================
  // SUGGESTIONS
  // ==================================================

  const suggestions = [

    "😊 I'm feeling stressed",

    "😔 I feel lonely",

    "😌 Give me a meditation",

    "💪 Motivate me",

  ];


  // ==================================================
  // LOAD USER
  // ==================================================

  useEffect(() => {

    try {

      const loggedUser = JSON.parse(
        localStorage.getItem("user")
      );

      setUser(loggedUser);

    }

    catch (error) {

      console.log(
        "User loading error:",
        error
      );

    }

  }, []);


  // ==================================================
  // LOAD USER SESSIONS
  // ==================================================

  useEffect(() => {

    if (!user?.email) return;

    loadConversations();

  }, [user]);


  // ==================================================
  // LOAD ACTIVE SESSION WHEN USER RETURNS
  // ==================================================

  useEffect(() => {

    if (!user?.email) return;

    const savedSession = localStorage.getItem(
      `neuro_active_session_${user.email}`
    );

    if (savedSession) {

      setActiveConversation(
        savedSession
      );

      openConversation(
        savedSession
      );

    }

  }, [user]);


  // ==================================================
  // GET ALL USER SESSIONS
  // ==================================================

  const loadConversations = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        `${API_BASE_URL}/api/conversations/${user.email}`
      );

      setConversations(
        response.data
      );

      setLoading(false);

    }

    catch (error) {

      console.log(
        "Session loading error:",
        error
      );

      setLoading(false);

    }

  };


  // ==================================================
  // CREATE NEW SESSION
  // ==================================================

  const createNewChat = async (event) => {

    if (event) {

      event.preventDefault();

      event.stopPropagation();

    }

    try {

      // ==================================================
      // CLEAR CURRENT SESSION
      // ==================================================

      setChat([]);

      setMessage("");

      setTyping(false);

      setActiveConversation(null);


      // ==================================================
      // REMOVE OLD ACTIVE SESSION
      // ==================================================

      if (user?.email) {

        localStorage.removeItem(
          `neuro_active_session_${user.email}`
        );

      }


      // ==================================================
      // CREATE NEW SESSION
      // ==================================================

      const response = await axios.post(
        `${API_BASE_URL}/api/conversations`,
        {

          userEmail: user?.email,

          title: "New Conversation",

        }
      );

      const newConversation =
        response.data;


      // ==================================================
      // ADD NEW SESSION TO HISTORY
      // ==================================================

      setConversations((prev) => [

        newConversation,

        ...prev,

      ]);


      // ==================================================
      // SET NEW ACTIVE SESSION
      // ==================================================

      setActiveConversation(
        newConversation._id
      );


      // ==================================================
      // SAVE NEW ACTIVE SESSION
      // ==================================================

      if (user?.email) {

        localStorage.setItem(
          `neuro_active_session_${user.email}`,
          newConversation._id
        );

      }

      console.log(
        "New session created successfully:",
        newConversation._id
      );

    }

    catch (error) {

      console.log(
        "Create new session error:",
        error
      );

    }

  };


  // ==================================================
  // OPEN EXISTING SESSION
  // ==================================================

  const openConversation = async (
    conversationId
  ) => {

    try {

      setLoading(true);

      const response = await axios.get(
        `${API_BASE_URL}/api/conversations/${conversationId}/messages`
      );

      setChat(
        response.data
      );

      setActiveConversation(
        conversationId
      );

      if (user?.email) {

        localStorage.setItem(
          `neuro_active_session_${user.email}`,
          conversationId
        );

      }

      setLoading(false);

    }

    catch (error) {

      console.log(
        "Open session error:",
        error
      );

      setLoading(false);

    }

  };


  // ==================================================
  // SEND MESSAGE
  // ==================================================

  const sendMessage = async (
    text = message
  ) => {

    if (!text.trim()) return;

    let conversationId =
      activeConversation;

    try {

      // ==================================================
      // CREATE SESSION ONLY IF NONE EXISTS
      // ==================================================

      if (!conversationId) {

        const newConversation =
          await axios.post(
            `${API_BASE_URL}/api/conversations`,
            {

              userEmail: user?.email,

              title:
                text.length > 35
                  ? text.substring(
                    0,
                    35
                  ) + "..."
                  : text,

            }
          );

        conversationId =
          newConversation.data._id;

        setActiveConversation(
          conversationId
        );

        setConversations((prev) => [

          newConversation.data,

          ...prev,

        ]);


        // Save active session

        if (user?.email) {

          localStorage.setItem(
            `neuro_active_session_${user.email}`,
            conversationId
          );

        }

      }


      // ==================================================
      // USER MESSAGE
      // ==================================================

      const userMessage = {

        sender: "You",

        text: text,

        time:
          new Date().toLocaleTimeString(
            [],
            {

              hour: "2-digit",

              minute: "2-digit",

            }
          ),

      };


      setChat((prev) => [

        ...prev,

        userMessage,

      ]);


      setMessage("");

      setTyping(true);


      // ==================================================
      // SAVE USER MESSAGE
      // ==================================================

      await axios.post(
        `${API_BASE_URL}/api/conversations/message`,
        {

          conversationId:
            conversationId,

          sender: "You",

          text: text,

        }
      );


      // ==================================================
      // AI REQUEST
      // ==================================================

      const response =
        await axios.post(
          `${API_BASE_URL}/api/emotion`,
          {

            message: text,

            user:
              user?.name || "Guest",

          }
        );


      const aiMessage = {

        sender: "AI",

        text:
          response.data.reply,

        time:
          new Date().toLocaleTimeString(
            [],
            {

              hour: "2-digit",

              minute: "2-digit",

            }
          ),

      };


      setTyping(false);


      setChat((prev) => [

        ...prev,

        aiMessage,

      ]);


      // ==================================================
      // SAVE AI MESSAGE
      // ==================================================

      await axios.post(
        `${API_BASE_URL}/api/conversations/message`,
        {

          conversationId:
            conversationId,

          sender: "AI",

          text:
            response.data.reply,

        }
      );


      // ==================================================
      // UPDATE SESSION TITLE
      // ==================================================

      await axios.put(
        `${API_BASE_URL}/api/conversations/${conversationId}`,
        {

          title:
            text.length > 35
              ? text.substring(
                0,
                35
              ) + "..."
              : text,

        }
      );


      // Refresh session list

      loadConversations();


      // ==================================================
      // EMOTION BASED REDIRECT
      // ==================================================

      let redirectPage = null;


      // ==================================================
      // BACKEND REDIRECT HAS HIGHEST PRIORITY
      // ==================================================

      if (response.data.redirect) {

        redirectPage =
          response.data.redirect;

      }


      // ==================================================
      // STRESS
      // ==================================================

      else if (
        response.data.emotion === "stress"
      ) {

        redirectPage =
          "/meditation";

      }


      // ==================================================
      // SAD / LONELY
      // ==================================================

      else if (
        response.data.emotion === "sad"
      ) {

        redirectPage =
          "/journal";

      }


      // ==================================================
      // ANGER
      // ==================================================

      else if (
        response.data.emotion === "anger"
      ) {

        redirectPage =
          "/meditation";

      }


      // ==================================================
      // SLEEP
      // ==================================================

      else if (
        response.data.emotion === "sleep"
      ) {

        redirectPage =
          "/meditation";

      }


      // ==================================================
      // HAPPY
      // ==================================================

      else if (
        response.data.emotion === "happy"
      ) {

        redirectPage =
          "/mood";

      }


      // ==================================================
      // MOTIVATION
      // ==================================================

      else if (
        response.data.emotion === "motivation"
      ) {

        redirectPage =
          "/goals";

      }


      // ==================================================
      // REDIRECT TO CORRESPONDING EMOTION PAGE
      // ==================================================

      if (redirectPage) {

        console.log(
          "Emotion detected:",
          response.data.emotion
        );

        console.log(
          "Redirecting to:",
          redirectPage
        );

        console.log(
          "Conversation ID:",
          conversationId
        );


        // ==================================================
        // SAVE RETURN INFORMATION
        // ==================================================
        // This information is also stored in sessionStorage
        // so the destination page knows that the user came
        // from Neuro AI.
        // ==================================================

        try {

          sessionStorage.setItem(
            "neuro_ai_return_page",
            "/chat"
          );

          sessionStorage.setItem(
            "neuro_ai_emotion",
            response.data.emotion || ""
          );

          sessionStorage.setItem(
            "neuro_ai_redirect_page",
            redirectPage
          );

          sessionStorage.setItem(
            "neuro_ai_conversation_id",
            conversationId
          );

        }

        catch (storageError) {

          console.log(
            "Session storage error:",
            storageError
          );

        }


        // ==================================================
        // WAIT 2 SECONDS BEFORE REDIRECT
        // ==================================================

        setTimeout(() => {

          navigate(
            redirectPage,
            {
              state: {

                // IMPORTANT
                // Destination page can use this
                // to know that user came from AI Chat.

                fromAIChat: true,

                // Page to return to
                returnTo: "/chat",

                // Detected emotion
                emotion:
                  response.data.emotion || "",

                // Current conversation
                conversationId:
                  conversationId

              }
            }
          );

        }, 2000);

      }


    }

    catch (error) {

      console.log(
        "Send message error:",
        error
      );

      setTyping(false);

      setChat((prev) => [

        ...prev,

        {

          sender: "AI",

          text:
            "⚠️ Unable to connect with Neuro AI Server.",

          time:
            new Date().toLocaleTimeString(
              [],
              {

                hour: "2-digit",

                minute: "2-digit",

              }
            ),

        },

      ]);

    }

  };


  // ==================================================
  // DELETE SESSION
  // ==================================================

  const deleteConversation = async (
    conversationId
  ) => {

    try {

      await axios.delete(
        `${API_BASE_URL}/api/conversations/${conversationId}`
      );


      setConversations((prev) =>

        prev.filter(
          (item) =>
            item._id !==
            conversationId
        )

      );


      if (
        activeConversation ===
        conversationId
      ) {

        setActiveConversation(
          null
        );

        setChat([]);


        if (user?.email) {

          localStorage.removeItem(
            `neuro_active_session_${user.email}`
          );

        }

      }

    }

    catch (error) {

      console.log(
        "Delete session error:",
        error
      );

    }

  };


  // ==================================================
  // AUTO SCROLL CHAT
  // ==================================================

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );

  }, [chat, typing]);


  // ==================================================
  // STOP SPEECH RECOGNITION WHEN COMPONENT UNMOUNTS
  // ==================================================

  useEffect(() => {

    return () => {

      if (recognitionRef.current) {

        recognitionRef.current.stop();

      }

    };

  }, []);


  // ==========================================
  // VOICE SPEECH TO TEXT
  // ==========================================

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

      alert(
        "Speech recognition is not supported in this browser. Please use Google Chrome."
      );

      return;

    }


    // Stop old recognition if it exists

    if (recognitionRef.current) {

      recognitionRef.current.stop();

    }


    const recognition =
      new SpeechRecognition();


    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = true;


    recognition.onstart = () => {

      setListening(true);

    };


    recognition.onresult = (event) => {

      let spokenText = "";


      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {

        spokenText +=
          event.results[i][0].transcript;

      }


      setMessage(spokenText);

    };


    recognition.onerror = (event) => {

      console.log(
        "Speech recognition error:",
        event.error
      );

      setListening(false);

    };


    recognition.onend = () => {

      setListening(false);

    };


    recognitionRef.current =
      recognition;


    recognition.start();

  };


  // ==========================================
  // STOP VOICE RECOGNITION
  // ==========================================

  const stopListening = () => {

    if (recognitionRef.current) {

      recognitionRef.current.stop();

    }

    setListening(false);

  };


  // ==================================================
  // UI
  // ==================================================

  return (

    <div className="mindcare-page">


      {/* ==========================================
          HEADER
      ========================================== */}

      <header className="mindcare-topbar">


        <div className="mindcare-brand">


          <div className="mindcare-logo">

            🧠

          </div>


          <div>

            <h2>

              Neuro AI

            </h2>

            <p>

              Intelligent Mental Wellness Companion

            </p>

          </div>


        </div>


        <div className="mindcare-header-right">


          <div className="mindcare-profile">


            <div className="mindcare-avatar">

              {user?.name

                ? user.name
                  .charAt(0)
                  .toUpperCase()

                : "G"}

            </div>


            <div>

              <h4>

                {user?.name || "Guest User"}

              </h4>

              <span>

                {user?.email || "guest@example.com"}

              </span>

            </div>


          </div>


        </div>


      </header>


      {/* ==========================================
          LAYOUT
      ========================================== */}


      <div className="mindcare-layout">


        {/* ==========================================
            SIDEBAR
        ========================================== */}


        <aside className="mindcare-sidebar">


          {/* SESSION HISTORY */}


          <div className="mindcare-card conversation-card">


            <div className="session-heading">


              <div>

                <h3>

                  💬 Your Sessions

                </h3>

                <span>

                  {conversations.length} saved sessions

                </span>

              </div>


            </div>


            <div className="conversation-list">


              {loading ? (

                <div className="session-loading">

                  <div className="loading-spinner"></div>

                  <p>

                    Loading sessions...

                  </p>

                </div>

              ) : conversations.length === 0 ? (

                <div className="empty-history">

                  <div className="empty-history-icon">

                    🧠

                  </div>

                  <p>

                    No sessions found

                  </p>

                  <span>

                    Start a new wellness conversation

                  </span>

                </div>

              ) : (

                conversations.map(

                  (conversation) => (

                    <div

                      key={
                        conversation._id
                      }

                      className={
                        activeConversation ===
                          conversation._id

                          ? "conversation-item active"

                          : "conversation-item"
                      }

                      onClick={() =>
                        openConversation(
                          conversation._id
                        )
                      }

                    >


                      <div className="conversation-icon">

                        🧠

                      </div>


                      <div className="conversation-info">

                        <p>

                          {conversation.title}

                        </p>

                        <span>

                          {new Date(
                            conversation.createdAt
                          ).toLocaleDateString()}

                        </span>

                      </div>


                      <button

                        type="button"

                        className="delete-conversation"

                        onClick={(event) => {

                          event.preventDefault();

                          event.stopPropagation();

                          deleteConversation(
                            conversation._id
                          );

                        }}

                      >

                        🗑️

                      </button>


                    </div>

                  )

                )

              )}

            </div>


          </div>


        </aside>


        {/* ==========================================
            CHAT AREA
        ========================================== */}


        <section className="mindcare-chat-area">


          {/* CHAT HEADER */}


          <div className="mindcare-chat-header">


            <div className="chat-title-section">


              <div className="ai-status-icon">

                🤖

              </div>


              <div>

                <h2>

                  🧠 Neuro AI Therapist

                </h2>

                <span className="mindcare-online">

                  Online

                </span>

              </div>


            </div>


            {/* NEW SESSION BUTTON MOVED HERE */}


            <div className="chat-header-actions">


              <button

                type="button"

                className="mindcare-new-chat header-new-session"

                onClick={createNewChat}

              >

                ✨ New Session

              </button>


            </div>


          </div>


          {/* SUGGESTIONS */}


          {chat.length === 0 && (

            <div className="mindcare-suggestions">


              {suggestions.map(

                (item, index) => (

                  <button

                    key={index}

                    className="mindcare-suggestion"

                    onClick={() =>
                      sendMessage(item)
                    }

                  >

                    {item}

                  </button>

                )

              )}


            </div>

          )}


          {/* MESSAGES */}


          <div className="mindcare-messages">


            {chat.length === 0 ? (

              <div className="empty-chat">


                <div className="empty-chat-glow">


                  <div className="empty-chat-icon">

                    🧠

                  </div>


                </div>


                <h2>

                  How are you feeling today?

                </h2>


                <p>

                  Share your thoughts with Neuro AI.

                  <br />

                  This is a safe space to express yourself.

                </p>


                <div className="empty-chat-hint">

                  ✨ Your wellness journey starts with one message

                </div>


              </div>

            ) : (

              chat.map(

                (item, index) => (

                  <div

                    key={index}

                    className={

                      item.sender === "You"

                        ? "mindcare-user-row"

                        : "mindcare-ai-row"

                    }

                  >


                    <div className="mindcare-chat-avatar">


                      {item.sender === "AI"

                        ? "🤖"

                        : user?.name

                          ? user.name
                            .charAt(0)
                            .toUpperCase()

                          : "🙂"}


                    </div>


                    <div

                      className={

                        item.sender === "You"

                          ? "mindcare-user-message"

                          : "mindcare-ai-message"

                      }

                    >


                      <div className="mindcare-message-header">


                        <strong>

                          {item.sender === "AI"

                            ? "Neuro AI"

                            : user?.name || "You"}

                        </strong>


                        <span>

                          {item.time}

                        </span>


                      </div>


                      <p>

                        {item.text}

                      </p>


                    </div>


                  </div>

                )

              )

            )}


            {/* TYPING */}


            {typing && (

              <div className="mindcare-ai-row">


                <div className="mindcare-chat-avatar">

                  🤖

                </div>


                <div className="mindcare-ai-message typing">


                  <div className="typing-label">

                    Neuro AI is thinking

                  </div>


                  <div className="typing-dots">

                    <span></span>

                    <span></span>

                    <span></span>

                  </div>


                </div>


              </div>

            )}


            <div

              ref={messagesEndRef}

            />


          </div>


          {/* INPUT */}


          <div className="mindcare-input-wrapper">


            <div className="mindcare-input-area">


              <button

                type="button"

                className={

                  listening

                    ? "mindcare-icon-button listening"

                    : "mindcare-icon-button"

                }

                onClick={

                  listening

                    ? stopListening

                    : startListening

                }

                title={

                  listening

                    ? "Stop voice input"

                    : "Start voice input"

                }

              >

                🎤

              </button>


              <input

                type="text"

                placeholder={

                  listening

                    ? "Listening..."

                    : "Message Neuro AI..."

                }

                value={message}

                onChange={(e) =>
                  setMessage(e.target.value)
                }

                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    sendMessage();

                  }

                }}

              />


              <button

                type="button"

                className="mindcare-send-button"

                onClick={() =>
                  sendMessage()
                }

              >

                ➜

              </button>


            </div>


            <p className="input-disclaimer">

              Neuro AI can make mistakes. Your conversations are stored securely for your wellness journey.

            </p>


          </div>


        </section>


      </div>


    </div>

  );

}

export default AIChat;
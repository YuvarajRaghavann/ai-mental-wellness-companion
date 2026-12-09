import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  const features = [
    {
      icon: "🤖",
      title: "AI Therapist",
      desc: "Talk with AI for emotional support anytime."
    },
    {
      icon: "😊",
      title: "Mood Tracker",
      desc: "Track and visualize your daily emotions."
    },
    {
      icon: "📖",
      title: "Journal",
      desc: "Write thoughts and get AI insights."
    },
    {
      icon: "📊",
      title: "Analytics",
      desc: "Weekly mental health reports & insights."
    }
  ];

  return (
    <div className="landing">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">🧠 Neuro AI</div>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-buttons">
          <Link to="/login"><button className="loginBtn">Log In</button></Link>
          <Link to="/signup"><button className="signupBtn">Get Started</button></Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">

        <div className="hero-left">
          <h1>
            Grow through what <br />
            you go through
          </h1>

          <p>
            A modern AI mental wellness platform that helps you heal,
            grow and improve emotional health through AI support,
            journaling and mood tracking.
          </p>

          <div className="hero-buttons">
            <Link to="/signup">
              <button className="primaryBtn">Book Consultation</button>
            </Link>
            <button className="secondaryBtn">Learn More</button>
          </div>
        </div>

        {/* HERO RIGHT (CIRCLES LIKE IMAGE) */}
        <div className="hero-right">

          <div className="circle big">
            <img src="https://images.stockcake.com/public/1/2/5/125bae37-658c-41b2-b9ec-2e8dfc7f8412_large/digital-brain-glows-stockcake.jpg" />
          </div>

          <div className="circle small c1">
            <img src="https://png.pngtree.com/thumb_back/fh260/background/20241203/pngtree-green-leaves-reflected-in-calm-water-on-a-sunny-day-image_16161411.jpg" />
          </div>

          <div className="circle small c2">
            <img src="https://c4.wallpaperflare.com/wallpaper/98/290/563/alone-earth-emotion-loneliness-wallpaper-preview.jpg" />
          </div>

          <div className="circle small c3">
            <img src="https://img.magnific.com/free-photo/fantasy-astral-wallpaper-composition_23-2150248018.jpg?semt=ais_hybrid&w=740&q=80" />
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features-section">

        {features.map((item, i) => (
          <div className="feature-card" key={i}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}

      </section>

      {/* FOOTER */}
      <footer id="contact">
        <h3>🧠 Neuro AI</h3>
        <p>support@mindcareai.com</p>
        <p>© 2026 All Rights Reserved</p>
      </footer>

    </div>
  );
}
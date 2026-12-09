import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/Landing/LandingPage";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Dashboard from "./pages/Dashboard/Dashboard";
import AIChat from "./pages/AIChat/AIChat";
import MoodTracker from "./pages/MoodTracker/MoodTracker";
import Journal from "./pages/Journal/Journal";
import Motivation from "./pages/Motivation/Motivation";
import Meditation from "./pages/Meditation/Meditation";
import Reports from "./pages/Reports/Reports";
import Goals from "./pages/Goals/Goals";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat" element={<AIChat />} />
        <Route path="/mood" element={<MoodTracker />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/Motivation" element={<Motivation />} />
        <Route path="/Meditation" element={<Meditation />} />
        <Route path="/Reports" element={<Reports />} />
        <Route path="/goals" element={<Goals />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
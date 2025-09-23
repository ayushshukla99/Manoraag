import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import CameraFeed from "./components/CameraFeed.jsx";
import EmotionDisplay from "./components/EmotionDisplay";
import MusicPlayer from "./components/MusicPlayer.jsx";

// Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  const [prediction, setPrediction] = useState(null);
  const [emotion, setEmotion] = useState(""); // ✅ track normalized emotion string

  return (
    <Router>
      <div className="app-container">
        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <div className="main-grid horizontal-layout">
                {/* Camera Feed */}
                <div className="elegant-container camera-section">
                  <h2 className="section-title">Image Input</h2>
                  <CameraFeed onPrediction={setPrediction} />
                </div>

                {/* Emotion Section */}
                <div
                  className="elegant-container transparent-container"
                  style={{ textAlign: "center" }}
                >
                  {/* Pass callback so EmotionDisplay updates emotion */}
                  <EmotionDisplay
                    prediction={prediction}
                    onEmotionChange={setEmotion}
                  />
                </div>

                {/* Music Section */}
                <div className="elegant-container music-section">
                  {/* ✅ Pass the emotion string, not prediction object */}
                  <MusicPlayer emotion={emotion} />
                </div>
              </div>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

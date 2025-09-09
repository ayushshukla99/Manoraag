import React from "react";
import "./App.css";
import CameraFeed from "./components/CameraFeed.jsx";
import Navbar from "./components/Navbar";
import EmotionDisplay from "./components/EmotionDisplay"; 

export default function App() {
  return (
    <div className="app-container">
      {/* Navbar */}
      <Navbar />

      {/* Main Grid - now 3 columns */}
      <div className="main-grid horizontal-layout">
        
        {/* Camera Feed */}
        <div className="elegant-container camera-section">
          <h2 className="section-title">Live Camera</h2>
          <CameraFeed />
        </div>

        {/* Emotion Section */}
        <div className="elegant-container transparent-container" style={{ textAlign: "center" }}>
          <EmotionDisplay />
        </div>

        {/* Music Section */}
        <div
          className="elegant-container music-section"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2 className="section-title">Recommended Songs</h2>
            <p style={{ textAlign: "center", color: "#FFD700" }}>
              🎶 Your personalized playlists will appear here!
            </p>
          </div>

          {/* Music Player */}
          <div className="music-player">
            <div className="player-controls">
              <button>⏮️</button>
              <button>▶️/⏸️</button>
              <button>⏭️</button>
            </div>
            <div className="progress-bar">
              <div className="progress"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

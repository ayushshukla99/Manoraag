import React from "react";

export default function About() {
  return (
    <div className="as-container transparent-container">
      <h1 className="as-title">About Manoraag</h1>

      <h2 className="as-subtitle">Use Cases</h2>
      <p className="as-text">
        Manoraag is an AI-based Emotion Aware Music Recommender System designed
        to enhance your lifestyle. It detects your emotions through real-time
        camera input and recommends songs that match or uplift your mood.
      </p>
      <p className="as-text">
        This app can be integrated into smart homes, Wi-Fi–enabled environments,
        and connected devices. Imagine walking into your home after a long day,
        and the system instantly recognizes your mood and plays the perfect
        playlist without you touching a thing.
      </p>
      <p className="as-text">
        It is especially useful in productivity zones, gyms, meditation spaces,
        and even in-vehicle entertainment systems where mood-based music boosts
        performance and relaxation.
      </p>

      <div className="as-developer">
        <h2 className="as-subtitle">About the Developer</h2>
        <p>
          Developed by <strong>Ayush Shukla</strong>
          <br />
          📧 Email:{" "}
          <a href="mailto:ayushworkspace7979@gmail.com">
            ayushworkspace7979@gmail.com
          </a>
          <br />
          🔗 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/ayushshukla7979"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ayush Shukla
          </a>
        </p>
      </div>
    </div>
  );
}

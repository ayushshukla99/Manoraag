import React from "react";

export default function Settings() {
  return (
    <div className="as-container transparent-container">
      <h1 className="as-title">Settings</h1>

      <h2 className="as-subtitle">Preferences</h2>
      <p className="as-text">
        Customize your experience with subtle, premium settings.
      </p>
      <div>
        <button className="as-btn as-btn-primary">Enable Dark Mode</button>
        <button className="as-btn as-btn-secondary">Reset Preferences</button>
      </div>

      <h2 className="as-subtitle">Audio Settings</h2>
      <div>
        <button className="as-btn as-btn-primary">Enhance Bass</button>
        <button className="as-btn as-btn-secondary">Normalize Volume</button>
      </div>

      <h2 className="as-subtitle">Account</h2>
      <div>
        <button className="as-btn as-btn-primary">Manage Subscription</button>
        <button className="as-btn as-btn-secondary">Logout</button>
      </div>
    </div>
  );
}

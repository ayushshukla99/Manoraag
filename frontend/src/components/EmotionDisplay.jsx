import React, { useState, useEffect } from "react";

export default function EmotionDisplay({ prediction, onEmotionChange }) {
  const emotions = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😲", label: "Surprised" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "🤢", label: "Disgust" },
    { emoji: "😨", label: "Fear" },
  ];

  const [selected, setSelected] = useState(null); // start with nothing

  useEffect(() => {
    if (prediction && prediction.emotion) {
      const match = emotions.find(
        (emo) => emo.label.toLowerCase() === prediction.emotion.toLowerCase()
      );
      if (match) {
        setSelected(match);
        if (onEmotionChange) onEmotionChange(match.label.toLowerCase()); // 🔗 send to parent
      }
    }
  }, [prediction]);

  const reorderEmotions = () => {
    if (!selected) return emotions; // all dull if no emotion yet
    const middleIndex = Math.floor(emotions.length / 2);
    const others = emotions.filter((emo) => emo.label !== selected.label);
    return [...others.slice(0, middleIndex), selected, ...others.slice(middleIndex)];
  };

  return (
    <div className="emotion-container">
      <div className="emoji-row">
        {reorderEmotions().map((emo) => (
          <div
            key={emo.label}
            className={`emoji-wrapper ${
              selected && selected.label === emo.label ? "selected" : "dull"
            }`}
          >
            <span
              className={`emoji-item ${
                selected && selected.label === emo.label ? "selected" : "dull"
              }`}
            >
              {emo.emoji}
            </span>
            {selected && selected.label === emo.label && (
              <p className="emoji-label">{emo.label}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

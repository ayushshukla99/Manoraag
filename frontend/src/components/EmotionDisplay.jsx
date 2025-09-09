import React, { useState } from "react";

export default function EmotionDisplay() {
  const emotions = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😲", label: "Surprised" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "🤢", label: "Disgust" },
    { emoji: "😨", label: "Fear" },
  ];

  const [selected, setSelected] = useState(emotions[0]); // default Happy

  const reorderEmotions = () => {
    const middleIndex = Math.floor(emotions.length / 2); // 3
    const others = emotions.filter((emo) => emo.label !== selected.label);
    const result = [
      ...others.slice(0, middleIndex),
      selected,
      ...others.slice(middleIndex),
    ];
    return result;
  };

  return (
    <div className="emotion-container">
      

      <div className="emoji-row">
        {reorderEmotions().map((emo) => (
          <div
            key={emo.label}
            className={`emoji-wrapper ${
              selected.label === emo.label ? "selected" : ""
            }`}
            onClick={() => setSelected(emo)}
          >
            <span
              className={`emoji-item ${
                selected.label === emo.label ? "selected" : ""
              }`}
            >
              {emo.emoji}
            </span>
            {selected.label === emo.label && (
              <p className="emoji-label">{emo.label}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

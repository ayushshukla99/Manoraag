export default function EmotionDisplay() {
  // Fixed current emotion
  const currentEmotion = "😊 Happy";

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
      <div className="text-6xl">{currentEmotion.split(" ")[0]}</div>
      <div className="text-xl text-white/90">Current Emotion: {currentEmotion.split(" ")[1]}</div>
    </div>
  );
}

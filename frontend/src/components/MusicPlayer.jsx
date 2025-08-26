import { useState } from "react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(30); // sample progress
  const togglePlay = () => setPlaying(!playing);
  const nextSong = () => alert("Next song clicked"); // placeholder
  const prevSong = () => alert("Previous song clicked"); // placeholder

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
      {/* Music image */}
      <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center shadow-lg text-4xl">
        🎵
      </div>

      {/* Song title */}
      <div className="text-xl text-white/90">Now Playing: Sample Song</div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={prevSong}
          className="px-3 py-2 bg-gray-500 rounded-lg hover:bg-gray-600 text-white"
        >
          ⏮
        </button>
        <button
          onClick={togglePlay}
          className={`px-4 py-2 rounded-lg text-white ${
            playing ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button
          onClick={nextSong}
          className="px-3 py-2 bg-gray-500 rounded-lg hover:bg-gray-600 text-white"
        >
          ⏭
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mt-2">
        <div
          className="h-full bg-green-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

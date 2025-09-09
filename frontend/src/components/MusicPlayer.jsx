import { useState } from "react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  const togglePlay = () => setPlaying(!playing);
  const nextSong = () => alert("⏭ Next song clicked");
  const prevSong = () => alert("⏮ Previous song clicked");

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 bg-[#2B1B17]/80 rounded-2xl p-6 border border-[#FFD700]/20 shadow-lg">
      {/* Album Art */}
      <div className="w-28 h-28 bg-[#FFD700]/20 rounded-full flex items-center justify-center shadow-inner text-4xl">
        🎶
      </div>

      {/* Song Title */}
      <div className="text-lg font-semibold text-[#FFD700]">
        Now Playing: Sample Song - Raag Yaman
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <button onClick={prevSong} className="text-[#FFD700] text-2xl hover:scale-110">⏮</button>
        <button
          onClick={togglePlay}
          className="px-6 py-2 rounded-lg bg-[#FFD700] text-[#2B1B17] font-bold hover:bg-[#E6B800]"
        >
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button onClick={nextSong} className="text-[#FFD700] text-2xl hover:scale-110">⏭</button>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-[#4A1C14] rounded-full overflow-hidden mt-2">
        <div
          className="h-full bg-[#FFD700] transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

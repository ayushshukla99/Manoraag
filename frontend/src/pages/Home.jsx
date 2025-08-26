import CameraFeed from "../components/CameraFeed";
import EmotionDisplay from "../components/EmotionDisplay";
import MusicPlayer from "../components/MusicPlayer";

export default function Home() {
  return (
    <div className="w-full h-[calc(100vh-64px)] grid grid-cols-2 gap-6 p-8">
      {/* Left column → Camera Feed */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-2xl shadow-xl 
        p-6 border border-white/30 hover:border-purple-300/60 
        hover:shadow-purple-500/30 transition transform hover:scale-[1.02] 
        flex items-center justify-center">
        <CameraFeed />
      </div>

      {/* Right column → Emotion + Music stacked */}
      <div className="flex flex-col gap-6">
        <div className="bg-white/10 backdrop-blur-2xl rounded-2xl shadow-xl 
          p-6 border border-white/30 hover:border-purple-300/60 
          hover:shadow-purple-500/30 transition transform hover:scale-[1.02] 
          flex items-center justify-center flex-1">
          <EmotionDisplay />
        </div>

        <div className="bg-white/10 backdrop-blur-2xl rounded-2xl shadow-xl 
          p-6 border border-white/30 hover:border-purple-300/60 
          hover:shadow-purple-500/30 transition transform hover:scale-[1.02] 
          flex items-center justify-center flex-1">
          <MusicPlayer />
        </div>
      </div>
    </div>
  );
}

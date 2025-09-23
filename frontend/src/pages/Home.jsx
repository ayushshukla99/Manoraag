import CameraFeed from "../components/CameraFeed";
import EmotionDisplay from "../components/EmotionDisplay";
import MusicPlayer from "../components/MusicPlayer";

export default function Home({ prediction, setPrediction }) {
  return (
    <div className="w-full h-[calc(100vh-80px)] grid grid-cols-[40%_60%] gap-x-6 gap-y-8 p-8 bg-[#2B1B17]">
      
      {/* Left column → Camera Feed (40%) */}
      <div className="bg-gradient-to-br from-[#6E1F1F] to-[#4A1C14] 
        rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.6)] 
        p-6 border border-[#FFD700]/30 flex flex-col justify-between">
        <CameraFeed onPrediction={setPrediction} />
      </div>

      {/* Right column split into Emotion + Recommended Songs (60%) */}
      <div className="flex flex-col gap-6">
        
        {/* Emotion Section */}
        <div className="bg-gradient-to-br from-[#6E1F1F] to-[#4A1C14] 
          rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.6)] 
          p-6 border border-[#FFD700]/30 flex flex-col justify-center flex-[0.4]">
          <EmotionDisplay prediction={prediction} />
        </div>

        {/* Recommended Songs Section */}
        <div className="bg-gradient-to-br from-[#6E1F1F] to-[#4A1C14] 
          rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.6)] 
          p-6 border border-[#FFD700]/30 flex flex-col justify-center flex-1">
          <h2 className="text-xl font-bold text-[#FFD700] mb-4">Recommended Songs</h2>
          <p className="text-center text-[#FFD700]/80">🎶 Your personalized playlists will appear here!</p>
        </div>
      </div>

      {/* Bottom full-width Music Player */}
      <div className="col-span-2">
        <div className="bg-gradient-to-br from-[#6E1F1F] to-[#4A1C14] 
          rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.7)] 
          p-6 border border-[#FFD700]/30">
          <MusicPlayer />
        </div>
      </div>
    </div>
  );
}

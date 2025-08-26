import CameraFeed from "../components/CameraFeed"
import EmotionDisplay from "../components/EmotionDisplay"
import MusicPlayer from "../components/MusicPlayer"

export default function Home() {
  return (
    <div className="w-full h-[calc(100vh-64px)] grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      
      {/* Left: Camera Feed */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-white/20 flex items-center justify-center">
        <CameraFeed />
      </div>

      {/* Right: Stacked Emotion + Music */}
      <div className="flex flex-col gap-6">
        
        {/* Emotion Display */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-white/20 flex items-center justify-center h-1/2">
          <EmotionDisplay />
        </div>

        {/* Music Player */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-white/20 flex items-center justify-center h-1/2">
          <MusicPlayer />
        </div>
      </div>
    </div>
  )
}

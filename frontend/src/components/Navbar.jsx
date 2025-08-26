import { Link } from "react-router-dom";
import { Music } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full h-16 flex items-center justify-between px-8 
      bg-black/40 backdrop-blur-xl border-b border-purple-300/20 shadow-lg">
      
      {/* Logo */}
      <div className="flex items-center gap-2 text-2xl font-bold tracking-wide">
        <Music className="text-purple-300 w-7 h-7" />
        <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-400 bg-clip-text text-transparent">
          Emotune
        </span>
      </div>

      {/* Nav Links */}
      <div className="flex gap-6">
        <Link
          to="/"
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 
            text-lg font-semibold shadow-md hover:shadow-purple-500/50 
            transition transform hover:scale-105"
        >
          Home
        </Link>
        <Link
          to="/settings"
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 
            text-lg font-semibold shadow-md hover:shadow-pink-500/50 
            transition transform hover:scale-105"
        >
          Settings
        </Link>
      </div>
    </div>
  );
}

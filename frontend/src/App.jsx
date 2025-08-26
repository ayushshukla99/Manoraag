import Navbar from "./components/Navbar"
import Home from "./pages/Home"

export default function App() {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <Navbar />
      <Home />
    </div>
  )
}

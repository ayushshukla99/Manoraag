export default function Navbar() {
  return (
    <nav className="w-full p-4 bg-gray-800 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">🎵 Emotune</h1>
      <div className="space-x-4">
        <button className="hover:underline">Home</button>
        <button className="hover:underline">Settings</button>
      </div>
    </nav>
  )
}

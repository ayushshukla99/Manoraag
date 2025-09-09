export default function UploadImage() {
  const handleUpload = () => {
    alert("Upload image clicked (hook into backend).");
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6">
      <h2 className="text-xl font-semibold text-[#FFD700]">
        Photo Emotion Detection
      </h2>
      <button
        onClick={handleUpload}
        className="px-6 py-3 bg-[#FFD700] text-[#2B1B17] rounded-lg font-semibold hover:bg-[#E6B800] shadow-lg"
      >
        📤 Upload Image
      </button>
    </div>
  );
}

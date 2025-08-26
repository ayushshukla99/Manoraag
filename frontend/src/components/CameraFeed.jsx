import { useRef, useState } from "react";

export default function CameraFeed() {
  const videoRef = useRef(null);
  const [streaming, setStreaming] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setStreaming(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera permission denied or not available.");
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    videoRef.current.srcObject = null;
    setStreaming(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover rounded-xl border border-white/20"
      ></video>
      <div className="flex gap-4">
        {!streaming ? (
          <button
            onClick={startCamera}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Start Camera
          </button>
        ) : (
          <button
            onClick={stopCamera}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Stop Camera
          </button>
        )}
      </div>
    </div>
  );
}

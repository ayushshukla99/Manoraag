import React, { useRef, useState, useEffect } from "react";

export default function CameraFeed({ onPrediction }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const [activeMode, setActiveMode] = useState(null); // "upload" | "camera" | null
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isCaptured, setIsCaptured] = useState(false);
  const [message, setMessage] = useState(""); // backend response / error

  useEffect(() => {
    if (isCameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.onloadedmetadata = () => {
        videoRef.current.play().catch((err) => {
          console.error("Video play error:", err);
        });
      };
    }
  }, [isCameraOn]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setIsCameraOn(true);
      setActiveMode("camera");
    } catch (err) {
      console.error("Error accessing camera:", err);
      setMessage("Camera access denied or unavailable.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  };

  const sendToBackend = async (base64Image) => {
    try {
      const res = await fetch(base64Image);
      const blob = await res.blob();
      const file = new File([blob], "capture.png", { type: "image/png" });

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      console.log("Backend response:", result);

      if (onPrediction) onPrediction(result.prediction);

      setMessage(`✅ Emotion: ${result.prediction.emotion}`);
    } catch (err) {
      console.error("Error uploading:", err);
      setMessage("❌ Failed to connect backend.");
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        setActiveMode("upload");
        setIsCaptured(false);
        setMessage("");
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
    setActiveMode(null);
    setIsCaptured(false);
    setMessage("");
  };

  const captureImage = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL("image/png");

    setUploadedImage(imageData);
    setActiveMode("upload");
    setIsCaptured(true);
    stopCamera();

    sendToBackend(imageData);
  };

  const handleUploadClick = () => {
    if (uploadedImage) {
      sendToBackend(uploadedImage);
    }
  };

  return (
    <div className="camera-section relative w-full h-full flex flex-col items-center justify-center gap-4">
      {activeMode === "upload" && uploadedImage && (
        <div className="preview-container flex flex-col items-center gap-4">
          <img
            src={uploadedImage}
            alt="Uploaded Preview"
            className="preview-image rounded-lg shadow-lg object-contain"
          />
          <div className="preview-buttons flex gap-4">
            {!isCaptured && (
              <button onClick={handleUploadClick}>Upload</button>
            )}
            <button onClick={removeImage}>Back</button>
          </div>
          {message && (
            <p className="text-yellow-400 font-semibold">{message}</p>
          )}
        </div>
      )}

      {activeMode === "camera" && isCameraOn && (
        <div className="preview-container flex flex-col items-center gap-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="preview-video"
          />
          <div className="preview-buttons flex gap-4">
            <button onClick={captureImage}>Capture & Upload</button>
            <button
              onClick={() => {
                stopCamera();
                setActiveMode(null);
              }}
            >
              Back
            </button>
          </div>
        </div>
      )}

      {activeMode === null && (
        <>
          <div
            className="uniform-box upload-box cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            <span className="text-3xl mb-2">📁</span>
            <p className="font-semibold">Upload File</p>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileSelect}
              style={{ display: "none" }}
            />
          </div>

          <div
            className="uniform-box camera-wrapper cursor-pointer"
            onClick={startCamera}
          >
            <span className="text-3xl mb-2">📷</span>
            <p className="font-semibold">Live Camera</p>
          </div>
        </>
      )}
    </div>
  );
}

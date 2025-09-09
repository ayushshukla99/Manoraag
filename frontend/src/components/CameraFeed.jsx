import React, { useRef, useState, useEffect } from "react";

export default function CameraFeed() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const [activeMode, setActiveMode] = useState(null); // "upload" | "camera" | null
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isCaptured, setIsCaptured] = useState(false); // ⚡ NEW FLAG

  // === Attach stream when video element is mounted ===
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

  // === Start Camera ===
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setIsCameraOn(true);
      setActiveMode("camera");
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera access denied or unavailable.");
    }
  };

  // === Stop Camera ===
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
    // ⚡ FIX: removed setActiveMode(null) here so it won’t reset mode
  };

  // === File Upload ===
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        setActiveMode("upload");
        setIsCaptured(false); // file upload
      };
      reader.readAsDataURL(file);
    }
  };

  // === Remove Image ===
  const removeImage = () => {
    setUploadedImage(null);
    setActiveMode(null);
    setIsCaptured(false);
  };

  // === Capture from Camera ===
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
    setIsCaptured(true); // camera capture
    stopCamera(); // ⚡ still stops camera, but doesn’t reset mode anymore

    uploadImageToBackend(imageData);
  };

  // === Upload to Backend ===
  const uploadImageToBackend = (imageData = uploadedImage) => {
    if (!imageData) return;
    fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: imageData }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Upload success:", data);
        alert("✅ Image sent to backend!");
      })
      .catch((err) => {
        console.error("Upload error:", err);
        alert("❌ Failed to send image to backend.");
      });
  };

  return (
    <div className="camera-section relative w-full h-full flex flex-col items-center justify-center gap-4">
      {/* Upload Preview */}
      {activeMode === "upload" && uploadedImage && (
        <div className="preview-container flex flex-col items-center gap-4">
          <img
            src={uploadedImage}
            alt="Uploaded Preview"
            className="preview-image rounded-lg shadow-lg object-contain"
          />
          <div className="preview-buttons flex gap-4">
            {!isCaptured && ( // ⚡ show Upload button ONLY if not from camera
              <button onClick={() => uploadImageToBackend()}>Upload</button>
            )}
            <button onClick={removeImage}>Back</button>
          </div>
        </div>
      )}

      {/* Camera Preview */}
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
            <button onClick={() => { stopCamera(); setActiveMode(null); }}>Back</button>
          </div>
        </div>
      )}

      {/* Default Mode */}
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

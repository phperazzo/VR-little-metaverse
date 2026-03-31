import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import * as faceapi from "@vladmandic/face-api";
import { loadModels, detectFaces } from "../lib/faceApi";

interface FaceTrackerProps {
  name: string;
}

export default function FaceTracker({ name }: FaceTrackerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socketRef = useRef<Socket | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    socketRef.current = io();
    socketRef.current.emit("join", { name, type: "student" });

    const setup = async () => {
      try {
        await loadModels();
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsReady(true);
      } catch (err) {
        console.error("Setup error:", err);
        setError("Could not access camera or load models.");
      }
    };

    setup();

    return () => {
      socketRef.current?.disconnect();
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, [name]);

  useEffect(() => {
    if (!isReady || !videoRef.current || !canvasRef.current) return;

    const interval = setInterval(async () => {
      if (!videoRef.current || !canvasRef.current) return;
      const detections = await detectFaces(videoRef.current);
      
      const displaySize = {
        width: videoRef.current.videoWidth,
        height: videoRef.current.videoHeight,
      };
      
      faceapi.matchDimensions(canvasRef.current, displaySize);
      const resizedDetections = faceapi.resizeResults(detections, displaySize);
      
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, displaySize.width, displaySize.height);
        faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
      }

      if (resizedDetections.length > 0) {
        const face = resizedDetections[0].detection.box;
        // Normalize coordinates (0 to 1)
        const x = (face.x + face.width / 2) / displaySize.width;
        const y = (face.y + face.height / 2) / displaySize.height;
        const size = face.width / displaySize.width; // Use width as size proxy for depth

        socketRef.current?.emit("face-update", { x, y, size, name });
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isReady, name]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-black overflow-hidden">
      {error && <div className="text-red-500 absolute top-4">{error}</div>}
      {!isReady && !error && <div className="text-white">Loading models and camera...</div>}
      
      <div className="relative">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="rounded-lg shadow-2xl max-w-full max-h-[70vh]"
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
      
      <div className="mt-4 text-white text-center">
        <p className="text-xl font-bold">Tracking: {name}</p>
        <p className="text-sm opacity-70">Your face is being mapped to the VR scene.</p>
      </div>
    </div>
  );
}

import React, { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import "aframe";

interface Participant {
  id: string;
  name: string;
  x: number;
  y: number;
  size: number;
}

export default function VRScene() {
  const [participants, setParticipants] = useState<Record<string, Participant>>({});
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io();
    socketRef.current.emit("join", { type: "professor" });

    socketRef.current.on("participants-list", (list: Participant[]) => {
      const pMap: Record<string, Participant> = {};
      list.forEach(p => pMap[p.id] = p);
      setParticipants(pMap);
    });

    socketRef.current.on("participant-moved", (p: Participant) => {
      setParticipants(prev => ({ ...prev, [p.id]: p }));
    });

    socketRef.current.on("participant-left", (id: string) => {
      setParticipants(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  // Mapping function
  const getVRPos = (p: Participant) => {
    const x = (p.x - 0.5) * 10;
    const y = (1 - p.y) * 5;
    const z = -Math.max(1, 10 - p.size * 20); // Simple depth approximation
    return `${x} ${y} ${z}`;
  };

  const participantList = Object.values(participants);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
      <a-scene 
        embedded 
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <a-sky color="#ECECEC"></a-sky>
        <a-plane position="0 0 -4" rotation="-90 0 0" width="20" height="20" color="#7BC8A4"></a-plane>
        
        {/* Render Avatars */}
        {participantList.map((p: Participant) => (
          <a-entity key={p.id} position={getVRPos(p)}>
            {/* Avatar Head */}
            <a-sphere radius="0.5" color="#EF2D5E">
              <a-text value={p.name} align="center" position="0 0.8 0" color="black" width="4"></a-text>
            </a-sphere>
            {/* Avatar Body */}
            <a-cylinder position="0 -1 0" radius="0.3" height="1.5" color="#4CC3D9"></a-cylinder>
          </a-entity>
        ))}

        <a-entity camera position="0 1.6 0" look-controls wasd-controls></a-entity>
      </a-scene>
      
      <div className="absolute top-4 left-4 bg-white/80 p-4 rounded-lg shadow-lg z-10 pointer-events-none">
        <h2 className="text-xl font-bold">Professor View (VR)</h2>
        <p className="text-sm">Active Participants: {participantList.length}</p>
        <ul className="mt-2">
          {participantList.map((p: Participant) => (
            <li key={p.id} className="text-xs">• {p.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

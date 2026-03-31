import React, { useState } from "react";
import FaceTracker from "./components/FaceTracker";
import VRScene from "./components/VRScene";
import { Camera, Users, Monitor, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type Role = "none" | "student" | "professor";

export default function App() {
  const [role, setRole] = useState<Role>("none");
  const [name, setName] = useState("");

  const handleStart = (selectedRole: Role) => {
    if (selectedRole === "student" && !name) {
      alert("Please enter your name first.");
      return;
    }
    setRole(selectedRole);
  };

  if (role === "student") {
    return (
      <div className="w-full h-screen relative">
        <button
          onClick={() => setRole("none")}
          className="absolute top-4 right-4 z-50 bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-full backdrop-blur-md transition-all"
        >
          Exit
        </button>
        <FaceTracker name={name} />
      </div>
    );
  }

  if (role === "professor") {
    return (
      <div className="w-full h-screen relative">
        <button
          onClick={() => setRole("none")}
          className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-full backdrop-blur-md transition-all"
        >
          Exit
        </button>
        <VRScene />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full text-center space-y-12"
      >
        <header className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic skew-x-[-10deg] leading-none">
            Mini <span className="text-orange-500">Metaverse</span>
          </h1>
          <p className="text-orange-500/70 uppercase tracking-[0.2em] text-sm font-bold">
            Real-to-Virtual Mapping Experience
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Student Role */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-[#111] border border-white/10 p-8 rounded-3xl flex flex-col items-center space-y-6 hover:border-orange-500/50 transition-all group"
          >
            <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center group-hover:bg-orange-500/20 transition-all">
              <Camera className="w-10 h-10 text-orange-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase italic skew-x-[-5deg]">Student View</h3>
              <p className="text-gray-400 text-sm">
                Capture your face and map it to the virtual world in real-time.
              </p>
            </div>
            <div className="w-full space-y-4">
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-all text-center"
              />
              <button
                onClick={() => handleStart("student")}
                className="w-full bg-orange-500 hover:bg-orange-600 text-black font-black uppercase py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                Start Tracking
              </button>
            </div>
          </motion.div>

          {/* Professor Role */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-[#111] border border-white/10 p-8 rounded-3xl flex flex-col items-center space-y-6 hover:border-blue-500/50 transition-all group"
          >
            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
              <Monitor className="w-10 h-10 text-blue-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase italic skew-x-[-5deg]">Professor View</h3>
              <p className="text-gray-400 text-sm">
                Enter the VR environment and see all students as virtual avatars.
              </p>
            </div>
            <div className="w-full mt-auto">
              <button
                onClick={() => handleStart("professor")}
                className="w-full bg-blue-500 hover:bg-blue-600 text-black font-black uppercase py-4 rounded-xl flex items-center justify-center gap-2 transition-all mt-12"
              >
                <Users className="w-5 h-5" />
                Enter VR Scene
              </button>
            </div>
          </motion.div>
        </div>

        <footer className="pt-12 border-t border-white/5 text-gray-600 text-xs uppercase tracking-widest flex justify-between items-center">
          <span>Nova Roma University</span>
          <span>AR/VR/CV Project Base</span>
          <span>2026</span>
        </footer>
      </motion.div>
    </div>
  );
}

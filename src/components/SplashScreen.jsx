import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      // Wait for exit animation to complete before calling onComplete
      setTimeout(onComplete, 800);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] overflow-hidden"
        >
          {/* Futuristic Background Gradients */}
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-blue-600/10 blur-[130px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

          {/* Animated Particles */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Glowing Animated Globe */}
          <div className="relative flex items-center justify-center w-64 h-64 mb-8">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute w-48 h-48 rounded-full border border-emerald-500/30 bg-emerald-500/5 shadow-[0_0_50px_rgba(16,185,129,0.15)] flex items-center justify-center"
            >
              {/* Outer spinning ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-blue-500/40"
              />
              {/* Core Globe SVG with rotating grid */}
              <svg
                viewBox="0 0 100 100"
                className="w-32 h-32 text-emerald-400 opacity-80"
              >
                {/* Globe Latitude/Longitude lines */}
                <motion.path
                  d="M 10 50 A 40 40 0 0 0 90 50 A 40 40 0 0 0 10 50 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  animate={{ strokeDashoffset: [0, 100] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <path d="M 50 10 L 50 90 M 10 50 L 90 50" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                {/* Rotating horizontal curve */}
                <motion.ellipse
                  cx="50" cy="50" rx="40" ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  animate={{ ry: [15, 0, 15] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Rotating vertical curve */}
                <motion.ellipse
                  cx="50" cy="50" rx="15" ry="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  animate={{ rx: [15, 0, 15] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}
                />
              </svg>
            </motion.div>
            
            {/* Pulsing ring aura */}
            <div className="absolute w-56 h-56 rounded-full border border-emerald-500/20 animate-ping opacity-25"></div>
          </div>

          {/* Staggered text fade in */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center z-10"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider font-display mb-2">
              WELCOME TO
            </h1>
            <h2 className="text-4xl md:text-5xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              AI TRANSLATOR PRO
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

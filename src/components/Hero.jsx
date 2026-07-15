import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BookOpen, Globe } from 'lucide-react';

export default function Hero({ onStartTranslating, onExploreFeatures, darkMode }) {
  // Languages for floating bubbles around the globe
  const languages = [
    { name: 'English', color: 'from-blue-400 to-indigo-500', delay: 0, x: -140, y: -80, scale: 1 },
    { name: 'Kannada', color: 'from-amber-400 to-red-500', delay: 1, x: 130, y: -90, scale: 0.95 },
    { name: 'Hindi', color: 'from-orange-400 to-amber-500', delay: 2, x: -150, y: 80, scale: 1.05 },
    { name: 'Japanese', color: 'from-red-400 to-rose-600', delay: 3, x: 140, y: 70, scale: 0.9 },
    { name: 'Spanish', color: 'from-yellow-400 to-orange-500', delay: 4, x: 0, y: -160, scale: 1.1 },
    { name: 'French', color: 'from-cyan-400 to-blue-600', delay: 0.5, x: -90, y: -180, scale: 0.85 },
    { name: 'German', color: 'from-amber-500 to-yellow-600', delay: 1.5, x: 90, y: -180, scale: 0.9 },
    { name: 'Chinese', color: 'from-red-500 to-rose-700', delay: 2.5, x: 0, y: 160, scale: 1.1 },
    { name: 'Arabic', color: 'from-emerald-400 to-teal-600', delay: 3.5, x: -120, y: 0, scale: 0.95 }
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden px-4 md:px-8">
      {/* Background Neon Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full animate-bg-glow" />
        <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] bg-purple-600/10 blur-[140px] rounded-full animate-bg-glow" style={{ animationDelay: '-4s' }} />
        <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full animate-bg-glow" style={{ animationDelay: '-8s' }} />
      </div>

      {/* Floating Particles in Hero section */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 2 === 0 ? 'bg-emerald-400' : 'bg-blue-400'}`}
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.7, 0.1],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border mb-6 ${
              darkMode 
                ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700'
            }`}
          >
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span className="text-xs font-bold uppercase tracking-wider">Next-Gen AI Translation</span>
          </motion.div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 font-display leading-[1.1]">
            <span className={darkMode ? 'text-white' : 'text-gray-900'}>🌍 AI Translator </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              Pro
            </span>
          </h1>

          {/* Subtitle */}
          <p className={`text-base sm:text-lg mb-8 max-w-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Translate instantly between more than 100 languages using state-of-the-art Artificial Intelligence. Experience lightning-fast, ultra-accurate translation with voice inputs, OCR document parsing, and speech synthesizers.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            {/* Start Translating */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(16, 185, 129, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onStartTranslating}
              className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-blue-600 text-white font-bold tracking-wide shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <span>✨ Start Translating</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Explore Features */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreFeatures}
              className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl border transition-all cursor-pointer font-bold ${
                darkMode 
                  ? 'bg-navy-light/30 border-white/10 hover:border-emerald-500/30 text-white hover:bg-navy-light/60' 
                  : 'bg-white/80 border-black/10 hover:border-emerald-500/50 text-gray-800 hover:bg-white'
              }`}
            >
              <BookOpen className="w-4.5 h-4.5 text-emerald-400" />
              <span>Explore Features</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side 3D Globe and Floating Bubbles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-6 flex items-center justify-center min-h-[400px] md:min-h-[500px] relative mt-8 lg:mt-0"
        >
          {/* Parallax Orbital Area */}
          <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center">
            
            {/* Globe Shell */}
            <div className={`absolute w-64 h-64 md:w-80 md:h-80 rounded-full border flex items-center justify-center opacity-70 animate-spin-slow ${
              darkMode ? 'border-emerald-500/10 bg-emerald-500/5' : 'border-emerald-500/20 bg-emerald-500/10'
            }`}>
              {/* Internal glowing rings */}
              <div className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-blue-500/20" />
              <div className="absolute w-[80%] h-[80%] rounded-full border border-dotted border-purple-500/35" />
              
              {/* Grid drawing */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-400/30">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <ellipse cx="50" cy="50" rx="45" ry="24" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <ellipse cx="50" cy="50" rx="12" ry="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <ellipse cx="50" cy="50" rx="24" ry="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Glowing Globe Center core */}
            <div className="absolute w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-tr from-emerald-500/15 via-blue-500/10 to-purple-500/20 blur-[20px]" />
            <div className={`absolute w-36 h-36 md:w-48 md:h-48 rounded-full border flex items-center justify-center shadow-[inset_0_0_30px_rgba(16,185,129,0.2)] ${
              darkMode ? 'border-emerald-500/20 bg-[#070b16]' : 'border-emerald-500/30 bg-white/70'
            }`}>
              <Globe className="w-16 h-16 md:w-20 md:h-20 text-emerald-400 animate-pulse" />
            </div>

            {/* Floating Language Bubbles */}
            {languages.map((lang, idx) => (
              <motion.div
                key={idx}
                className={`absolute px-3 py-1.5 md:px-4 md:py-2 rounded-2xl shadow-lg border text-xs font-bold text-white bg-gradient-to-r ${lang.color} flex items-center space-x-1.5`}
                style={{
                  zIndex: 20 + idx,
                }}
                initial={{ 
                  x: lang.x * 0.7, 
                  y: lang.y * 0.7,
                  opacity: 0,
                  scale: 0.8
                }}
                animate={{
                  x: [
                    lang.x,
                    lang.x + Math.sin(idx + 1) * 20,
                    lang.x - Math.cos(idx + 1) * 15,
                    lang.x
                  ],
                  y: [
                    lang.y,
                    lang.y - Math.cos(idx + 1) * 20,
                    lang.y + Math.sin(idx + 1) * 15,
                    lang.y
                  ],
                  opacity: 1,
                  scale: lang.scale
                }}
                transition={{
                  duration: 8 + (idx % 3) * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: lang.delay
                }}
                whileHover={{ scale: 1.15, zIndex: 100 }}
              >
                <span className="text-[14px]">🌍</span>
                <span className="font-sans tracking-wide">{lang.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

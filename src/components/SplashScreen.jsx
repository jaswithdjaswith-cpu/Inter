import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';

const WORDS = ['Hello', 'Hola', 'Bonjour', 'こんにちは', 'مرحبا', 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ'];

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIdx(i => (i + 1) % WORDS.length);
    }, 420);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setVisible(false);
      setTimeout(onComplete, 700);
    }, 2600);

    return () => { clearInterval(interval); clearTimeout(timer); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'var(--color-surface-900)' }}
        >
          {/* Ambient blobs */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-emerald-500/10 blur-[120px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />

          {/* Globe */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-10"
          >
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="absolute inset-0 -m-6 rounded-full border border-dashed border-[#00d68f]/20"
            />
            {/* Glow */}
            <div className="absolute inset-0 -m-2 rounded-full bg-[#00d68f]/10 blur-[20px]" />
            {/* Core */}
            <div className="relative w-24 h-24 rounded-full bg-[#070c1a] border border-[#00d68f]/20 flex items-center justify-center shadow-[0_0_60px_rgba(0,214,143,0.2)]">
              <Globe className="w-11 h-11 text-[#00d68f] animate-pulse-slow" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-center"
          >
            {/* Cycling greeting */}
            <AnimatePresence mode="wait">
              <motion.p
                key={wordIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="text-2xl font-bold font-display text-[#00d68f] mb-3 h-8"
              >
                {WORDS[wordIdx]}
              </motion.p>
            </AnimatePresence>

            <h1 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-1">
              AI Translator <span className="text-[#00d68f]">Pro</span>
            </h1>
            <p className="text-sm text-[#4a5a7a] font-medium mt-2 uppercase tracking-[0.2em]">
              Neural Translation Engine
            </p>

            {/* Loading bar */}
            <motion.div
              className="mt-8 mx-auto h-0.5 rounded-full overflow-hidden"
              style={{ width: '160px', background: 'rgba(255,255,255,0.06)' }}
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.4, ease: 'easeInOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#00d68f] via-[#3b82f6] to-[#8b5cf6]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

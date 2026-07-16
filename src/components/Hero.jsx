import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Zap, Globe } from 'lucide-react';

const FLOAT_LANGS = [
  { name: 'English',  flag: '🇺🇸', color: '#3b82f6', x: -150, y: -75  },
  { name: 'Kannada',  flag: '🇮🇳', color: '#f59e0b', x:  150, y: -85  },
  { name: 'Hindi',    flag: '🇮🇳', color: '#ef4444', x: -155, y:  75  },
  { name: 'Japanese', flag: '🇯🇵', color: '#ec4899', x:  145, y:  72  },
  { name: 'Spanish',  flag: '🇪🇸', color: '#f97316', x:    0, y: -165 },
  { name: 'French',   flag: '🇫🇷', color: '#06b6d4', x:  -95, y: -180 },
  { name: 'German',   flag: '🇩🇪', color: '#eab308', x:   95, y: -180 },
  { name: 'Chinese',  flag: '🇨🇳', color: '#dc2626', x:    0, y:  168 },
  { name: 'Arabic',   flag: '🇸🇦', color: '#10b981', x: -125, y:    2 },
];

const STATS = [
  { value: '100+',   label: 'Languages' },
  { value: '<0.4s',  label: 'Avg Latency' },
  { value: 'Free',   label: 'Always' },
];

export default function Hero({ onStartTranslating, onExploreFeatures, darkMode }) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 md:px-8 overflow-hidden">
      
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] right-[8%] w-[500px] h-[500px] rounded-full bg-emerald-500/[0.07] blur-[150px] animate-bg-glow" />
        <div className="absolute bottom-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-violet-600/[0.07] blur-[150px] animate-bg-glow" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full bg-blue-500/[0.05] blur-[120px] animate-bg-glow" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Faint grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* ── Left: Copy ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="section-label mb-7"
          >
            <Sparkles className="w-3 h-3" />
            <span>Neural AI Translation Engine</span>
          </motion.div>

          {/* H1 */}
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter font-display leading-[1.0] mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Break Every<br />
            <span className="shimmer-text">Language</span><br />
            Barrier.
          </h1>

          {/* Subtitle */}
          <p className={`text-lg leading-relaxed mb-8 max-w-[480px] ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
            Translate instantly across <strong className={darkMode ? 'text-white font-semibold' : 'text-gray-800 font-semibold'}>100+ languages</strong> with voice input, OCR image scanning, file translation, and neural speech synthesis — all in one premium dashboard.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-4 mb-9">
            {[
              { icon: ShieldCheck, text: 'Private & Secure' },
              { icon: Zap,         text: 'Real-Time AI' },
              { icon: Globe,       text: '100+ Languages' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className={`flex items-center gap-1.5 text-xs font-semibold ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
                <Icon className="w-3.5 h-3.5 text-[#00d68f]" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStartTranslating}
              className="btn-primary group"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Translating</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreFeatures}
              className={`btn-secondary ${!darkMode ? '!bg-white !border-black/10 !text-gray-700 hover:!border-emerald-400/50 hover:!text-emerald-700' : ''}`}
            >
              Explore Features
            </motion.button>
          </div>

          {/* Stats strip */}
          <div className={`mt-12 flex items-center divide-x ${darkMode ? 'divide-white/[0.08]' : 'divide-black/[0.08]'}`}>
            {STATS.map(({ value, label }) => (
              <div key={label} className="px-5 first:pl-0 last:pr-0 text-center sm:text-left">
                <p className={`text-2xl font-black font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>{value}</p>
                <p className={`text-[11px] font-semibold uppercase tracking-wider ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: Globe Orb ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center min-h-[420px] lg:min-h-[520px] mt-8 lg:mt-0"
        >
          {/* Outer ambient glow */}
          <div className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-emerald-500/10 via-blue-500/8 to-violet-500/10 blur-[50px]" />

          {/* Orbit rings */}
          <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px] flex items-center justify-center">

            {/* Outer orbit ring — slow spin */}
            <div className={`absolute w-full h-full rounded-full border border-dashed animate-spin-slow ${darkMode ? 'border-white/[0.06]' : 'border-black/[0.05]'}`} />

            {/* Middle orbit ring — reverse spin */}
            <div className={`absolute w-[80%] h-[80%] rounded-full border animate-spin-reverse ${darkMode ? 'border-[#00d68f]/10' : 'border-emerald-400/20'}`} />

            {/* Inner ring */}
            <div className={`absolute w-[62%] h-[62%] rounded-full border border-dashed ${darkMode ? 'border-blue-500/15' : 'border-blue-400/20'}`} />

            {/* Globe center */}
            <div className={`relative w-[140px] h-[140px] md:w-[165px] md:h-[165px] rounded-full flex items-center justify-center border shadow-2xl ${
              darkMode
                ? 'bg-[#070c1a] border-white/[0.08] shadow-[0_0_60px_rgba(0,214,143,0.15),inset_0_0_30px_rgba(0,214,143,0.05)]'
                : 'bg-white border-black/[0.07] shadow-[0_0_60px_rgba(0,214,143,0.12)]'
            }`}>
              {/* Grid SVG */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-emerald-400/20 rounded-full overflow-hidden">
                <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
                <ellipse cx="50" cy="50" rx="48" ry="14" fill="none" stroke="currentColor" strokeWidth="0.4" />
                <ellipse cx="50" cy="50" rx="48" ry="28" fill="none" stroke="currentColor" strokeWidth="0.4" />
                <ellipse cx="50" cy="50" rx="14" ry="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
                <ellipse cx="50" cy="50" rx="28" ry="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
                <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.4" />
                <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeWidth="0.4" />
              </svg>
              <Globe className="w-14 h-14 md:w-16 md:h-16 text-[#00d68f] relative z-10 animate-pulse-slow" />
            </div>

            {/* Floating language bubbles */}
            {FLOAT_LANGS.map((lang, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: lang.x * 0.6, y: lang.y * 0.6, scale: 0.7 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [lang.x, lang.x + Math.sin(i) * 14, lang.x - Math.cos(i) * 10, lang.x],
                  y: [lang.y, lang.y - Math.cos(i) * 14, lang.y + Math.sin(i) * 10, lang.y],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: i * 0.12 },
                  scale:   { duration: 0.6, delay: i * 0.12 },
                  x: { duration: 8 + (i % 3) * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
                  y: { duration: 8 + (i % 3) * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
                }}
                whileHover={{ scale: 1.15, zIndex: 50 }}
                className="absolute flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-bold text-white cursor-default"
                style={{
                  background: `linear-gradient(135deg, ${lang.color}22, ${lang.color}44)`,
                  borderColor: `${lang.color}44`,
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <span className="text-sm">{lang.flag}</span>
                <span style={{ color: lang.color }} className="text-[11px] font-bold">{lang.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

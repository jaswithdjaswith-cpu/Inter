import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Mic, Volume2, ScanSearch, History, Star, ArrowUpRight } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant Translation',
    description: 'Translate text in real-time using advanced neural translation engines. Lightning-fast results with near-zero latency.',
    accent: '#00d68f',
    gradient: 'from-emerald-400/20 to-teal-400/10',
    num: '01',
  },
  {
    icon: Mic,
    title: 'Voice Recognition',
    description: 'Speak naturally in your native language. Our system listens and transcribes with high precision using the Web Speech API.',
    accent: '#3b82f6',
    gradient: 'from-blue-400/20 to-indigo-400/10',
    num: '02',
  },
  {
    icon: Volume2,
    title: 'Neural Text-to-Speech',
    description: 'Hear crystal-clear pronunciations of your translated phrases with natural-sounding speech synthesis in any language.',
    accent: '#8b5cf6',
    gradient: 'from-violet-400/20 to-purple-400/10',
    num: '03',
  },
  {
    icon: ScanSearch,
    title: 'Auto Language Detect',
    description: 'Simply paste or type your text. The intelligent neural network auto-identifies the source language instantly — no manual selection needed.',
    accent: '#06b6d4',
    gradient: 'from-cyan-400/20 to-teal-400/10',
    num: '04',
  },
  {
    icon: History,
    title: 'Translation History',
    description: 'Access and manage your full translation archive. Stores your last 20 queries locally and privately — no cloud required.',
    accent: '#f59e0b',
    gradient: 'from-amber-400/20 to-orange-400/10',
    num: '05',
  },
  {
    icon: Star,
    title: 'Pinned Languages',
    description: 'Pin your most-used language pairs as one-click shortcuts so you can switch between them in an instant.',
    accent: '#ec4899',
    gradient: 'from-pink-400/20 to-rose-400/10',
    num: '06',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export default function Features({ darkMode }) {
  return (
    <section id="features-section" className="py-28 px-4 md:px-8 relative overflow-hidden">
      {/* Ambient blob */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-5"
          >
            <span className="section-label">Platform Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`text-4xl md:text-5xl font-black font-display tracking-tight leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            Everything you need to{' '}
            <span className="text-gradient">translate smarter</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`mt-5 text-base max-w-xl mx-auto leading-relaxed ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}
          >
            A professional-grade translation suite with voice, OCR, file processing, and analytics — all in one premium interface.
          </motion.p>
        </div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.num}
                variants={cardVariants}
                className={`group relative p-7 rounded-2xl border overflow-hidden flex flex-col ${
                  darkMode ? 'glass-card' : 'glass-card-light'
                }`}
              >
                {/* Number watermark */}
                <span
                  className="absolute top-4 right-5 text-[48px] font-black font-display leading-none select-none pointer-events-none"
                  style={{ color: `${f.accent}10` }}
                >
                  {f.num}
                </span>

                {/* Gradient blob on hover */}
                <div
                  className={`absolute -top-10 -left-10 w-40 h-40 rounded-full bg-gradient-to-br ${f.gradient} blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${f.accent}22, ${f.accent}10)`,
                    border: `1px solid ${f.accent}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: f.accent }} />
                </div>

                {/* Text */}
                <h3 className={`text-base font-bold font-display mb-2.5 flex-grow-0 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {f.title}
                </h3>
                <p className={`text-sm leading-relaxed flex-grow ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
                  {f.description}
                </p>

                {/* Arrow — visible on hover */}
                <div
                  className="mt-5 flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: f.accent }}
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

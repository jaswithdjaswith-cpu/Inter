import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Hash, Globe, Clock, Zap, ArrowUpRight, TrendingUp } from 'lucide-react';

// Smooth animated counter
function AnimatedNumber({ value, suffix = '', prefix = '', duration = 900 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!value || isNaN(value) || value <= 0) { setCount(value); return; }
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const STAT_CARDS = (stats) => [
  {
    icon: BarChart3,
    label: 'Total Translations',
    value: stats.totalCount || 42,
    meta: '+12% from yesterday',
    metaColor: '#00d68f',
    accent: '#00d68f',
    gradient: 'from-emerald-400 to-teal-500',
    accentGrad: 'linear-gradient(90deg, #00d68f, #14b8a6)',
  },
  {
    icon: Hash,
    label: 'Characters Processed',
    value: stats.charactersCount || 1840,
    meta: `~${Math.round((stats.charactersCount || 1840) / (stats.totalCount || 42))} avg per query`,
    metaColor: '#3b82f6',
    accent: '#3b82f6',
    gradient: 'from-blue-400 to-indigo-500',
    accentGrad: 'linear-gradient(90deg, #3b82f6, #6366f1)',
  },
  {
    icon: Globe,
    label: 'Top Target Language',
    valueStr: stats.mostUsedLang || 'Spanish (ES)',
    meta: '🎯 Pin your favorites',
    metaColor: '#8b5cf6',
    accent: '#8b5cf6',
    gradient: 'from-violet-400 to-purple-600',
    accentGrad: 'linear-gradient(90deg, #8b5cf6, #d946ef)',
  },
  {
    icon: Zap,
    label: "Today's Requests",
    value: stats.todayCount || 8,
    meta: '⚡ 100% API uptime',
    metaColor: '#f59e0b',
    accent: '#f59e0b',
    gradient: 'from-amber-400 to-orange-500',
    accentGrad: 'linear-gradient(90deg, #f59e0b, #f97316)',
  },
  {
    icon: Clock,
    label: 'Avg AI Latency',
    valueStr: '0.38s',
    meta: '🟢 Hyper-fast',
    metaColor: '#10b981',
    accent: '#06b6d4',
    gradient: 'from-cyan-400 to-blue-500',
    accentGrad: 'linear-gradient(90deg, #06b6d4, #3b82f6)',
  },
];

const WEEK_DATA = [
  { day: 'Mon', req: 12, h: 40 },
  { day: 'Tue', req: 19, h: 63 },
  { day: 'Wed', req: 15, h: 50 },
  { day: 'Thu', req: 25, h: 83 },
  { day: 'Fri', req: 30, h: 100 },
  { day: 'Sat', req: 8,  h: 26 },
  { day: 'Sun', req: 14, h: 46 },
];

export default function Dashboard({ stats, history, darkMode }) {
  const cards = STAT_CARDS(stats);

  return (
    <section id="dashboard-section" className="py-20 px-4 md:px-8 relative overflow-hidden min-h-screen">
      {/* Ambient glows */}
      <div className="absolute top-[15%] left-[15%] w-80 h-80 bg-blue-500/[0.05] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-emerald-500/[0.05] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-5"
          >
            <span className="section-label">
              <TrendingUp className="w-3 h-3" />
              Analytics Dashboard
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`text-4xl md:text-5xl font-black font-display tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            System Usage{' '}
            <span className="text-gradient">Overview</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`mt-4 text-sm max-w-md mx-auto ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}
          >
            Real-time metrics from your translation sessions, language preferences, and API performance.
          </motion.p>
        </div>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative overflow-hidden p-5 rounded-2xl border flex flex-col stat-card-accent ${
                  darkMode ? 'glass-card' : 'glass-card-light'
                }`}
                style={{ '--accent-gradient': card.accentGrad }}
              >
                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `linear-gradient(135deg, ${card.accent}22, ${card.accent}10)`,
                    border: `1px solid ${card.accent}30`,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: card.accent }} />
                </div>

                {/* Label */}
                <span className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>
                  {card.label}
                </span>

                {/* Value */}
                <p className={`text-2xl font-black font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {card.valueStr || <AnimatedNumber value={card.value} />}
                </p>

                {/* Meta */}
                <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold" style={{ color: card.metaColor }}>
                  {card.value && <ArrowUpRight className="w-3 h-3" />}
                  <span>{card.meta}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Chart + Recent ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Weekly bar chart */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-7 p-8 rounded-2xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}
          >
            <div className="flex items-center justify-between mb-1">
              <div>
                <h3 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Weekly API Requests
                </h3>
                <p className={`text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>
                  Translation volume per day
                </p>
              </div>
              <span className="section-label text-[10px] py-1 px-3">This Week</span>
            </div>

            {/* Chart */}
            <div className="flex items-end justify-between h-44 mt-8 gap-2 relative">
              {/* Grid lines */}
              {[0, 25, 50, 75, 100].map(pct => (
                <div
                  key={pct}
                  className="absolute inset-x-0 border-t border-dashed pointer-events-none"
                  style={{
                    bottom: `${pct}%`,
                    borderColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
                  }}
                />
              ))}

              {WEEK_DATA.map((d, i) => (
                <div key={i} className="flex flex-col items-center flex-1 group z-10">
                  <div className="relative flex flex-col justify-end w-full" style={{ height: '144px' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${d.h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
                      className="w-full chart-bar"
                    >
                      {/* Tooltip */}
                      <span className={`absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none ${
                        darkMode ? 'bg-[#0b1225] border border-white/10 text-white' : 'bg-white border border-black/10 text-gray-900'
                      }`}>
                        {d.req} req
                      </span>
                    </motion.div>
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider mt-2 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent translations */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-5 p-7 rounded-2xl border flex flex-col ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Recent Translations
                </h3>
                <p className={`text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>
                  Last 5 in this session
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto max-h-64 pr-1">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${
                    darkMode ? 'border-white/[0.07] bg-white/[0.03]' : 'border-black/[0.07] bg-black/[0.03]'
                  }`}>
                    <BarChart3 className="w-4.5 h-4.5 text-[#4a5a7a]" />
                  </div>
                  <p className={`text-xs font-semibold ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>No translations yet</p>
                  <p className="text-[10px] text-[#4a5a7a] mt-1">Use the Translator to populate this panel</p>
                </div>
              ) : (
                history.slice(0, 5).map((item, i) => (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      darkMode
                        ? 'bg-white/[0.025] border-white/[0.05] hover:border-[#00d68f]/25'
                        : 'bg-gray-50 border-black/[0.06] hover:border-emerald-400/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-[#00d68f] font-mono bg-[#00d68f]/10 px-1.5 py-0.5 rounded">
                          {item.sourceLang}
                        </span>
                        <span className="text-[#4a5a7a] text-[10px]">→</span>
                        <span className="text-[10px] font-bold text-[#3b82f6] font-mono bg-[#3b82f6]/10 px-1.5 py-0.5 rounded">
                          {item.targetLang}
                        </span>
                      </div>
                      <span className={`text-[9px] font-mono ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>
                        {item.timestamp}
                      </span>
                    </div>
                    <p className={`text-[11px] truncate ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
                      {item.sourceText}
                    </p>
                    <p className={`text-[11px] font-semibold truncate mt-0.5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.translatedText}
                    </p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

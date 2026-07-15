import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, Hash, Globe, Clock, Zap, Star, FileText, Sparkles, 
  ArrowUpRight, RefreshCcw
} from 'lucide-react';

// Animated Number Component for Rollup effects
function AnimatedNumber({ value, suffix = '', duration = 1000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isNaN(value) || value <= 0) {
      setCount(value);
      return;
    }
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Dashboard({ stats, history, darkMode }) {
  // Mock Weekly usage analytics data
  const weekData = [
    { day: 'Mon', requests: 12, height: '40%' },
    { day: 'Tue', requests: 19, height: '65%' },
    { day: 'Wed', requests: 15, height: '50%' },
    { day: 'Thu', requests: 25, height: '85%' },
    { day: 'Fri', requests: 30, height: '100%' },
    { day: 'Sat', requests: 8, height: '25%' },
    { day: 'Sun', requests: stats.totalCount || 5, height: '35%' }
  ];

  return (
    <section id="dashboard-section" className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Glow Blur Circles */}
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-emerald-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3">AI PRO ANALYTICS</p>
          <h2 className={`text-3xl md:text-4xl font-extrabold font-display ${darkMode ? 'text-white' : 'text-gray-950'}`}>
            System Usage <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Dashboard</span>
          </h2>
          <div className="h-1 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          
          {/* Card 1: Total count */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-6 rounded-2xl border flex flex-col items-start ${
              darkMode ? 'glass-card' : 'glass-card-light'
            }`}
          >
            <div className="p-3 rounded-xl bg-gradient-to-tr from-emerald-400 to-emerald-600 text-white shadow-md mb-4">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Translations</span>
            <h3 className={`text-3xl font-black font-display mt-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <AnimatedNumber value={stats.totalCount || 42} />
            </h3>
            <span className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +12% from yesterday
            </span>
          </motion.div>

          {/* Card 2: Characters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`p-6 rounded-2xl border flex flex-col items-start ${
              darkMode ? 'glass-card' : 'glass-card-light'
            }`}
          >
            <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-400 to-indigo-600 text-white shadow-md mb-4">
              <Hash className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Characters Processed</span>
            <h3 className={`text-3xl font-black font-display mt-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <AnimatedNumber value={stats.charactersCount || 1840} />
            </h3>
            <span className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> Average {Math.round(stats.charactersCount / (stats.totalCount || 1) || 45)} chars
            </span>
          </motion.div>

          {/* Card 3: Most Used language */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`p-6 rounded-2xl border flex flex-col items-start ${
              darkMode ? 'glass-card' : 'glass-card-light'
            }`}
          >
            <div className="p-3 rounded-xl bg-gradient-to-tr from-purple-400 to-pink-600 text-white shadow-md mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Top Target Language</span>
            <h3 className={`text-xl font-black font-display mt-3 truncate w-full ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {stats.mostUsedLang || 'Spanish (es)'}
            </h3>
            <span className="text-[10px] font-bold text-blue-400 mt-3 flex items-center">
              🎯 Pin enabled pairs
            </span>
          </motion.div>

          {/* Card 4: Today's character usage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className={`p-6 rounded-2xl border flex flex-col items-start ${
              darkMode ? 'glass-card' : 'glass-card-light'
            }`}
          >
            <div className="p-3 rounded-xl bg-gradient-to-tr from-yellow-400 to-amber-600 text-white shadow-md mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Today's Requests</span>
            <h3 className={`text-3xl font-black font-display mt-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <AnimatedNumber value={stats.todayCount || 8} />
            </h3>
            <span className="text-[10px] font-bold text-purple-400 mt-2 flex items-center">
              ⚡ 100% API uptime
            </span>
          </motion.div>

          {/* Card 5: Avg Translation time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className={`p-6 rounded-2xl border flex flex-col items-start ${
              darkMode ? 'glass-card' : 'glass-card-light'
            }`}
          >
            <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 text-white shadow-md mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Average AI Latency</span>
            <h3 className={`text-3xl font-black font-display mt-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              0.38<span className="text-base font-semibold">s</span>
            </h3>
            <span className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center font-sans">
              🟢 Hyper-fast response
            </span>
          </motion.div>

        </div>

        {/* Analytics Section: Weekly Usage & Recent translations side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Weekly usage chart panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-7 p-8 rounded-3xl border flex flex-col justify-between ${
              darkMode ? 'glass-panel' : 'glass-panel-light'
            }`}
          >
            <div>
              <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-gray-950'}`}>Weekly Network Requests</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-8">AI Translator API volume (requests per day)</p>
            </div>

            {/* Custom CSS Flex Bar Chart */}
            <div className="flex items-end justify-between h-48 px-2 md:px-6 relative">
              {/* Background horizontal lines */}
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/10" />
              <div className="absolute inset-x-0 bottom-[25%] h-[1px] bg-white/5" />
              <div className="absolute inset-x-0 bottom-[50%] h-[1px] bg-white/5" />
              <div className="absolute inset-x-0 bottom-[75%] h-[1px] bg-white/5" />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/5" />

              {weekData.map((data, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 group z-10">
                  <div className="relative w-7 md:w-9 flex flex-col justify-end h-36">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: data.height }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.05 }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-emerald-500/80 to-blue-500 relative group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
                    >
                      {/* Tooltip on Hover */}
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-800 text-[10px] font-bold text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        {data.requests} req
                      </span>
                    </motion.div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-3">{data.day}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Translations panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-5 p-8 rounded-3xl border flex flex-col justify-between ${
              darkMode ? 'glass-panel' : 'glass-panel-light'
            }`}
          >
            <div>
              <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-gray-950'}`}>Recent Transactions</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-6">Last 5 logs in this sandbox session</p>
            </div>

            {/* List */}
            <div className="flex-1 space-y-4 max-h-64 overflow-y-auto pr-1">
              {history.length === 0 ? (
                <div className="text-center py-12 text-gray-500 flex flex-col items-center justify-center h-full">
                  <span className="text-2xl mb-1">📝</span>
                  <p className="text-xs font-bold">No translations indexed</p>
                </div>
              ) : (
                history.slice(0, 5).map((item) => (
                  <div key={item.id} className={`p-3.5 rounded-xl border flex flex-col space-y-1 text-left ${
                    darkMode ? 'bg-navy-light/20 border-white/5' : 'bg-gray-50 border-black/10'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-emerald-400">{item.sourceLang} ➡️ {item.targetLang}</span>
                      <span className="text-[9px] text-gray-500 uppercase tracking-wider">{item.timestamp}</span>
                    </div>
                    <p className={`text-xs font-sans line-clamp-1 truncate ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.sourceText}</p>
                    <p className={`text-xs font-sans font-bold line-clamp-1 truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.translatedText}</p>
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

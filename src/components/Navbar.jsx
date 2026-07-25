import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sun, Moon, History, Menu, X } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, darkMode, toggleDarkMode, toggleHistory, historyCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const menuItems = [
    { id: 'home',       label: 'Home',       target: 'top' },
    { id: 'translator', label: 'Translator', target: 'translator-workspace' },
    { id: 'features',   label: 'Features',   target: 'features-section' },
  ];

  const handleItemClick = (item) => {
    setActiveTab(item.id);
    if (item.target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const elem = document.getElementById(item.target);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: item.id === 'translator' ? 'center' : 'start' });
      }
    }
  };

  const navBg = darkMode
    ? scrolled
      ? 'bg-[#070c1a]/90 border-white/[0.07] shadow-2xl shadow-black/40'
      : 'bg-[#070c1a]/70 border-white/[0.06]'
    : scrolled
      ? 'bg-white/90 border-black/[0.08] shadow-xl shadow-black/10'
      : 'bg-white/70 border-black/[0.06]';

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 pb-2 md:px-8">
      <div className={`mx-auto max-w-7xl rounded-2xl backdrop-blur-xl border transition-all duration-300 ${navBg} px-5 py-2.5 flex items-center justify-between`}>

        {/* ── Logo ── */}
        <button
          onClick={() => handleItemClick({ id: 'home', target: 'top' })}
          className="flex items-center gap-3 group shrink-0"
        >
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00d68f] to-[#3b82f6] flex items-center justify-center shadow-lg shadow-emerald-500/30"
          >
            <Globe className="w-4.5 h-4.5 text-white" />
          </motion.div>
          <div className="text-left leading-none">
            <p className={`text-[15px] font-bold tracking-tight font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              AI Translator <span className="text-[#00d68f]">Pro</span>
            </p>
            <p className="text-[9px] uppercase tracking-[0.15em] text-[#00d68f]/70 font-semibold mt-0.5 hidden sm:block">
              Neural Translation Engine
            </p>
          </div>
        </button>

        {/* ── Desktop Nav Pills ── */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`relative px-4 py-1.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 ${
                activeTab === item.id
                  ? darkMode ? 'text-white' : 'text-gray-900'
                  : darkMode
                    ? 'text-[#8b9cc0] hover:text-white'
                    : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="navPill"
                  className={`absolute inset-0 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-black/[0.07]'}`}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        {/* ── Desktop Actions ── */}
        <div className="hidden md:flex items-center gap-2">
          {/* History Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleHistory}
            title="Translation History & Stats"
            className={`relative w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              darkMode
                ? 'border-white/[0.08] bg-white/[0.04] text-[#8b9cc0] hover:text-[#00d68f] hover:border-[#00d68f]/30'
                : 'border-black/[0.08] bg-black/[0.02] text-gray-500 hover:text-emerald-600 hover:border-emerald-400/50'
            }`}
          >
            <History className="w-4 h-4" />
            {historyCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#00d68f] text-[9px] font-bold text-white flex items-center justify-center animate-badge-pulse">
                {historyCount > 9 ? '9+' : historyCount}
              </span>
            )}
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleDarkMode}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              darkMode
                ? 'border-white/[0.08] bg-white/[0.04] text-amber-400 hover:border-amber-400/30'
                : 'border-black/[0.08] bg-black/[0.02] text-violet-600 hover:border-violet-400/50'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleItemClick({ id: 'translator', target: 'translator-workspace' })}
            className="btn-primary ml-1 !py-2 !px-4 !rounded-xl !text-sm"
          >
            Start Translating
          </motion.button>
        </div>

        {/* ── Mobile Controls ── */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleHistory}
            className={`relative w-8 h-8 rounded-lg border flex items-center justify-center ${
              darkMode ? 'border-white/10 bg-white/5 text-gray-300' : 'border-black/10 bg-black/5 text-gray-600'
            }`}
          >
            <History className="w-4 h-4" />
            {historyCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00d68f] text-[8px] font-bold text-white flex items-center justify-center">
                {historyCount}
              </span>
            )}
          </button>
          <button
            onClick={toggleDarkMode}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
              darkMode ? 'border-white/10 bg-white/5 text-amber-400' : 'border-black/10 bg-black/5 text-violet-600'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
              darkMode ? 'border-white/10 bg-white/5 text-white' : 'border-black/10 bg-white text-gray-900'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-2 max-w-7xl mx-auto rounded-2xl border p-3 shadow-2xl md:hidden ${
              darkMode
                ? 'bg-[#070c1a]/98 border-white/[0.08] backdrop-blur-xl'
                : 'bg-white/98 border-black/[0.08] backdrop-blur-xl'
            }`}
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { handleItemClick(item); setMobileOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold mb-1 last:mb-0 transition-all ${
                  activeTab === item.id
                    ? 'bg-[#00d68f]/10 text-[#00d68f] border border-[#00d68f]/20'
                    : darkMode
                      ? 'text-[#8b9cc0] hover:text-white hover:bg-white/5'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 pt-3 border-t border-white/[0.06]">
              <button
                onClick={() => { handleItemClick({ id: 'translator', target: 'translator-workspace' }); setMobileOpen(false); }}
                className="btn-primary w-full justify-center !rounded-xl !text-sm"
              >
                Start Translating
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

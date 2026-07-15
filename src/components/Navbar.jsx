import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sun, Moon, History, Menu, X, BarChart2 } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, darkMode, toggleDarkMode, toggleHistory, historyCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'translator', label: 'Translator' },
    { id: 'dashboard', label: 'Dashboard' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:px-8">
      {/* Scroll Progress Indicator is in main App layout */}
      <div className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${darkMode ? 'glass-panel' : 'glass-panel-light'} px-6 py-3 flex items-center justify-between`}>
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`p-2 rounded-xl bg-gradient-to-tr from-emerald-400 to-blue-500 text-white shadow-lg shadow-emerald-500/20`}
          >
            <Globe className="w-5 h-5" />
          </motion.div>
          <div>
            <span className={`text-xl font-extrabold tracking-wide font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              AI Translator <span className="text-emerald-400">Pro</span>
            </span>
            <span className="hidden sm:block text-[9px] uppercase tracking-widest text-emerald-400/80 font-bold -mt-0.5">
              Artificial Intelligence
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === item.id 
                  ? darkMode ? 'text-white' : 'text-gray-950 font-bold'
                  : darkMode ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-950 hover:bg-black/5'
              }`}
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTabGlow"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 shadow-sm"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="hidden md:flex items-center space-x-3">
          {/* History Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleHistory}
            className={`relative p-2.5 rounded-xl border transition-all ${
              darkMode 
                ? 'bg-navy-light/40 border-white/5 hover:border-emerald-500/30 text-gray-300 hover:text-emerald-400' 
                : 'bg-white/80 border-black/10 hover:border-emerald-500/50 text-gray-700 hover:text-emerald-600'
            }`}
            title="Translation History"
          >
            <History className="w-4.5 h-4.5" />
            {historyCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow-md animate-pulse">
                {historyCount}
              </span>
            )}
          </motion.button>

          {/* Theme Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleDarkMode}
            className={`p-2.5 rounded-xl border transition-all ${
              darkMode 
                ? 'bg-navy-light/40 border-white/5 hover:border-emerald-500/30 text-amber-400' 
                : 'bg-white/80 border-black/10 hover:border-emerald-500/50 text-purple-600'
            }`}
          >
            {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </motion.button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center space-x-2 md:hidden">
          {/* History Button (Mobile) */}
          <button
            onClick={toggleHistory}
            className={`relative p-2 rounded-lg border ${
              darkMode ? 'bg-navy-light/40 border-white/5 text-gray-300' : 'bg-white/80 border-black/10 text-gray-700'
            }`}
          >
            <History className="w-4.5 h-4.5" />
            {historyCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white shadow-md">
                {historyCount}
              </span>
            )}
          </button>

          {/* Dark Mode (Mobile) */}
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg border ${
              darkMode ? 'bg-navy-light/40 border-white/5 text-amber-400' : 'bg-white/80 border-black/10 text-purple-600'
            }`}
          >
            {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2 rounded-lg border transition-all ${
              darkMode ? 'bg-navy-light border-white/10 text-white' : 'bg-white border-black/10 text-gray-900'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`mt-2 md:hidden max-w-7xl mx-auto rounded-xl p-4 shadow-xl border ${
              darkMode 
                ? 'bg-navy-dark/95 border-white/10 text-white backdrop-blur-xl' 
                : 'bg-white/95 border-black/10 text-gray-900 backdrop-blur-xl'
            }`}
          >
            <div className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === item.id 
                      ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-l-4 border-emerald-500 text-emerald-400 pl-3'
                      : darkMode ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-black/5 text-gray-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

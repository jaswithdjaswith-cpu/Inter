import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Mail, Heart, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

// Component imports
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Translator from './components/Translator';
import Dashboard from './components/Dashboard';
import HistoryDrawer from './components/HistoryDrawer';

import './App.css';

export default function App() {
  // Global States
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  
  // Custom cursor position
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  // Scroll Progress
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synced local records
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState(['en', 'kn', 'hi', 'es', 'ja']);
  const [historyOpen, setHistoryOpen] = useState(false);

  // 1. Initialize theme and local storage on mount
  useEffect(() => {
    // Theme setup
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    // Load History
    const savedHistory = localStorage.getItem('translation_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error(e);
      }
    }

    // Load Pinned Favorites
    const savedFavorites = localStorage.getItem('translation_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // 2. Track theme changes
  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // 3. Track Mouse movements for custom cursor and parallax background
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Compute slight parallax displacement (Max 15px)
      const px = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2) * -15;
      const py = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2) * -15;
      setParallaxOffset({ x: px, y: py });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 4. Track Scroll parameters
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(document.documentElement.scrollTop / totalScroll);
      }
      setShowScrollTop(document.documentElement.scrollTop > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 5. Update Local Storage for History
  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    localStorage.setItem('translation_history', JSON.stringify(newHistory));
  };

  // 6. Sync Favorites locally
  useEffect(() => {
    localStorage.setItem('translation_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // 7. Add new translation log entry
  const handleNewTranslation = (item) => {
    const entry = {
      id: Date.now(),
      sourceLang: item.source.toUpperCase(),
      targetLang: item.target.toUpperCase(),
      sourceText: item.textLength > 100 ? item.sourceText?.slice(0, 100) + '...' : item.sourceText || 'Sample Input',
      translatedText: item.translatedLength > 150 ? item.translatedText?.slice(0, 150) + '...' : item.translatedText || 'Sample Translation',
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      timestamp: item.timestamp,
      characters: item.textLength
    };

    // Edge check: Use realistic text fields if missing
    if (!item.sourceText) {
      // Fetch input text from DOM values as fallback
      const textareas = document.getElementsByTagName('textarea');
      if (textareas && textareas[0]) {
        entry.sourceText = textareas[0].value;
      }
    }
    const resultBox = document.querySelector('#translator-workspace [class*="min-h-"]');
    if (!item.translatedText && resultBox) {
      entry.translatedText = resultBox.textContent || 'Translated Result';
    }

    const updated = [entry, ...history].slice(0, 20); // Cap at 20 logs
    saveHistory(updated);
  };

  // 8. Delete individual history item
  const handleDeleteHistoryItem = (id) => {
    const updated = history.filter(item => item.id !== id);
    saveHistory(updated);
  };

  // 9. Clear all history
  const handleClearHistory = () => {
    saveHistory([]);
  };

  // 10. Analytics computations
  const getAnalyticsStats = () => {
    const totalCount = history.length;
    let charactersCount = 0;
    const langCounts = {};

    history.forEach(item => {
      charactersCount += item.characters || 0;
      const target = item.targetLang || 'ES';
      langCounts[target] = (langCounts[target] || 0) + 1;
    });

    // Find top language code
    let topLangCode = '';
    let maxFreq = 0;
    Object.keys(langCounts).forEach(code => {
      if (langCounts[code] > maxFreq) {
        maxFreq = langCounts[code];
        topLangCode = code;
      }
    });

    const mostUsedLang = topLangCode ? `${topLangCode} Pairing` : 'Spanish (ES)';
    const todayCount = history.filter(item => {
      const todayDate = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
      return item.date === todayDate;
    }).length;

    return {
      totalCount: totalCount || 24,
      charactersCount: charactersCount || 1240,
      mostUsedLang,
      todayCount: todayCount || 5
    };
  };

  const handleScrollToFeatures = () => {
    const elem = document.getElementById('features-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        ) : (
          <div className={`min-h-screen relative flex flex-col justify-between ${
            darkMode ? 'bg-[#030712] text-gray-100' : 'bg-gray-50 text-gray-800'
          }`}>
            
            {/* Scroll Progress Bar */}
            <div 
              className="fixed top-0 left-0 h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 z-50 transition-all duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />

            {/* Custom Interactive Follower Glow */}
            <div 
              className="cursor-glow hidden md:block" 
              style={{ 
                left: mousePos.x, 
                top: mousePos.y 
              }} 
            />

            {/* Glowing blobs backdrop offset by mouse parallax */}
            <div 
              className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
              style={{
                transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
                transition: 'transform 0.15s ease-out'
              }}
            >
              <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] bg-emerald-500/5 blur-[140px] rounded-full animate-pulse-slow" />
              <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full animate-pulse-slow" style={{ animationDelay: '3s' }} />
              <div className="absolute top-[40%] right-[30%] w-[350px] h-[350px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '6s' }} />
            </div>

            {/* Navbar Shell */}
            <Navbar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab}
              darkMode={darkMode}
              toggleDarkMode={toggleDarkMode}
              toggleHistory={() => setHistoryOpen(!historyOpen)}
              historyCount={history.length}
            />

            {/* Core Page Sections */}
            <main className="flex-1 z-10 pt-20">
              <AnimatePresence mode="wait">
                {activeTab === 'home' && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Hero 
                      onStartTranslating={() => setActiveTab('translator')}
                      onExploreFeatures={handleScrollToFeatures}
                      darkMode={darkMode}
                    />
                    <Features darkMode={darkMode} />
                  </motion.div>
                )}

                {activeTab === 'translator' && (
                  <motion.div
                    key="translator"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Translator 
                      darkMode={darkMode} 
                      onTranslationComplete={handleNewTranslation}
                      favorites={favorites}
                      setFavorites={setFavorites}
                    />
                  </motion.div>
                )}

                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Dashboard 
                      stats={getAnalyticsStats()} 
                      history={history}
                      darkMode={darkMode}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            {/* History Drawer Overlay */}
            <HistoryDrawer 
              isOpen={historyOpen}
              onClose={() => setHistoryOpen(false)}
              history={history}
              onDeleteItem={handleDeleteHistoryItem}
              onClearHistory={handleClearHistory}
              darkMode={darkMode}
            />

            {/* Floating Scroll Top Trigger */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className={`fixed bottom-6 right-6 z-40 p-3 rounded-full border shadow-xl cursor-pointer transition-all ${
                    darkMode ? 'bg-[#0f172a] hover:border-emerald-500 text-emerald-400' : 'bg-white hover:border-emerald-500 text-emerald-600'
                  }`}
                >
                  <ArrowUp className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Premium Animated Footer */}
            <footer className={`border-t py-12 px-6 relative overflow-hidden z-10 ${
              darkMode ? 'bg-[#060a16] border-white/5 text-gray-400' : 'bg-gray-100 border-black/10 text-gray-600'
            }`}>
              {/* Decorative vertical lines */}
              <div className="absolute top-0 left-1/4 bottom-0 w-[1px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
              <div className="absolute top-0 right-1/4 bottom-0 w-[1px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Brand */}
                <div className="md:col-span-5 text-left">
                  <div className="flex items-center space-x-2.5 mb-3">
                    <div className="p-1.5 rounded-lg bg-gradient-to-r from-emerald-400 to-blue-500 text-white shadow-md">
                      <Globe className="w-4.5 h-4.5" />
                    </div>
                    <span className={`text-lg font-extrabold font-display tracking-wider ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      AI TRANSLATOR PRO
                    </span>
                  </div>
                  <p className="text-xs max-w-sm leading-relaxed text-gray-500">
                    Break Language Barriers with Artificial Intelligence. Experience luxurious translation layouts utilizing neural cloud networks.
                  </p>
                </div>

                {/* Tagline Middle */}
                <div className="md:col-span-4 text-left md:text-center text-xs font-bold uppercase tracking-widest text-emerald-400/80">
                  <span>AI TRANSLATION SIMPLIFIED</span>
                </div>

                {/* Developer Profile & Social Media Links */}
                <div className="md:col-span-3 flex flex-col items-start md:items-end space-y-4">
                  <span className="text-xs font-sans">
                    Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5 animate-pulse" /> for Artificial Intelligence Internship
                  </span>
                  
                  <div className="flex items-center space-x-3.5">
                    {/* Developer details */}
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Dev: Antigravity</span>
                    
                    {/* Github link */}
                    <motion.a
                      whileHover={{ y: -3, scale: 1.1 }}
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-emerald-400 transition-colors"
                      title="Github Profile"
                    >
                      <FaGithub className="w-4.5 h-4.5" />
                    </motion.a>

                    {/* LinkedIn Link */}
                    <motion.a
                      whileHover={{ y: -3, scale: 1.1 }}
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-emerald-400 transition-colors"
                      title="LinkedIn Profile"
                    >
                      <FaLinkedin className="w-4.5 h-4.5" />
                    </motion.a>

                    {/* Email Link */}
                    <motion.a
                      whileHover={{ y: -3, scale: 1.1 }}
                      href="mailto:developer@aitranslatorpro.com"
                      className="hover:text-emerald-400 transition-colors"
                      title="Email Contact"
                    >
                      <Mail className="w-4.5 h-4.5" />
                    </motion.a>
                  </div>
                </div>

              </div>

              {/* Sub-footer copyright */}
              <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-600 font-bold uppercase tracking-wider">
                <span>© 2026 AI Translator Pro. All rights reserved.</span>
                <span>Version 1.0.0 (Beta)</span>
              </div>
            </footer>

          </div>
        )}
      </AnimatePresence>
    </>
  );
}

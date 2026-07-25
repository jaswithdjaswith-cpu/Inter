import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Trash2, Calendar, ArrowRight, CornerDownRight, History, BarChart3, Hash, Globe, Zap } from 'lucide-react';

export default function HistoryDrawer({ isOpen, onClose, history, onDeleteItem, onClearHistory, darkMode, stats }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = history.filter(item =>
    item.sourceText?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.translatedText?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sourceLang?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.targetLang?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 240 }}
        className={`fixed top-0 right-0 bottom-0 w-full max-w-[420px] z-50 flex flex-col shadow-[−8px_0_60px_rgba(0,0,0,0.5)] ${
          darkMode
            ? 'bg-[#070c1a] border-l border-white/[0.07]'
            : 'bg-gray-50 border-l border-black/[0.07]'
        }`}
      >
        {/* Header */}
        <div className={`px-6 py-5 flex items-center justify-between border-b ${darkMode ? 'border-white/[0.06]' : 'border-black/[0.06]'}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00d68f]/10 border border-[#00d68f]/20 flex items-center justify-center">
              <History className="w-4 h-4 text-[#00d68f]" />
            </div>
            <div>
              <h3 className={`text-[15px] font-bold font-display ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Translation History
              </h3>
              <p className="text-[10px] text-[#4a5a7a] uppercase tracking-wider font-semibold">
                Local Archive · Last 20
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all ${
              darkMode
                ? 'border-white/[0.08] bg-white/[0.04] text-[#8b9cc0] hover:text-white hover:border-white/15'
                : 'border-black/[0.08] bg-black/[0.03] text-gray-500 hover:text-gray-900'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search + Clear */}
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-white/[0.05]' : 'border-black/[0.05]'}`}>
          <div className="relative mb-3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#4a5a7a]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search history..."
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                darkMode ? 'glass-input' : 'glass-input-light'
              }`}
            />
          </div>
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="flex items-center gap-1.5 text-[11px] text-rose-400 hover:text-rose-500 font-semibold border border-rose-500/15 bg-rose-500/[0.06] px-3 py-1.5 rounded-lg transition-all w-full justify-center"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear All History</span>
            </button>
          )}
        </div>

        {/* Stats Dashboard */}
        {stats && (
          <div className={`px-6 py-4 border-b grid grid-cols-2 gap-3 ${
            darkMode ? 'border-white/[0.05] bg-white/[0.01]' : 'border-black/[0.05] bg-black/[0.01]'
          }`}>
            {/* Total */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${darkMode ? 'bg-white/[0.02] border-white/[0.05]' : 'bg-white border-black/[0.05]'}`}>
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                <BarChart3 className="w-3.5 h-3.5 text-[#00d68f]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>Total</span>
                <span className={`text-sm font-black leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stats.totalCount}</span>
              </div>
            </div>

            {/* Characters */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${darkMode ? 'bg-white/[0.02] border-white/[0.05]' : 'bg-white border-black/[0.05]'}`}>
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                <Hash className="w-3.5 h-3.5 text-[#3b82f6]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>Chars</span>
                <span className={`text-sm font-black leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stats.charactersCount?.toLocaleString()}</span>
              </div>
            </div>

            {/* Today */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${darkMode ? 'bg-white/[0.02] border-white/[0.05]' : 'bg-white border-black/[0.05]'}`}>
              <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>Today</span>
                <span className={`text-sm font-black leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stats.todayCount}</span>
              </div>
            </div>

            {/* Top Lang */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${darkMode ? 'bg-white/[0.02] border-white/[0.05]' : 'bg-white border-black/[0.05]'}`}>
              <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                <Globe className="w-3.5 h-3.5 text-purple-500" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${darkMode ? 'text-[#4a5a7a]' : 'text-gray-400'}`}>Top Lang</span>
                <span className={`text-xs font-bold leading-none truncate ${darkMode ? 'text-white' : 'text-gray-900'}`} title={stats.mostUsedLang}>{stats.mostUsedLang}</span>
              </div>
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <AnimatePresence>
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 ${
                  darkMode ? 'border-white/[0.07] bg-white/[0.03]' : 'border-black/[0.07] bg-black/[0.03]'
                }`}>
                  <History className="w-6 h-6 text-[#4a5a7a]" />
                </div>
                <p className={`text-sm font-semibold ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
                  {searchQuery ? 'No results found' : 'No history yet'}
                </p>
                <p className="text-xs text-[#4a5a7a] mt-1">
                  {searchQuery ? 'Try a different search term' : 'Translate some text to populate your archive'}
                </p>
              </motion.div>
            ) : (
              filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ delay: i * 0.04 }}
                  className={`relative group p-4 rounded-xl border transition-all ${
                    darkMode
                      ? 'bg-white/[0.025] border-white/[0.05] hover:border-[#00d68f]/25 hover:bg-[#00d68f]/[0.03]'
                      : 'bg-white border-black/[0.06] hover:border-emerald-400/40'
                  }`}
                >
                  {/* Delete button */}
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="absolute top-3 right-3 w-7 h-7 rounded-lg border border-rose-500/15 bg-rose-500/[0.06] text-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>

                  {/* Language pair */}
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-[11px] font-bold text-[#00d68f] font-mono bg-[#00d68f]/10 px-2 py-0.5 rounded">
                      {item.sourceLang}
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#4a5a7a]" />
                    <span className="text-[11px] font-bold text-[#3b82f6] font-mono bg-[#3b82f6]/10 px-2 py-0.5 rounded">
                      {item.targetLang}
                    </span>
                  </div>

                  {/* Texts */}
                  <p className={`text-xs mb-1.5 line-clamp-2 ${darkMode ? 'text-[#8b9cc0]' : 'text-gray-500'}`}>
                    {item.sourceText}
                  </p>
                  <div className="flex items-start gap-1.5">
                    <CornerDownRight className="w-3 h-3 text-[#3b82f6] mt-0.5 shrink-0" />
                    <p className={`text-xs font-medium line-clamp-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      {item.translatedText}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center gap-1.5 mt-3 text-[9px] text-[#4a5a7a] font-semibold uppercase tracking-wider">
                    <Calendar className="w-2.5 h-2.5" />
                    <span>{item.date} · {item.timestamp}</span>
                    {item.characters && (
                      <span className="ml-auto text-[#4a5a7a]">{item.characters} chars</span>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

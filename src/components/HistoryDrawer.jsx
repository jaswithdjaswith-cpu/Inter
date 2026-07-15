import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Search, Trash2, Calendar, ArrowRight, CornerDownRight } from 'lucide-react';

export default function HistoryDrawer({ isOpen, onClose, history, onDeleteItem, onClearHistory, darkMode }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = history.filter(item => 
    item.sourceText.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.translatedText.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sourceLang.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.targetLang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Backdrop overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-45 backdrop-blur-sm transition-all duration-300"
        />
      )}

      {/* Drawer Container */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md z-50 shadow-2xl flex flex-col ${
          darkMode ? 'bg-navy-dark border-l border-white/10 text-white' : 'bg-white border-l border-black/10 text-gray-900'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold font-display">Translation History</h3>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Local Archive (Last 20)</p>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg border transition-all ${
              darkMode ? 'bg-navy-light/40 border-white/5 hover:border-emerald-500/20 text-gray-400 hover:text-white' : 'bg-gray-100 border-black/10 hover:border-emerald-500 text-gray-600 hover:text-gray-950'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Search bar and Clear button */}
        <div className="p-6 pb-2 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search history content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-sans focus:outline-none ${
                darkMode ? 'glass-input' : 'glass-input-light'
              }`}
            />
          </div>

          {history.length > 0 && (
            <div className="flex justify-end">
              <button
                onClick={onClearHistory}
                className="flex items-center space-x-1.5 text-xs text-rose-400 hover:text-rose-500 font-bold border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 rounded-lg transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All Archives</span>
              </button>
            </div>
          )}
        </div>

        {/* Drawer Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12 text-gray-500 flex flex-col items-center">
              <span className="text-4xl mb-2">📁</span>
              <p className="text-sm font-bold">No history archives found</p>
              <p className="text-xs text-gray-500 mt-1">Translate some text to populate your log.</p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div 
                key={item.id}
                className={`p-4 rounded-2xl border transition-all relative group ${
                  darkMode 
                    ? 'bg-navy-light/30 border-white/5 hover:border-emerald-500/20' 
                    : 'bg-gray-50/70 border-black/10 hover:border-emerald-500/30'
                }`}
              >
                {/* Delete button (Individual) */}
                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg border border-rose-500/10 bg-rose-500/5 text-rose-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500/20"
                  title="Delete archival entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Flags and Languages */}
                <div className="flex items-center space-x-2 text-xs font-bold mb-3 text-emerald-400">
                  <span>{item.sourceLang}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>{item.targetLang}</span>
                </div>

                {/* Body texts */}
                <div className="space-y-2 mb-3">
                  <p className={`text-xs font-sans line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.sourceText}</p>
                  
                  <div className="flex items-start space-x-1">
                    <CornerDownRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                    <p className={`text-xs font-sans font-semibold line-clamp-3 ${darkMode ? 'text-white' : 'text-gray-950'}`}>{item.translatedText}</p>
                  </div>
                </div>

                {/* Date info footer */}
                <div className="flex items-center space-x-1.5 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
                  <Calendar className="w-3 h-3 text-gray-500" />
                  <span>{item.date} • {item.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Mic, Volume2, Search, History, Star } from 'lucide-react';

export default function Features({ darkMode }) {
  const featuresList = [
    {
      icon: Zap,
      title: 'Instant Translation',
      description: 'Translate text in real-time. Powered by advanced neural translation engines for lightning-fast translation speeds.',
      color: 'from-amber-400 to-emerald-400',
      iconColor: 'text-emerald-400'
    },
    {
      icon: Mic,
      title: 'Voice Recognition',
      description: 'Speak naturally in your native language. Our system automatically listens and transcribes with high precision.',
      color: 'from-blue-400 to-indigo-500',
      iconColor: 'text-blue-400'
    },
    {
      icon: Volume2,
      title: 'Text To Speech',
      description: 'Listen to crystal-clear pronunciations of translated phrases with natural-sounding speech synthesizers.',
      color: 'from-purple-400 to-pink-500',
      iconColor: 'text-purple-400'
    },
    {
      icon: Search,
      title: 'Auto Detect Language',
      description: 'Simply paste or type your text. The intelligent neural network auto-identifies the source language instantly.',
      color: 'from-teal-400 to-emerald-500',
      iconColor: 'text-teal-400'
    },
    {
      icon: History,
      title: 'Translation History',
      description: 'Access and manage your translation archives seamlessly. Stores your last 20 queries locally and privately.',
      color: 'from-indigo-400 to-purple-500',
      iconColor: 'text-indigo-400'
    },
    {
      icon: Star,
      title: 'Favorite Languages',
      description: 'Pin your frequently used language pairings to the top of your dashboard for immediate, rapid access.',
      color: 'from-rose-400 to-amber-500',
      iconColor: 'text-rose-400'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="features-section" className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Aurora Background Detail */}
      <div className="absolute top-[30%] left-[50%] w-[300px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3"
          >
            Empowered capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`text-3xl md:text-4xl font-extrabold font-display ${
              darkMode ? 'text-white' : 'text-gray-950'
            }`}
          >
            SaaS features designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">perfection</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`p-8 rounded-3xl border flex flex-col items-start ${
                  darkMode ? 'glass-card text-white' : 'glass-card-light text-gray-800'
                }`}
              >
                {/* Icon Container */}
                <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${feature.color} text-white shadow-lg mb-6 flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className={`text-xl font-bold font-display mb-3 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import LanguageSelector from '../components/LanguageSelector';
import { availableLanguages } from '../data/mockData';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen p-6">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Learn a New Language
            <motion.span
              className="inline-block ml-3"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              🌍
            </motion.span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Master vocabulary, grammar, and phrases with interactive lessons and quizzes.
            Start your journey today!
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {[
            {
              icon: '🎴',
              title: 'Interactive Flashcards',
              description: 'Learn with engaging flashcards that help you memorize faster'
            },
            {
              icon: '📊',
              title: 'Track Progress',
              description: 'Monitor your learning journey with detailed statistics'
            },
            {
              icon: '🎯',
              title: 'Daily Lessons',
              description: 'Stay consistent with personalized daily lessons'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="card text-center"
              whileHover={{ y: -8, scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Language Selection */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Choose Your Language
          </h2>
          <LanguageSelector languages={availableLanguages} />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;

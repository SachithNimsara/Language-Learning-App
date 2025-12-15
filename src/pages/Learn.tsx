import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import FlashCard from '../components/FlashCard';
import LessonCard from '../components/LessonCard';
import { spanishWords, frenchWords, spanishPhrases, spanishGrammar, dailyLessons } from '../data/mockData';
import { CategoryType, Word, Phrase, GrammarRule, DailyLesson } from '../types';

const Learn: React.FC = () => {
  const { category } = useParams<{ category: CategoryType }>();
  const { selectedLanguage, setCurrentCategory } = useApp();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'flashcard'>('grid');

  React.useEffect(() => {
    if (category) {
      setCurrentCategory(category);
    }
  }, [category, setCurrentCategory]);

  if (!selectedLanguage) {
    navigate('/');
    return null;
  }

  // Get data based on category and language
  const getContent = () => {
    const lang = selectedLanguage.code;
    
    switch (category) {
      case 'vocabulary':
        return lang === 'es' ? spanishWords : lang === 'fr' ? frenchWords : [];
      case 'phrases':
        return lang === 'es' ? spanishPhrases : [];
      case 'grammar':
        return lang === 'es' ? spanishGrammar : [];
      case 'lessons':
        return dailyLessons.filter(lesson => lesson.language === lang);
      default:
        return [];
    }
  };

  const content = getContent();

  const handleNext = () => {
    if (currentIndex < content.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(content.length - 1);
    }
  };

  const renderContent = () => {
    if (content.length === 0) {
      return (
        <motion.div
          className="card text-center py-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Content Coming Soon
          </h3>
          <p className="text-gray-600">
            We're working on adding more content for {selectedLanguage.name}
          </p>
        </motion.div>
      );
    }

    if (category === 'lessons') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(content as DailyLesson[]).map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onStart={() => {
                setViewMode('flashcard');
                setCurrentIndex(0);
              }}
            />
          ))}
        </div>
      );
    }

    if (category === 'grammar') {
      return (
        <div className="space-y-6">
          {(content as GrammarRule[]).map((rule, index) => (
            <motion.div
              key={rule.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    rule.difficulty === 'beginner'
                      ? 'bg-green-100 text-green-700'
                      : rule.difficulty === 'intermediate'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {rule.difficulty}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{rule.title}</h3>
              <p className="text-gray-600 mb-4">{rule.description}</p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-700 mb-2">Examples:</h4>
                <ul className="space-y-2">
                  {rule.examples.map((example, i) => (
                    <li key={i} className="text-gray-700 flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      );
    }

    if (viewMode === 'flashcard') {
      const items = category === 'lessons' 
        ? (dailyLessons[0]?.words || [])
        : content as (Word | Phrase)[];
      
      return (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setViewMode('grid')}
              className="btn-secondary"
            >
              ← Back to Grid
            </button>
            <span className="text-gray-600 font-medium">
              {currentIndex + 1} / {items.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
            >
              <FlashCard word={items[currentIndex] as Word} showNavigation={false} />
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-6">
            <motion.button
              onClick={handlePrevious}
              className="btn-secondary flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              ← Previous
            </motion.button>
            <motion.button
              onClick={handleNext}
              className="btn-primary flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Next →
            </motion.button>
          </div>
        </div>
      );
    }

    // Grid view for vocabulary and phrases
    return (
      <div>
        <div className="flex justify-end mb-4">
          <motion.button
            onClick={() => setViewMode('flashcard')}
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Practice Mode 🎴
          </motion.button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(content as (Word | Phrase)[]).map((item, index) => (
            <motion.div
              key={item.id}
              className="card hover:shadow-xl transition-shadow cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => {
                setCurrentIndex(index);
                setViewMode('flashcard');
              }}
            >
              <div className="text-sm text-primary-600 font-semibold mb-2 uppercase tracking-wide">
                {'category' in item && item.category}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {'word' in item ? item.word : item.phrase}
              </h3>
              <p className="text-lg text-gray-600 mb-2">{item.translation}</p>
              <p className="text-sm text-gray-500">{item.pronunciation}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  const getCategoryTitle = () => {
    switch (category) {
      case 'vocabulary':
        return '📚 Vocabulary';
      case 'grammar':
        return '✍️ Grammar Rules';
      case 'phrases':
        return '💬 Common Phrases';
      case 'lessons':
        return '📖 Daily Lessons';
      default:
        return 'Learn';
    }
  };

  return (
    <div className="min-h-screen p-6">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="text-primary-600 hover:text-primary-700 font-medium mb-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-gray-800">{getCategoryTitle()}</h1>
          <p className="text-gray-600 mt-2">
            Learning {selectedLanguage.flag} {selectedLanguage.name}
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Learn;

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import CategoryTabs from '../components/CategoryTabs';
import ProgressChart from '../components/ProgressChart';
import { getGreeting } from '../utils/helpers';

const Dashboard: React.FC = () => {
  const { selectedLanguage, currentCategory, setCurrentCategory } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedLanguage) {
      navigate('/');
    }
  }, [selectedLanguage, navigate]);

  if (!selectedLanguage) {
    return null;
  }

  const handleCategoryChange = (category: typeof currentCategory) => {
    setCurrentCategory(category);
    navigate(`/learn/${category}`);
  };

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
          className="mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {getGreeting()}! 👋
              </h1>
              <p className="text-lg text-gray-600">
                Learning{' '}
                <span className="font-semibold text-primary-600">
                  {selectedLanguage.flag} {selectedLanguage.name}
                </span>
              </p>
            </div>
            <motion.button
              onClick={() => navigate('/')}
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Change Language
            </motion.button>
          </div>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Progress</h2>
          <ProgressChart />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Learning Categories</h2>
          <CategoryTabs
            activeCategory={currentCategory}
            onCategoryChange={handleCategoryChange}
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={() => navigate('/learn/vocabulary')}
            className="card text-left group hover:shadow-xl transition-shadow"
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">Practice Flashcards</h3>
              <span className="text-4xl">🎴</span>
            </div>
            <p className="text-gray-600 mb-4">
              Review vocabulary with interactive flashcards and improve your retention
            </p>
            <div className="flex items-center text-primary-600 font-semibold">
              Start practicing
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>

          <motion.button
            onClick={() => navigate('/quiz')}
            className="card text-left group hover:shadow-xl transition-shadow"
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">Take a Quiz</h3>
              <span className="text-4xl">📝</span>
            </div>
            <p className="text-gray-600 mb-4">
              Test your knowledge with interactive quizzes and track your progress
            </p>
            <div className="flex items-center text-primary-600 font-semibold">
              Start quiz
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;

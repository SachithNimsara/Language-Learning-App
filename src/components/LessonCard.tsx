import React from 'react';
import { motion } from 'framer-motion';
import { DailyLesson } from '../types';
import { useApp } from '../context/AppContext';

interface LessonCardProps {
  lesson: DailyLesson;
  onStart: () => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onStart }) => {
  const { userProgress } = useApp();
  const isCompleted = userProgress.completedLessons.includes(lesson.id);
  const progressPercentage = isCompleted ? 100 : 0;

  return (
    <motion.div
      className="card hover:shadow-xl transition-shadow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{lesson.title}</h3>
          <p className="text-sm text-gray-500">
            {lesson.words.length} words • {new Date(lesson.date).toLocaleDateString()}
          </p>
        </div>
        {isCompleted && (
          <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs font-semibold">Complete</span>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
          <span>Progress</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Word preview */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {lesson.words.slice(0, 5).map((word) => (
            <span
              key={word.id}
              className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
            >
              {word.word}
            </span>
          ))}
          {lesson.words.length > 5 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
              +{lesson.words.length - 5} more
            </span>
          )}
        </div>
      </div>

      <motion.button
        onClick={onStart}
        className={`w-full ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isCompleted ? 'Review Lesson' : 'Start Lesson'}
      </motion.button>
    </motion.div>
  );
};

export default LessonCard;

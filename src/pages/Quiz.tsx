import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import QuizCard from '../components/QuizCard';
import { spanishQuizzes } from '../data/mockData';
import { shuffleArray } from '../utils/helpers';

const Quiz: React.FC = () => {
  const { selectedLanguage, addQuizScore } = useApp();
  const navigate = useNavigate();
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  if (!selectedLanguage) {
    navigate('/');
    return null;
  }

  const quiz = spanishQuizzes[0];
  const questions = quiz.questions;

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 100);
    } else {
      setTimeout(() => {
        setShowResults(true);
        addQuizScore(quiz.id, score + (isCorrect ? 1 : 0), questions.length);
      }, 100);
    }
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
  };

  const handleRetry = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
  };

  const accuracy = Math.round((score / questions.length) * 100);

  if (!quizStarted) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <motion.div
          className="card max-w-2xl w-full text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-6">📝</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{quiz.title}</h1>
          <p className="text-xl text-gray-600 mb-2">
            Test your {selectedLanguage.name} skills
          </p>
          <p className="text-gray-500 mb-8">
            {questions.length} questions • Multiple choice and fill-in-the-blank
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-primary-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-primary-600">{questions.length}</div>
              <div className="text-sm text-gray-600">Questions</div>
            </div>
            <div className="bg-accent-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-accent-600">~5</div>
              <div className="text-sm text-gray-600">Minutes</div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-green-600">+XP</div>
              <div className="text-sm text-gray-600">Earn Points</div>
            </div>
          </div>

          <motion.button
            onClick={handleStartQuiz}
            className="btn-primary text-xl px-12 py-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Quiz →
          </motion.button>

          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 text-gray-600 hover:text-gray-800"
          >
            ← Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <motion.div
          className="card max-w-2xl w-full text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz Complete!</h1>
          
          <div className="mb-8">
            <div className="text-6xl font-bold text-primary-600 mb-2">
              {score}/{questions.length}
            </div>
            <div className="text-xl text-gray-600">Correct Answers</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-gray-800 mb-2">{accuracy}%</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
            <div className="bg-primary-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                +{Math.floor(accuracy / 10) * 5}
              </div>
              <div className="text-sm text-gray-600">XP Earned</div>
            </div>
          </div>

          <motion.div
            className={`p-6 rounded-xl mb-8 ${
              accuracy >= 80
                ? 'bg-green-50 border-2 border-green-200'
                : accuracy >= 60
                ? 'bg-yellow-50 border-2 border-yellow-200'
                : 'bg-orange-50 border-2 border-orange-200'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-lg font-semibold text-gray-800">
              {accuracy >= 80
                ? '🌟 Excellent work! You have a great understanding!'
                : accuracy >= 60
                ? '👏 Good job! Keep practicing to improve!'
                : '📚 Keep learning! Practice makes perfect!'}
            </p>
          </motion.div>

          <div className="flex gap-4">
            <motion.button
              onClick={handleRetry}
              className="btn-secondary flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Try Again
            </motion.button>
            <motion.button
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Back to Dashboard
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-800">{quiz.title}</h1>
            <div className="text-lg font-semibold text-gray-600">
              Question {currentQuestion + 1}/{questions.length}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-primary-500 to-accent-500 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <QuizCard
            key={currentQuestion}
            question={questions[currentQuestion]}
            onAnswer={handleAnswer}
          />
        </AnimatePresence>

        {/* Score indicator */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
            <span className="text-gray-600">Current Score:</span>
            <span className="text-2xl font-bold text-primary-600">
              {score}/{currentQuestion + 1}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Quiz;

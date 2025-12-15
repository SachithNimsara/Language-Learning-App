import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QuizQuestion } from '../types';

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [userInput, setUserInput] = useState('');

  const handleSelectAnswer = (answer: string) => {
    if (showFeedback) return;
    
    setSelectedAnswer(answer);
    setShowFeedback(true);
    const isCorrect = answer.toLowerCase() === question.correctAnswer.toLowerCase();
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setUserInput('');
    }, 2000);
  };

  const handleSubmitFillBlank = () => {
    if (showFeedback || !userInput.trim()) return;
    
    setShowFeedback(true);
    const isCorrect = userInput.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setUserInput('');
      setShowFeedback(false);
    }, 2000);
  };

  const isCorrect = selectedAnswer?.toLowerCase() === question.correctAnswer.toLowerCase() ||
                    (question.type === 'fill-blank' && userInput.trim().toLowerCase() === question.correctAnswer.toLowerCase());

  return (
    <motion.div
      className="card max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-6">
        <div className="text-sm text-primary-600 font-semibold mb-2 uppercase tracking-wide">
          {question.type === 'mcq' ? 'Multiple Choice' : 'Fill in the Blank'}
        </div>
        <h3 className="text-2xl font-bold text-gray-800">{question.question}</h3>
      </div>

      {question.type === 'mcq' && question.options && (
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === question.correctAnswer;
            
            let bgColor = 'bg-white hover:bg-gray-50';
            let borderColor = 'border-gray-200';
            
            if (showFeedback && isSelected) {
              bgColor = isCorrect ? 'bg-green-50' : 'bg-red-50';
              borderColor = isCorrect ? 'border-green-500' : 'border-red-500';
            } else if (showFeedback && isCorrectOption) {
              bgColor = 'bg-green-50';
              borderColor = 'border-green-500';
            }

            return (
              <motion.button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={showFeedback}
                className={`w-full p-4 text-left border-2 rounded-xl transition-all ${bgColor} ${borderColor} ${
                  !showFeedback ? 'hover:border-primary-400 hover:shadow-md' : ''
                }`}
                whileHover={!showFeedback ? { scale: 1.02 } : {}}
                whileTap={!showFeedback ? { scale: 0.98 } : {}}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-gray-800">{option}</span>
                  {showFeedback && isSelected && (
                    <span className="text-2xl">
                      {isCorrect ? '✓' : '✗'}
                    </span>
                  )}
                  {showFeedback && !isSelected && isCorrectOption && (
                    <span className="text-2xl">✓</span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      {question.type === 'fill-blank' && (
        <div className="space-y-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmitFillBlank()}
            disabled={showFeedback}
            placeholder="Type your answer..."
            className={`w-full p-4 border-2 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all ${
              showFeedback
                ? isCorrect
                  ? 'border-green-500 bg-green-50'
                  : 'border-red-500 bg-red-50'
                : 'border-gray-300'
            }`}
          />
          <motion.button
            onClick={handleSubmitFillBlank}
            disabled={showFeedback || !userInput.trim()}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={!showFeedback && userInput.trim() ? { scale: 1.02 } : {}}
            whileTap={!showFeedback && userInput.trim() ? { scale: 0.98 } : {}}
          >
            Submit Answer
          </motion.button>
        </div>
      )}

      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={`mt-6 p-4 rounded-xl ${
            isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
          }`}
        >
          <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? '🎉 Correct!' : '❌ Incorrect'}
          </p>
          {question.explanation && (
            <p className="text-sm text-gray-700">{question.explanation}</p>
          )}
          {!isCorrect && (
            <p className="text-sm text-gray-700 mt-2">
              Correct answer: <span className="font-semibold">{question.correctAnswer}</span>
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuizCard;

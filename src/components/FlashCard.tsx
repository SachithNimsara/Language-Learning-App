import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Word } from '../types';
import { speakText } from '../utils/textToSpeech';
import { useApp } from '../context/AppContext';

interface FlashCardProps {
  word: Word;
  onNext?: () => void;
  showNavigation?: boolean;
}

const FlashCard: React.FC<FlashCardProps> = ({ word, onNext, showNavigation = false }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { addLearnedWord } = useApp();

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      addLearnedWord(word.id);
    }
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(word.word, word.language);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
      <motion.div
        className="relative w-full h-80 cursor-pointer"
        onClick={handleFlip}
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="relative w-full h-full"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front of card */}
          <div
            className="absolute w-full h-full card flex flex-col items-center justify-center p-8"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <div className="text-sm text-primary-600 font-semibold mb-2 uppercase tracking-wide">
              {word.category}
            </div>
            <h2 className="text-5xl font-bold text-gray-800 mb-6">{word.word}</h2>
            <button
              onClick={handleSpeak}
              className="flex items-center gap-2 px-4 py-2 bg-primary-100 hover:bg-primary-200 text-primary-700 rounded-lg transition-colors"
              aria-label="Play pronunciation"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
              <span className="text-sm font-medium">Listen</span>
            </button>
            <p className="text-xs text-gray-400 mt-4">Click to flip</p>
          </div>

          {/* Back of card */}
          <div
            className="absolute w-full h-full card flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary-500 to-accent-500 text-white"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-sm font-semibold mb-2 opacity-90">Translation</div>
            <h2 className="text-4xl font-bold mb-4">{word.translation}</h2>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 mb-4">
              <p className="text-sm opacity-90">Pronunciation</p>
              <p className="text-lg font-medium">{word.pronunciation}</p>
            </div>
            {word.example && (
              <div className="mt-4 text-center">
                <p className="text-xs opacity-75 mb-1">Example</p>
                <p className="text-sm italic">{word.example}</p>
              </div>
            )}
            <p className="text-xs opacity-75 mt-4">Click to flip back</p>
          </div>
        </motion.div>
      </motion.div>

      {showNavigation && onNext && (
        <motion.button
          onClick={onNext}
          className="btn-primary w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Next Card →
        </motion.button>
      )}
    </div>
  );
};

export default FlashCard;

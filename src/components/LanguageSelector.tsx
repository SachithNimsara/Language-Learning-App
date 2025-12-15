import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface LanguageSelectorProps {
  languages: Language[];
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ languages }) => {
  const { setSelectedLanguage } = useApp();
  const navigate = useNavigate();

  const handleSelectLanguage = (language: Language) => {
    setSelectedLanguage(language);
    navigate('/dashboard');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {languages.map((language, index) => (
        <motion.button
          key={language.code}
          onClick={() => handleSelectLanguage(language)}
          className="card text-left hover:shadow-2xl transition-shadow group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              className="text-6xl"
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
              transition={{ duration: 0.5 }}
            >
              {language.flag}
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
                {language.name}
              </h3>
              <p className="text-gray-500">{language.nativeName}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-600">Start learning</span>
            <motion.div
              className="text-primary-600"
              whileHover={{ x: 5 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </motion.button>
      ))}
    </div>
  );
};

export default LanguageSelector;

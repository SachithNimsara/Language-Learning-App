import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, UserProgress, CategoryType, AppState } from '../types';

interface AppContextType extends AppState {
  setSelectedLanguage: (language: Language | null) => void;
  setCurrentCategory: (category: CategoryType) => void;
  addLearnedWord: (wordId: string) => void;
  completeLesson: (lessonId: string) => void;
  addQuizScore: (quizId: string, score: number, totalQuestions: number) => void;
  updateStreak: () => void;
  resetProgress: () => void;
}

const defaultProgress: UserProgress = {
  learnedWords: [],
  completedLessons: [],
  quizScores: [],
  streak: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  totalXP: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [currentCategory, setCurrentCategory] = useState<CategoryType>('vocabulary');
  const [userProgress, setUserProgress] = useState<UserProgress>(defaultProgress);

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('userProgress');
    const savedLanguage = localStorage.getItem('selectedLanguage');
    
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
    
    if (savedLanguage) {
      setSelectedLanguage(JSON.parse(savedLanguage));
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('userProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  // Save selected language to localStorage
  useEffect(() => {
    if (selectedLanguage) {
      localStorage.setItem('selectedLanguage', JSON.stringify(selectedLanguage));
    }
  }, [selectedLanguage]);

  const addLearnedWord = (wordId: string) => {
    setUserProgress(prev => {
      if (!prev.learnedWords.includes(wordId)) {
        return {
          ...prev,
          learnedWords: [...prev.learnedWords, wordId],
          totalXP: prev.totalXP + 10,
        };
      }
      return prev;
    });
  };

  const completeLesson = (lessonId: string) => {
    setUserProgress(prev => {
      if (!prev.completedLessons.includes(lessonId)) {
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
          totalXP: prev.totalXP + 50,
        };
      }
      return prev;
    });
  };

  const addQuizScore = (quizId: string, score: number, totalQuestions: number) => {
    const accuracy = (score / totalQuestions) * 100;
    const xpGained = Math.floor(accuracy / 10) * 5; // 5 XP per 10% accuracy
    
    setUserProgress(prev => ({
      ...prev,
      quizScores: [
        ...prev.quizScores,
        {
          quizId,
          score,
          totalQuestions,
          date: new Date().toISOString(),
          accuracy,
        },
      ],
      totalXP: prev.totalXP + xpGained,
    }));
  };

  const updateStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = new Date(userProgress.lastActiveDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor((todayDate.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

    setUserProgress(prev => {
      if (daysDiff === 1) {
        // Continue streak
        return { ...prev, streak: prev.streak + 1, lastActiveDate: today };
      } else if (daysDiff === 0) {
        // Same day, no change
        return prev;
      } else {
        // Streak broken
        return { ...prev, streak: 1, lastActiveDate: today };
      }
    });
  };

  const resetProgress = () => {
    setUserProgress(defaultProgress);
    localStorage.removeItem('userProgress');
  };

  // Update streak on app load
  useEffect(() => {
    updateStreak();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value: AppContextType = {
    selectedLanguage,
    userProgress,
    currentCategory,
    setSelectedLanguage,
    setCurrentCategory,
    addLearnedWord,
    completeLesson,
    addQuizScore,
    updateStreak,
    resetProgress,
  };

  console.log('AppProvider rendering with value:', value);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

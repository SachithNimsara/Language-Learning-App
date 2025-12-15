export interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

export interface Word {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
  category: string;
  language: string;
  example?: string;
  audioUrl?: string;
}

export interface Phrase {
  id: string;
  phrase: string;
  translation: string;
  pronunciation: string;
  category: string;
  language: string;
  context?: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  description: string;
  examples: string[];
  language: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface DailyLesson {
  id: string;
  date: string;
  title: string;
  words: Word[];
  completed: boolean;
  language: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'fill-blank' | 'match';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  word?: Word;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
  language: string;
  category: string;
}

export interface UserProgress {
  learnedWords: string[];
  completedLessons: string[];
  quizScores: QuizScore[];
  streak: number;
  lastActiveDate: string;
  totalXP: number;
}

export interface QuizScore {
  quizId: string;
  score: number;
  totalQuestions: number;
  date: string;
  accuracy: number;
}

export type CategoryType = 'vocabulary' | 'grammar' | 'phrases' | 'lessons';

export interface AppState {
  selectedLanguage: Language | null;
  userProgress: UserProgress;
  currentCategory: CategoryType;
}

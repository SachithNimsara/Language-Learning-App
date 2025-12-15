import { Language, Word, Phrase, GrammarRule, DailyLesson, Quiz } from '../types';

export const availableLanguages: Language[] = [
  { code: 'es', name: 'Spanish', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'fr', name: 'French', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'de', name: 'German', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹', nativeName: 'Português' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', nativeName: '日本語' },
];

export const spanishWords: Word[] = [
  {
    id: 'es-1',
    word: 'Hola',
    translation: 'Hello',
    pronunciation: 'OH-lah',
    category: 'greetings',
    language: 'es',
    example: '¡Hola! ¿Cómo estás?'
  },
  {
    id: 'es-2',
    word: 'Gracias',
    translation: 'Thank you',
    pronunciation: 'GRAH-see-ahs',
    category: 'common',
    language: 'es',
    example: 'Gracias por tu ayuda.'
  },
  {
    id: 'es-3',
    word: 'Adiós',
    translation: 'Goodbye',
    pronunciation: 'ah-DYOHS',
    category: 'greetings',
    language: 'es',
    example: 'Adiós, hasta luego.'
  },
  {
    id: 'es-4',
    word: 'Por favor',
    translation: 'Please',
    pronunciation: 'pohr fah-BOHR',
    category: 'common',
    language: 'es',
    example: 'Una taza de café, por favor.'
  },
  {
    id: 'es-5',
    word: 'Agua',
    translation: 'Water',
    pronunciation: 'AH-gwah',
    category: 'food',
    language: 'es',
    example: 'Necesito agua.'
  },
  {
    id: 'es-6',
    word: 'Casa',
    translation: 'House',
    pronunciation: 'KAH-sah',
    category: 'places',
    language: 'es',
    example: 'Mi casa es grande.'
  },
  {
    id: 'es-7',
    word: 'Libro',
    translation: 'Book',
    pronunciation: 'LEE-broh',
    category: 'objects',
    language: 'es',
    example: 'Estoy leyendo un libro.'
  },
  {
    id: 'es-8',
    word: 'Amigo',
    translation: 'Friend',
    pronunciation: 'ah-MEE-goh',
    category: 'people',
    language: 'es',
    example: 'Él es mi mejor amigo.'
  },
];

export const frenchWords: Word[] = [
  {
    id: 'fr-1',
    word: 'Bonjour',
    translation: 'Hello / Good day',
    pronunciation: 'bohn-ZHOOR',
    category: 'greetings',
    language: 'fr',
    example: 'Bonjour! Comment allez-vous?'
  },
  {
    id: 'fr-2',
    word: 'Merci',
    translation: 'Thank you',
    pronunciation: 'mehr-SEE',
    category: 'common',
    language: 'fr',
    example: 'Merci beaucoup!'
  },
  {
    id: 'fr-3',
    word: 'Au revoir',
    translation: 'Goodbye',
    pronunciation: 'oh reh-VWAHR',
    category: 'greetings',
    language: 'fr',
    example: 'Au revoir, à bientôt!'
  },
  {
    id: 'fr-4',
    word: "S'il vous plaît",
    translation: 'Please',
    pronunciation: 'seel voo PLEH',
    category: 'common',
    language: 'fr',
    example: "Un café, s'il vous plaît."
  },
];

export const spanishPhrases: Phrase[] = [
  {
    id: 'esp-1',
    phrase: '¿Cómo estás?',
    translation: 'How are you?',
    pronunciation: 'KOH-moh ehs-TAHS',
    category: 'greetings',
    language: 'es',
    context: 'Informal greeting'
  },
  {
    id: 'esp-2',
    phrase: '¿Dónde está el baño?',
    translation: 'Where is the bathroom?',
    pronunciation: 'DOHN-deh ehs-TAH ehl BAH-nyoh',
    category: 'travel',
    language: 'es',
    context: 'Useful for traveling'
  },
  {
    id: 'esp-3',
    phrase: 'No entiendo',
    translation: "I don't understand",
    pronunciation: 'noh ehn-TYEHN-doh',
    category: 'common',
    language: 'es',
    context: 'When you need clarification'
  },
];

export const spanishGrammar: GrammarRule[] = [
  {
    id: 'sg-1',
    title: 'Noun Gender',
    description: 'Spanish nouns are either masculine or feminine. Masculine nouns typically end in -o, feminine nouns typically end in -a.',
    examples: [
      'el libro (masculine) - the book',
      'la casa (feminine) - the house',
      'el perro (masculine) - the dog',
      'la mesa (feminine) - the table'
    ],
    language: 'es',
    difficulty: 'beginner'
  },
  {
    id: 'sg-2',
    title: 'Present Tense Regular Verbs',
    description: 'Regular verbs in Spanish follow predictable patterns based on their endings: -ar, -er, -ir',
    examples: [
      'hablar (to speak): yo hablo, tú hablas, él/ella habla',
      'comer (to eat): yo como, tú comes, él/ella come',
      'vivir (to live): yo vivo, tú vives, él/ella vive'
    ],
    language: 'es',
    difficulty: 'beginner'
  },
];

export const dailyLessons: DailyLesson[] = [
  {
    id: 'lesson-1',
    date: new Date().toISOString().split('T')[0],
    title: 'Common Greetings',
    words: spanishWords.filter(w => w.category === 'greetings'),
    completed: false,
    language: 'es'
  },
  {
    id: 'lesson-2',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    title: 'Essential Words',
    words: spanishWords.filter(w => w.category === 'common'),
    completed: false,
    language: 'es'
  },
];

export const spanishQuizzes: Quiz[] = [
  {
    id: 'quiz-1',
    title: 'Basic Spanish Vocabulary',
    language: 'es',
    category: 'vocabulary',
    questions: [
      {
        id: 'q1',
        type: 'mcq',
        question: 'What does "Hola" mean in English?',
        options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
        correctAnswer: 'Hello',
        explanation: 'Hola is the most common greeting in Spanish.'
      },
      {
        id: 'q2',
        type: 'mcq',
        question: 'How do you say "Thank you" in Spanish?',
        options: ['Gracias', 'Perdón', 'Adiós', 'Hola'],
        correctAnswer: 'Gracias',
        explanation: 'Gracias means thank you in Spanish.'
      },
      {
        id: 'q3',
        type: 'fill-blank',
        question: 'Complete: "_____ estás?" (How are you?)',
        correctAnswer: 'Cómo',
        explanation: '¿Cómo estás? is how you ask "How are you?" informally.'
      },
      {
        id: 'q4',
        type: 'mcq',
        question: 'What does "Agua" mean?',
        options: ['Fire', 'Water', 'Air', 'Earth'],
        correctAnswer: 'Water',
        explanation: 'Agua means water in Spanish.'
      },
      {
        id: 'q5',
        type: 'mcq',
        question: 'How do you say "Friend" in Spanish?',
        options: ['Amigo', 'Familia', 'Hermano', 'Primo'],
        correctAnswer: 'Amigo',
        explanation: 'Amigo means friend in Spanish.'
      },
    ]
  },
];

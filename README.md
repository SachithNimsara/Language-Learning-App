# 🌍 Language Learning App

A modern, interactive language learning application built with React, TypeScript, and Tailwind CSS. Master vocabulary, grammar, and phrases with engaging flashcards, quizzes, and daily lessons.

## ✨ Features

### 🎯 Core Features
- **Language Selection**: Choose from Spanish, French, German, Italian, Portuguese, and Japanese
- **Interactive Flashcards**: Flip cards to reveal translations and pronunciations
- **Text-to-Speech**: Listen to native pronunciations with the Web Speech API
- **Quiz System**: Test your knowledge with MCQs and fill-in-the-blank questions
- **Daily Lessons**: Structured learning with 5-10 words per day
- **Progress Tracking**: Monitor learned words, quiz accuracy, and daily streaks
- **XP System**: Earn points for completing lessons and quizzes

### 📚 Learning Categories
1. **Vocabulary**: Build your word bank with common terms
2. **Grammar**: Learn essential grammar rules with examples
3. **Phrases**: Master everyday expressions
4. **Daily Lessons**: Follow structured daily learning paths

### 🎨 UI/UX Highlights
- Clean, minimal design with soft color palette
- Mobile-first responsive layout
- Smooth animations powered by Framer Motion
- Large, readable fonts for accessibility
- Interactive hover and click effects

## 🛠️ Tech Stack

- **Framework**: React 19 with TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Build Tool**: Vite
- **State Management**: Context API
- **Storage**: localStorage for progress persistence
- **Speech**: Web Speech API for text-to-speech

## 🚀 Getting Started

### Start the development server:
```bash
npx vite
```

### Open your browser and visit:
```
http://localhost:5173
```

## 🎮 How to Use

1. **Select a Language**: Choose from 6 available languages on the home screen
2. **View Dashboard**: See your progress overview and quick actions
3. **Practice with Flashcards**: Click cards to flip and learn
4. **Take Quizzes**: Test your knowledge and earn XP
5. **Track Progress**: Monitor your learning journey

## 📄 Original Vite Template Info

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

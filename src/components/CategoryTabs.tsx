import React from 'react';
import { motion } from 'framer-motion';
import { CategoryType } from '../types';

interface CategoryTabsProps {
  activeCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
}

const categories = [
  { id: 'vocabulary' as CategoryType, label: 'Vocabulary', icon: '📚' },
  { id: 'grammar' as CategoryType, label: 'Grammar', icon: '✍️' },
  { id: 'phrases' as CategoryType, label: 'Phrases', icon: '💬' },
  { id: 'lessons' as CategoryType, label: 'Daily Lessons', icon: '📖' },
];

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-2">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          
          return (
            <motion.button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`relative px-6 py-4 rounded-xl font-semibold transition-all ${
                isActive
                  ? 'text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-2xl">{category.icon}</span>
                <span className="hidden sm:inline">{category.label}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;

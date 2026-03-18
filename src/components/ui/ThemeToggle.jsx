import React from 'react'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/appStore'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useAppStore()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-slate-200 dark:bg-surface-800 border border-slate-300 dark:border-surface-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute top-0.5 w-6 h-6 rounded-full bg-white dark:bg-brand-500 shadow-sm flex items-center justify-center"
        animate={{ x: isDark ? 28 : 2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {isDark ? (
          <Moon size={12} className="text-white" />
        ) : (
          <Sun size={12} className="text-slate-600" />
        )}
      </motion.div>
    </button>
  )
}

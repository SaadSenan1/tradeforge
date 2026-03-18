import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

export default function StatCard({ title, value, change, changeLabel, icon: Icon, accent = 'teal', prefix = '', suffix = '', index = 0 }) {
  const isPositive = change > 0
  const isNegative = change < 0

  const accentColors = {
    teal: 'from-brand-500/20 to-brand-600/10 border-brand-500/20',
    gold: 'from-gold-400/20 to-gold-500/10 border-gold-400/20',
    green: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/20',
    red: 'from-red-500/20 to-red-600/10 border-red-500/20',
    blue: 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
  }

  const iconColors = {
    teal: 'text-brand-500 bg-brand-500/10',
    gold: 'text-gold-500 bg-gold-500/10',
    green: 'text-emerald-500 bg-emerald-500/10',
    red: 'text-red-500 bg-red-500/10',
    blue: 'text-blue-500 bg-blue-500/10',
    purple: 'text-purple-500 bg-purple-500/10',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={clsx(
        'relative overflow-hidden rounded-2xl border p-6 bg-gradient-to-br',
        'bg-white dark:bg-surface-900',
        accentColors[accent],
        'hover:shadow-glow transition-all duration-300'
      )}
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-radial from-current to-transparent opacity-5 -translate-y-1/2 translate-x-1/2" />

      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-display font-medium text-slate-500 dark:text-slate-400">{title}</p>
        {Icon && (
          <div className={clsx('p-2 rounded-xl', iconColors[accent])}>
            <Icon size={18} />
          </div>
        )}
      </div>

      <div className="flex items-end gap-3">
        <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </p>
        {change !== undefined && (
          <div className={clsx(
            'flex items-center gap-1 text-xs font-display font-semibold px-2 py-1 rounded-lg mb-1',
            isPositive && 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10',
            isNegative && 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10',
            !isPositive && !isNegative && 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800'
          )}>
            {isPositive && <TrendingUp size={11} />}
            {isNegative && <TrendingDown size={11} />}
            <span>{isPositive ? '+' : ''}{change}%</span>
          </div>
        )}
      </div>

      {changeLabel && (
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{changeLabel}</p>
      )}
    </motion.div>
  )
}

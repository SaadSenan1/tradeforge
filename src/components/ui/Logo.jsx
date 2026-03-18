import React from 'react'
import { TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ size = 'md', linkTo = '/' }) {
  const sizes = {
    sm: { icon: 18, text: 'text-lg' },
    md: { icon: 22, text: 'text-xl' },
    lg: { icon: 28, text: 'text-2xl' },
  }
  const s = sizes[size] || sizes.md

  return (
    <Link to={linkTo} className="flex items-center gap-2 group">
      <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
        <TrendingUp size={s.icon} className="text-white" strokeWidth={2.5} />
        <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <span className={`font-display font-bold ${s.text} text-slate-900 dark:text-white tracking-tight`}>
        Trade<span className="gradient-text">Forge</span>
      </span>
    </Link>
  )
}

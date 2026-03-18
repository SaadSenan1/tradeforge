import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, TrendingUp, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useTranslation } from '../../i18n/useTranslation'
import Logo from '../../components/ui/Logo'
import ThemeToggle from '../../components/ui/ThemeToggle'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'
import ParticleBackground from '../../components/ui/ParticleBackground'

export default function LoginPage() {
  const { t } = useTranslation()
  const { login } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'demo@tradeforge.io', password: 'demo1234' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setTimeout(() => {
      login(form)
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-surface-950 relative">
      <ParticleBackground />
      <div className="absolute top-4 right-4 flex items-center gap-3 z-10">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <Logo size="lg" />
            </div>
            <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('auth.signIn')}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Welcome back, trader</p>
          </div>

          {/* Demo hint */}
          <div className="flex items-start gap-2 p-3 rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20 mb-6">
            <AlertCircle size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-brand-700 dark:text-brand-400">{t('auth.demoHint')}</p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('auth.email')}</label>
              <input
                type="email"
                className="input-field"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                autoComplete="email"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-display font-medium text-slate-700 dark:text-slate-300">{t('auth.password')}</label>
                <a href="#" className="text-xs text-brand-500 hover:text-brand-600 font-display">{t('auth.forgotPassword')}</a>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="input-field pr-10"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : t('auth.loginBtn')}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            {t('auth.noAccount')}{' '}
            <Link to="/pricing" className="text-brand-500 hover:text-brand-600 font-display font-semibold">
              {t('nav.getStarted')}
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-4">
          © 2025 TradeForge. All rights reserved.
        </p>
      </motion.div>
    </div>
  )
}

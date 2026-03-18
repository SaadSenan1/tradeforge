import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import DashboardSidebar from './DashboardSidebar'
import ThemeToggle from '../components/ui/ThemeToggle'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import { useAuthStore } from '../store/authStore'
import { useTranslation } from '../i18n/useTranslation'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const { user } = useAuthStore()
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-surface-950">
      <DashboardSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex-shrink-0 bg-white dark:bg-surface-900 border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-6 gap-4">
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-surface-800 border border-slate-200 dark:border-surface-700 rounded-xl text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* Notifications */}
            <button className="relative w-9 h-9 rounded-xl bg-slate-50 dark:bg-surface-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500" />
            </button>

            {/* Avatar */}
            <button
              onClick={() => navigate('/dashboard/profile')}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-display font-bold text-sm shadow-glow hover:shadow-glow-lg transition-all"
            >
              {user?.name?.charAt(0) || 'A'}
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <motion.div
            key="dashboard-content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}

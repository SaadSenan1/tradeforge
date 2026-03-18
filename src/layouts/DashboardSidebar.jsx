import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, TrendingUp, Trophy, History,
  BarChart2, CreditCard, User, Settings, LogOut,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../components/ui/Logo'
import { useTranslation } from '../i18n/useTranslation'
import { useAuthStore } from '../store/authStore'

export default function DashboardSidebar({ collapsed, onToggle }) {
  const { t, isRTL } = useTranslation()
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: LayoutDashboard, label: t('dashboard.overview'), to: '/dashboard' },
    { icon: Trophy, label: t('dashboard.challenges'), to: '/dashboard/challenges' },
    { icon: TrendingUp, label: t('dashboard.accounts'), to: '/dashboard/accounts' },
    { icon: History, label: t('dashboard.trades'), to: '/dashboard/trades' },
    { icon: BarChart2, label: t('dashboard.analytics'), to: '/dashboard/analytics' },
    { icon: CreditCard, label: t('dashboard.billing'), to: '/dashboard/billing' },
  ]

  const bottomItems = [
    { icon: User, label: t('dashboard.profile'), to: '/dashboard/profile' },
    { icon: Settings, label: t('dashboard.settings'), to: '/dashboard/settings' },
  ]

  const isActive = (to) => {
    if (to === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(to)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const ChevronIcon = isRTL
    ? (collapsed ? ChevronLeft : ChevronRight)
    : (collapsed ? ChevronRight : ChevronLeft)

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen bg-white dark:bg-surface-900 border-r border-slate-200 dark:border-white/5 flex-shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-white/5">
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Logo size="sm" linkTo="/dashboard" />
            </motion.div>
          )}
        </AnimatePresence>
        {collapsed && (
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto">
            <TrendingUp size={16} className="text-white" />
          </div>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 z-10 w-6 h-6 rounded-full bg-white dark:bg-surface-800 border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-sm hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors"
      >
        <ChevronIcon size={12} className="text-slate-500 dark:text-slate-400" />
      </button>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 sidebar-scroll overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`sidebar-item ${isActive(item.to) ? 'sidebar-item-active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={18} className="flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}
      </nav>

      {/* Bottom items */}
      <div className="px-3 py-4 border-t border-slate-200 dark:border-white/5 space-y-1">
        {bottomItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`sidebar-item ${isActive(item.to) ? 'sidebar-item-active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={18} className="flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm truncate">
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}

        {/* User info */}
        {!collapsed && user && (
          <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-xl bg-slate-50 dark:bg-surface-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
              {user.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-display font-semibold text-slate-800 dark:text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.plan}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`sidebar-item w-full text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 ${collapsed ? 'justify-center px-0' : ''}`}
          title={collapsed ? t('dashboard.logout') : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm">
                {t('dashboard.logout')}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  )
}

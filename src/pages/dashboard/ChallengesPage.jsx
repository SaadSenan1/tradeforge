import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trophy, Clock, Target, TrendingUp, Plus, CheckCircle, XCircle } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { activeChallenges, passedAccounts } from '../../data/mockData'
import { useTranslation } from '../../i18n/useTranslation'

export default function ChallengesPage() {
  const { t } = useTranslation()

  const statusBadge = (status) => {
    switch (status) {
      case 'active': return <Badge variant="info">{t('dashboard.active')}</Badge>
      case 'funded': return <Badge variant="success">{t('dashboard.passed')}</Badge>
      case 'passed': return <Badge variant="brand">Phase 2</Badge>
      case 'failed': return <Badge variant="danger">{t('dashboard.failed')}</Badge>
      default: return <Badge variant="neutral">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.challenges')}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track your active and past challenge accounts</p>
        </div>
        <Link to="/pricing" className="btn-primary text-sm py-2">
          <Plus size={16} /> New Challenge
        </Link>
      </div>

      {/* Active Challenges */}
      <div>
        <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider mb-4">Active Challenges</h2>
        <div className="grid lg:grid-cols-2 gap-5">
          {activeChallenges.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">${(c.accountSize / 1000).toFixed(0)}K Account</h3>
                    {statusBadge(c.status)}
                    <Badge variant="info">Phase {c.phase}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{c.login} · {c.platform}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-display font-bold text-emerald-500">+{c.currentProfit}%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Current Profit</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: 'Target', value: `${c.profitTarget}%`, icon: Target, color: 'text-brand-500' },
                  { label: 'Daily DD', value: `${c.currentDailyDD}%`, icon: TrendingUp, color: 'text-amber-500' },
                  { label: 'Days', value: `${c.daysTraded}/${c.minDays}`, icon: Clock, color: 'text-blue-500' },
                ].map((s) => (
                  <div key={s.label} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-surface-800">
                    <s.icon size={16} className={`${s.color} mx-auto mb-1`} />
                    <p className="font-display font-bold text-slate-900 dark:text-white text-sm">{s.value}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-500 dark:text-slate-400">Profit Progress</span>
                  <span className="font-display font-semibold text-brand-500">{((c.currentProfit / c.profitTarget) * 100).toFixed(0)}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 dark:bg-surface-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${(c.currentProfit / c.profitTarget) * 100}%` }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>Started {c.startDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>Ends {c.endDate}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Passed / Funded Accounts */}
      <div>
        <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider mb-4">Past Challenges</h2>
        <div className="grid lg:grid-cols-2 gap-5">
          {passedAccounts.map((acc, i) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.3 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">${(acc.accountSize / 1000).toFixed(0)}K Account</h3>
                    {statusBadge(acc.status)}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{acc.login} · {acc.platform}</p>
                </div>
                {acc.status === 'funded' ? (
                  <CheckCircle size={24} className="text-emerald-500" />
                ) : (
                  <Trophy size={24} className="text-brand-500" />
                )}
              </div>

              {acc.status === 'funded' && (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Total Profit', value: `$${acc.totalProfit.toLocaleString()}` },
                    { label: 'Withdrawn', value: `$${acc.withdrawals.toLocaleString()}` },
                    { label: 'Profit Split', value: `${acc.profitSplit}%` },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-surface-800">
                      <p className="font-display font-bold text-slate-900 dark:text-white text-sm">{s.value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {acc.status === 'passed' && (
                <div className="p-3 rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20">
                  <p className="text-xs text-brand-700 dark:text-brand-400 font-display font-semibold">
                    Phase 1 Complete — Currently in Phase 2 (+{acc.currentProfit}% of 5% target)
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, CheckCircle, Clock } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { activeChallenges, passedAccounts, accountStats } from '../../data/mockData'
import { useTranslation } from '../../i18n/useTranslation'
import StatCard from '../../components/ui/StatCard'

export default function AccountsPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.accounts')}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Overview of all your trading accounts</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Balance" value={accountStats.totalBalance} prefix="$" icon={DollarSign} accent="teal" index={0} />
        <StatCard title="Current Equity" value={accountStats.equity} prefix="$" icon={TrendingUp} accent="green" index={1} />
        <StatCard title="Open P&L" value={330} prefix="+$" icon={TrendingUp} accent="gold" index={2} />
        <StatCard title="Daily DD" value={-accountStats.dailyDrawdown} suffix="%" icon={TrendingUp} accent="blue" index={3} />
      </div>

      {/* Funded accounts */}
      <div>
        <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider mb-4">Funded Accounts</h2>
        {passedAccounts.filter(a => a.status === 'funded').map((acc, i) => (
          <motion.div key={acc.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6 mb-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle size={24} className="text-emerald-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">${(acc.accountSize / 1000).toFixed(0)}K Funded Account</h3>
                    <Badge variant="success">Funded</Badge>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{acc.login} · {acc.platform}</p>
                </div>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <p className="text-lg font-display font-bold text-emerald-500">+${acc.totalProfit.toLocaleString()}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Total Profit</p>
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-slate-900 dark:text-white">${acc.withdrawals.toLocaleString()}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Withdrawn</p>
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-brand-500">{acc.profitSplit}%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Split</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Challenge accounts */}
      <div>
        <h2 className="font-display font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider mb-4">Challenge Accounts</h2>
        {[...activeChallenges, ...passedAccounts.filter(a => a.status !== 'funded')].map((acc, i) => (
          <motion.div key={acc.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.2 }} className="glass-card p-6 mb-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                  <Clock size={24} className="text-brand-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">${(acc.accountSize / 1000).toFixed(0)}K Account</h3>
                    <Badge variant={acc.status === 'active' ? 'info' : 'brand'}>{acc.status === 'active' ? `Phase ${acc.phase}` : 'Phase 2'}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{acc.login} · {acc.platform}</p>
                </div>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <p className="text-lg font-display font-bold text-emerald-500">+{acc.currentProfit}%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Current Profit</p>
                </div>
                {acc.balance && (
                  <div>
                    <p className="text-lg font-display font-bold text-slate-900 dark:text-white">${acc.balance.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Balance</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

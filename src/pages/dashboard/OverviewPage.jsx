import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts'
import { TrendingUp, DollarSign, Activity, Target, BarChart2, Award, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatCard from '../../components/ui/StatCard'
import Badge from '../../components/ui/Badge'
import { useAuthStore } from '../../store/authStore'
import { useTranslation } from '../../i18n/useTranslation'
import { equityData, monthlyPnL, recentTrades, accountStats, activeChallenges } from '../../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="font-mono font-semibold">
            ${p.value.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

const BarTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    const val = payload[0].value
    return (
      <div className="glass-card px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className={`font-mono font-semibold ${val >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {val >= 0 ? '+' : ''}${val.toLocaleString()}
        </p>
      </div>
    )
  }
  return null
}

export default function OverviewPage() {
  const { t } = useTranslation()
  const { user } = useAuthStore()

  const greeting = useMemo(() => {
    const h = new Date().getHours()
    if (h < 12) return t('dashboard.goodMorning')
    if (h < 17) return t('dashboard.goodAfternoon')
    return t('dashboard.goodEvening')
  }, [t])

  const challenge = activeChallenges[0]
  const progressPct = Math.min((challenge.currentProfit / challenge.profitTarget) * 100, 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-display">{greeting},</p>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{user?.name} 👋</h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 glass-card">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-display font-semibold text-slate-700 dark:text-slate-300">Live Account Active</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t('dashboard.balance')} value={accountStats.totalBalance} prefix="$" change={5.42} changeLabel="vs last month" icon={DollarSign} accent="teal" index={0} />
        <StatCard title={t('dashboard.equity')} value={accountStats.equity} prefix="$" change={5.75} changeLabel="today" icon={TrendingUp} accent="green" index={1} />
        <StatCard title={t('dashboard.profitLoss')} value={accountStats.totalPnL} prefix="+$" icon={BarChart2} accent="gold" index={2} />
        <StatCard title={t('dashboard.winRate')} value={accountStats.winRate} suffix="%" change={2.1} icon={Target} accent="blue" index={3} />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t('dashboard.totalTrades')} value={accountStats.totalTrades} icon={Activity} accent="purple" index={4} />
        <StatCard title={t('dashboard.bestTrade')} value={accountStats.bestTrade} prefix="+$" icon={Award} accent="gold" index={5} />
        <StatCard title="Profit Factor" value={accountStats.profitFactor} suffix="x" icon={TrendingUp} accent="teal" index={6} />
        <StatCard title={t('dashboard.avgRR')} value={`1:${accountStats.avgRR}`} icon={Target} accent="green" index={7} />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Equity curve */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-slate-900 dark:text-white">{t('dashboard.performanceChart')}</h2>
            <Badge variant="success">+19.8%</Badge>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityData}>
                <defs>
                  <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={3} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} domain={['auto', 'auto']} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="equity" stroke="#14b8a6" strokeWidth={2} fill="url(#eqGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Active challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-slate-900 dark:text-white">{t('dashboard.activeChallenge')}</h2>
            <Badge variant="info">{t('dashboard.phase')} {challenge.phase}</Badge>
          </div>
          <div className="text-center py-4">
            <p className="text-3xl font-display font-bold gradient-text">${(challenge.accountSize / 1000).toFixed(0)}K</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Account Size</p>
          </div>

          <div className="space-y-4">
            {[
              { label: t('dashboard.target'), current: challenge.currentProfit, max: challenge.profitTarget, color: '#14b8a6', suffix: '%' },
              { label: 'Daily DD Used', current: challenge.currentDailyDD, max: challenge.maxDailyDD, color: '#ef4444', suffix: '%' },
              { label: 'Total DD Used', current: challenge.currentTotalDD, max: challenge.maxTotalDD, color: '#f59e0b', suffix: '%' },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-500 dark:text-slate-400">{bar.label}</span>
                  <span className="font-display font-semibold text-slate-800 dark:text-slate-200">{bar.current}{bar.suffix} / {bar.max}{bar.suffix}</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-surface-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(bar.current / bar.max) * 100}%` }}
                    transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-white/10">
              <div className="text-center">
                <p className="text-lg font-display font-bold text-slate-900 dark:text-white">{challenge.daysTraded}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Days Traded</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  {new Date(challenge.endDate) > new Date() ? Math.ceil((new Date(challenge.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t('dashboard.daysLeft')}</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-display font-bold text-emerald-500">+{challenge.currentProfit}%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Profit</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Monthly PnL + Recent Trades */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly P&L */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-6">{t('dashboard.monthlyPnl')}</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyPnL} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(1)}K`} />
                <Tooltip content={<BarTooltip />} />
                <Bar dataKey="pnl" radius={[6, 6, 0, 0]}>
                  {monthlyPnL.map((entry, i) => (
                    <Cell key={i} fill={entry.pnl >= 0 ? '#14b8a6' : '#ef4444'} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent trades */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-slate-900 dark:text-white">{t('dashboard.recentTrades')}</h2>
            <Link to="/dashboard/trades" className="text-xs text-brand-500 hover:text-brand-600 flex items-center gap-1 font-display font-medium">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-2">
            {recentTrades.slice(0, 5).map((trade) => (
              <div key={trade.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                    trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {trade.type === 'BUY' ? '↑' : '↓'}
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-slate-800 dark:text-slate-200">{trade.instrument}</p>
                    <p className="text-xs text-slate-400">{trade.lots} lots · {trade.duration}</p>
                  </div>
                </div>
                <p className={`text-sm font-display font-bold ${trade.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

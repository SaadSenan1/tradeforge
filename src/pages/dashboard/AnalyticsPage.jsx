import React from 'react'
import { motion } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts'
import { instrumentPerformance, winLossData, monthlyPnL } from '../../data/mockData'
import { useTranslation } from '../../i18n/useTranslation'
import StatCard from '../../components/ui/StatCard'
import { Target, TrendingUp, BarChart2, Activity } from 'lucide-react'

const radarData = [
  { subject: 'Win Rate', value: 68 },
  { subject: 'Profit Factor', value: 76 },
  { subject: 'Avg R:R', value: 72 },
  { subject: 'Consistency', value: 85 },
  { subject: 'Risk Mgmt', value: 90 },
  { subject: 'Execution', value: 78 },
]

export default function AnalyticsPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.analytics')}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Deep dive into your trading performance</p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Win Rate" value={68} suffix="%" icon={Target} accent="teal" index={0} />
        <StatCard title="Profit Factor" value="2.3x" icon={TrendingUp} accent="green" index={1} />
        <StatCard title="Sharpe Ratio" value="1.7" icon={BarChart2} accent="blue" index={2} />
        <StatCard title="Max Consec. Wins" value={8} icon={Activity} accent="gold" index={3} />
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Radar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Performance Radar</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(148,163,184,0.15)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar name="Score" dataKey="value" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Win/Loss Donut */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Win / Loss Ratio</h2>
          <div className="h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={winLossData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {winLossData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">68%</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Win Rate</p>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-2">
            {winLossData.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-slate-600 dark:text-slate-400">{d.name}: {d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trade count by month */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Trades Per Month</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyPnL} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="trades" radius={[4, 4, 0, 0]} fill="#6366f1" fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Instrument performance table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Performance by Instrument</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/5">
                {['Instrument', 'Trades', 'Win Rate', 'Total P&L', 'Avg P&L'].map(col => (
                  <th key={col} className="text-left px-5 py-3 text-xs font-display font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {instrumentPerformance.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/2 transition-colors">
                  <td className="px-5 py-3.5 font-display font-semibold text-slate-900 dark:text-white text-sm">{row.instrument}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-400">{row.trades}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-surface-800 rounded-full overflow-hidden max-w-20">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${row.winRate}%` }} />
                      </div>
                      <span className="text-sm font-display font-semibold text-slate-700 dark:text-slate-300">{row.winRate}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-display font-bold text-emerald-500 text-sm">+${row.pnl.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-400 font-mono">${row.avgPnl.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

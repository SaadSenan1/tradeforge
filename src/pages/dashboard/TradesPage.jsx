import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Download, ArrowUpDown } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { recentTrades } from '../../data/mockData'
import { useTranslation } from '../../i18n/useTranslation'

export default function TradesPage() {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = recentTrades.filter(tr => {
    const matchSearch = tr.instrument.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || (filter === 'buy' ? tr.type === 'BUY' : tr.type === 'SELL')
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.trades')}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{recentTrades.length} trades total</p>
        </div>
        <button className="btn-secondary text-sm py-2">
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input-field pl-9 py-2 text-sm"
            placeholder="Search instrument..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['all', 'buy', 'sell'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-display font-medium transition-all ${
                filter === f
                  ? 'bg-brand-500 text-white shadow-glow'
                  : 'bg-slate-100 dark:bg-surface-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-brand-500/10'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10">
                {[t('dashboard.instrument'), t('dashboard.type'), t('dashboard.lots'), t('dashboard.openPrice'), t('dashboard.closePrice'), t('dashboard.pnl'), t('dashboard.date'), 'Duration'].map(col => (
                  <th key={col} className="text-left px-5 py-3.5 text-xs font-display font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">{col} <ArrowUpDown size={11} className="opacity-50" /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((trade, i) => (
                <motion.tr
                  key={trade.id}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className="border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <span className="font-display font-semibold text-slate-900 dark:text-white text-sm">{trade.instrument}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant={trade.type === 'BUY' ? 'success' : 'danger'}>{trade.type}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-400 font-mono">{trade.lots}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-400 font-mono">{trade.openPrice}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-400 font-mono">{trade.closePrice}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-sm font-display font-bold ${trade.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                      {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{trade.date}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-500 dark:text-slate-400">{trade.duration}</td>
                </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400">No trades found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary row */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/2">
          <span className="text-sm text-slate-500 dark:text-slate-400">Showing {filtered.length} of {recentTrades.length} trades</span>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-slate-500 dark:text-slate-400">Total P&L:</span>
            <span className="font-display font-bold text-emerald-500">
              +${filtered.reduce((s, t) => s + t.pnl, 0).toFixed(2)}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

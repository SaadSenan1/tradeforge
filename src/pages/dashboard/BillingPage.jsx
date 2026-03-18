import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Download, ArrowDownCircle, ArrowUpCircle, DollarSign } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { billingHistory } from '../../data/mockData'
import { useTranslation } from '../../i18n/useTranslation'

export default function BillingPage() {
  const { t } = useTranslation()

  const totalPaid = billingHistory.filter(b => b.amount > 0).reduce((s, b) => s + b.amount, 0)
  const totalWithdrawn = Math.abs(billingHistory.filter(b => b.amount < 0).reduce((s, b) => s + b.amount, 0))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.billing')}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Payment history and payouts</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Invested', value: `$${totalPaid}`, icon: CreditCard, color: 'text-blue-500 bg-blue-500/10' },
          { label: 'Total Withdrawn', value: `$${totalWithdrawn.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10' },
          { label: 'Net Profit', value: `$${(totalWithdrawn - totalPaid).toLocaleString()}`, icon: ArrowUpCircle, color: 'text-brand-500 bg-brand-500/10' },
        ].map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.color}`}>
              <card.icon size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{card.label}</p>
              <p className="text-xl font-display font-bold text-slate-900 dark:text-white">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Payment method */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Payment Method</h2>
          <button className="btn-ghost text-sm text-brand-500">Change</button>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 dark:from-surface-800 dark:to-surface-900 text-white w-full max-w-sm">
          <CreditCard size={24} />
          <div>
            <p className="font-display font-semibold text-sm">•••• •••• •••• 4242</p>
            <p className="text-xs text-slate-400">Expires 12/27</p>
          </div>
          <Badge variant="success" className="ml-auto">Active</Badge>
        </div>
      </motion.div>

      {/* Billing history */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10">
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Transaction History</h2>
          <button className="btn-ghost text-sm flex items-center gap-1">
            <Download size={14} /> Export
          </button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {billingHistory.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-white/2 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.amount < 0 ? 'bg-emerald-500/10' : 'bg-blue-500/10'}`}>
                  {item.amount < 0 ? <ArrowDownCircle size={20} className="text-emerald-500" /> : <ArrowUpCircle size={20} className="text-blue-500" />}
                </div>
                <div>
                  <p className="text-sm font-display font-semibold text-slate-800 dark:text-slate-200">{item.description}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.date} · {item.invoice}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-display font-bold ${item.amount < 0 ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                  {item.amount < 0 ? '+' : '-'}${Math.abs(item.amount).toLocaleString()}
                </p>
                <Badge variant="success" className="text-xs">{item.status}</Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

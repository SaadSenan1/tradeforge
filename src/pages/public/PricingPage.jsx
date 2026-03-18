import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Zap } from 'lucide-react'
import { useTranslation } from '../../i18n/useTranslation'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }

const plans = [
  { key: 'starter', size: '$10,000', price: 89, phase1Target: 8, phase2Target: 5, maxDD: 5, totalDD: 10, minDays: 4 },
  { key: 'standard', size: '$25,000', price: 199, phase1Target: 8, phase2Target: 5, maxDD: 5, totalDD: 10, minDays: 4 },
  { key: 'pro', size: '$50,000', price: 299, phase1Target: 8, phase2Target: 5, maxDD: 5, totalDD: 10, minDays: 4, popular: true },
  { key: 'elite', size: '$100,000', price: 499, phase1Target: 8, phase2Target: 5, maxDD: 5, totalDD: 10, minDays: 4 },
  { key: 'master', size: '$200,000', price: 899, phase1Target: 8, phase2Target: 5, maxDD: 5, totalDD: 10, minDays: 4 },
]

const features = [
  'Instant account activation',
  'MetaTrader 4 & 5 support',
  'EAs & automated trading',
  'Up to 90% profit share',
  'Bi-weekly payouts',
  'Real-time dashboard',
  'Dedicated support',
  'No time limit (funded)',
]

export default function PricingPage() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('standard')

  return (
    <div className="pt-24 animated-bg">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h1 className="text-5xl font-display font-bold text-slate-900 dark:text-white mb-4">
              {t('pricing.title')} <span className="gradient-text">{t('pricing.titleAccent')}</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">{t('pricing.subtitle')}</p>
          </motion.div>

          {/* Plan cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.key}
                {...fadeUp}
                transition={{ delay: i * 0.08 }}
                className={`relative glass-card p-6 flex flex-col transition-all duration-300 ${
                  plan.popular
                    ? 'ring-2 ring-brand-500 shadow-glow scale-105 bg-gradient-to-b from-brand-500/5 to-transparent'
                    : 'hover:shadow-glow hover:-translate-y-1'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-display font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Zap size={10} />
                    {t('pricing.popular')}
                  </div>
                )}

                <div className="mb-4">
                  <p className="text-xs font-display font-semibold text-brand-500 uppercase tracking-wider mb-1">
                    {t(`pricing.plans.${plan.key}.name`)}
                  </p>
                  <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{plan.size}</p>
                  <p className="text-3xl font-display font-bold text-slate-900 dark:text-white mt-2">
                    ${plan.price}
                    <span className="text-sm font-normal text-slate-500 dark:text-slate-400"> one-time</span>
                  </p>
                </div>

                <div className="space-y-2 mb-6 flex-1">
                  {[
                    { label: `${t('pricing.phase1')} ${t('pricing.profit')}`, value: `${plan.phase1Target}%` },
                    { label: `${t('pricing.phase2')} ${t('pricing.profit')}`, value: `${plan.phase2Target}%` },
                    { label: t('pricing.maxDD'), value: `${plan.maxDD}%` },
                    { label: t('pricing.maxTotalDD'), value: `${plan.totalDD}%` },
                    { label: t('pricing.minDays'), value: `${plan.minDays} ${t('pricing.days')}` },
                    { label: t('pricing.profitSplit'), value: '90%' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400">{row.label}</span>
                      <span className="font-display font-semibold text-slate-800 dark:text-slate-200">{row.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/login"
                  className={`block text-center py-2.5 rounded-xl text-sm font-display font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-glow'
                      : 'bg-slate-100 dark:bg-surface-800 hover:bg-brand-500 hover:text-white text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {t('pricing.getStarted')}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Features included */}
          <motion.div {...fadeUp} className="glass-card p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white text-center mb-8">
              All plans include
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle size={16} className="text-brand-500 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Comparison table */}
          <motion.div {...fadeUp} className="mt-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white text-center mb-8">Challenge Rules Explained</h2>
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10">
                    <th className="text-left px-6 py-4 font-display font-semibold text-slate-500 dark:text-slate-400">Rule</th>
                    <th className="text-center px-4 py-4 font-display font-semibold text-brand-500">Phase 1</th>
                    <th className="text-center px-4 py-4 font-display font-semibold text-brand-400">Phase 2</th>
                    <th className="text-center px-4 py-4 font-display font-semibold text-gold-500">Funded</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { rule: 'Profit Target', p1: '8%', p2: '5%', funded: 'No limit' },
                    { rule: 'Max Daily Drawdown', p1: '5%', p2: '5%', funded: '5%' },
                    { rule: 'Max Total Drawdown', p1: '10%', p2: '10%', funded: '10%' },
                    { rule: 'Minimum Trading Days', p1: '4 days', p2: '4 days', funded: 'None' },
                    { rule: 'Time Limit', p1: '30 days', p2: '60 days', funded: 'None' },
                    { rule: 'Profit Share', p1: '—', p2: '—', funded: '90%' },
                    { rule: 'EAs / Automation', p1: '✓', p2: '✓', funded: '✓' },
                    { rule: 'Copy Trading', p1: '✓', p2: '✓', funded: '✓' },
                  ].map((row, i) => (
                    <tr key={i} className={`border-b border-slate-100 dark:border-white/5 ${i % 2 === 0 ? 'bg-slate-50/50 dark:bg-white/2' : ''}`}>
                      <td className="px-6 py-3 font-display font-medium text-slate-700 dark:text-slate-300">{row.rule}</td>
                      <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-400">{row.p1}</td>
                      <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-400">{row.p2}</td>
                      <td className="px-4 py-3 text-center font-display font-semibold text-gold-500">{row.funded}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

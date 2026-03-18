import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Shield, Zap, Globe, BarChart2, Users, Award,
  TrendingUp, CheckCircle, Star, ChevronRight
} from 'lucide-react'
import { useTranslation } from '../../i18n/useTranslation'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { equityData } from '../../data/mockData'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs">
        <p className="text-brand-400 font-mono font-semibold">${payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function HomePage() {
  const { t } = useTranslation()

  const stats = [
    { value: t('hero.stat1'), label: t('hero.stat1Label') },
    { value: t('hero.stat2'), label: t('hero.stat2Label') },
    { value: t('hero.stat3'), label: t('hero.stat3Label') },
  ]

  const features = [
    { icon: Zap, title: t('features.f1Title'), desc: t('features.f1Desc'), accent: 'brand' },
    { icon: TrendingUp, title: t('features.f2Title'), desc: t('features.f2Desc'), accent: 'gold' },
    { icon: Award, title: t('features.f3Title'), desc: t('features.f3Desc'), accent: 'green' },
    { icon: BarChart2, title: t('features.f4Title'), desc: t('features.f4Desc'), accent: 'blue' },
    { icon: Globe, title: t('features.f5Title'), desc: t('features.f5Desc'), accent: 'purple' },
    { icon: Users, title: t('features.f6Title'), desc: t('features.f6Desc'), accent: 'teal' },
  ]

  const accentMap = {
    brand: 'text-brand-500 bg-brand-500/10',
    gold: 'text-gold-500 bg-gold-500/10',
    green: 'text-emerald-500 bg-emerald-500/10',
    blue: 'text-blue-500 bg-blue-500/10',
    purple: 'text-purple-500 bg-purple-500/10',
    teal: 'text-teal-500 bg-teal-500/10',
  }

  const testimonials = [
    { name: 'James R.', country: 'UK', text: 'Passed my $100K challenge in 18 days. Best prop firm I\'ve ever used — payouts are instant.', stars: 5 },
    { name: 'Fatima A.', country: 'UAE', text: 'The dashboard is incredible. I can see all my stats at a glance. TradeForge is leagues ahead of competitors.', stars: 5 },
    { name: 'Carlos M.', country: 'Brazil', text: 'Been funded for 4 months now. Withdrawn over $12K. The process is smooth and the team is very responsive.', stars: 5 },
  ]

  return (
    <div className="animated-bg">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand-500/30 text-brand-600 dark:text-brand-400 text-sm font-display font-semibold mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse-slow" />
                {t('hero.badge')}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] text-slate-900 dark:text-white mb-6"
              >
                {t('hero.title')}{' '}
                <span className="gradient-text block">{t('hero.titleAccent')}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-xl"
              >
                {t('hero.subtitle')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/pricing" className="btn-primary text-base px-8 py-4">
                  {t('hero.cta')} <ArrowRight size={18} />
                </Link>
                <Link to="/about" className="btn-secondary text-base px-8 py-4">
                  {t('hero.ctaSecondary')} <ChevronRight size={18} />
                </Link>
              </motion.div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex gap-8 mt-12 pt-8 border-t border-slate-200 dark:border-white/10"
              >
                {stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-2xl font-display font-bold gradient-text">{s.value}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-display">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Chart card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="relative"
            >
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-display uppercase tracking-wider">Funded Trader</p>
                    <p className="text-xl font-display font-bold text-slate-900 dark:text-white">$100,000 Account</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Total P&L</p>
                    <p className="text-lg font-display font-bold text-emerald-500">+$19,800</p>
                  </div>
                </div>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={equityData}>
                      <defs>
                        <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                      <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={3} />
                      <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="equity" stroke="#14b8a6" strokeWidth={2} fill="url(#heroGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex gap-4 mt-4 pt-4 border-t border-slate-200 dark:border-white/10">
                  {[
                    { label: 'Win Rate', value: '68%', color: 'text-emerald-500' },
                    { label: 'Profit Factor', value: '2.3x', color: 'text-brand-500' },
                    { label: 'Avg R:R', value: '1:1.8', color: 'text-gold-500' },
                  ].map((s) => (
                    <div key={s.label} className="flex-1 text-center">
                      <p className={`text-sm font-display font-bold ${s.color}`}>{s.value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass-card px-4 py-2 flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-display font-semibold text-slate-700 dark:text-slate-300">Live Funded Account</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass-card px-4 py-2"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Last payout</p>
                <p className="text-sm font-display font-bold text-emerald-500">+$4,200</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
              {t('features.title')}
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">{t('features.subtitle')}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 group hover:shadow-glow transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl ${accentMap[f.accent]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-24 bg-slate-50 dark:bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
              3 Steps to <span className="gradient-text">Get Funded</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Choose Your Plan', desc: 'Select an account size from $10K to $200K and complete payment.', icon: Shield },
              { step: '02', title: 'Pass the Challenge', desc: 'Hit your profit target while staying within drawdown limits.', icon: TrendingUp },
              { step: '03', title: 'Trade & Earn', desc: 'Get your funded account and keep up to 90% of all profits.', icon: Award },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.15 }} className="text-center relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-brand-500/50 to-transparent z-0" style={{ width: 'calc(100% - 2rem)', left: '50%' }} />
                )}
                <div className="relative z-10 inline-flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow mb-4">
                    <item.icon size={28} className="text-white" />
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-500 mb-2">{item.step}</span>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Trusted by <span className="gradient-text">50,000+ Traders</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} size={14} className="text-gold-400 fill-gold-400" />)}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-xs">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.country}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp} className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-brand-700/5" />
            <div className="relative">
              <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
                Ready to Start <span className="gradient-text">Trading with Capital?</span>
              </h2>
              <p className="text-lg text-slate-500 dark:text-slate-400 mb-8">Join 50,000+ traders who are already funded and earning.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/pricing" className="btn-primary text-base px-10 py-4">
                  Get Funded Now <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn-secondary text-base px-10 py-4">
                  Sign In
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8">
                {['Instant payouts', '90% profit split', 'No time pressure'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <CheckCircle size={14} className="text-brand-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

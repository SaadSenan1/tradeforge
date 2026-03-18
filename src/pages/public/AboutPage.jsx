import React from 'react'
import { motion } from 'framer-motion'
import { Users, Globe, Award, TrendingUp, Target, Heart } from 'lucide-react'
import { useTranslation } from '../../i18n/useTranslation'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export default function AboutPage() {
  const { t } = useTranslation()

  const stats = [
    { label: t('about.stat1'), value: '2019', icon: Award },
    { label: t('about.stat2'), value: '140+', icon: Globe },
    { label: t('about.stat3'), value: '50K+', icon: Users },
    { label: t('about.stat4'), value: '$2.4M+', icon: TrendingUp },
  ]

  const values = [
    { icon: Target, title: 'Transparency', desc: 'We keep our rules simple and fair. No hidden gotchas, ever.' },
    { icon: Heart, title: 'Trader First', desc: 'Every decision we make starts with: "is this good for our traders?"' },
    { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards in prop trading.' },
    { icon: Globe, title: 'Accessibility', desc: 'Traders from 140+ countries can access funding through us.' },
  ]

  const team = [
    { name: 'Michael Chen', role: 'CEO & Founder', bio: '15+ years trading experience. Former Goldman Sachs.' },
    { name: 'Sarah Williams', role: 'CTO', bio: 'Built trading systems processing $1B+ daily volume.' },
    { name: 'David Rodriguez', role: 'Head of Risk', bio: 'Ex-JPMorgan quantitative analyst.' },
    { name: 'Priya Patel', role: 'Head of Trader Success', bio: 'Funded 10,000+ traders across 3 prop firms.' },
  ]

  return (
    <div className="pt-24 animated-bg">
      {/* Hero */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">
              {t('about.title')}{' '}
              <span className="gradient-text">{t('about.titleAccent')}</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400">{t('about.subtitle')}</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((s, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                  <s.icon size={22} className="text-brand-500" />
                </div>
                <p className="text-2xl font-display font-bold gradient-text">{s.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {[
              { title: t('about.mission'), text: t('about.missionText'), gradient: 'from-brand-500/20 to-brand-700/10' },
              { title: t('about.vision'), text: t('about.visionText'), gradient: 'from-gold-400/20 to-gold-600/10' },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.15 }} className={`glass-card p-8 bg-gradient-to-br ${item.gradient}`}>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-4">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <motion.div {...fadeUp} className="mb-20">
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white text-center mb-10">Our Core Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center group hover:shadow-glow transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                    <v.icon size={22} className="text-brand-500" />
                  </div>
                  <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">{v.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Team */}
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white text-center mb-10">Meet the Team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-4 text-white font-display font-bold text-xl shadow-glow">
                    {member.name.charAt(0)}
                  </div>
                  <h4 className="font-display font-semibold text-slate-900 dark:text-white">{member.name}</h4>
                  <p className="text-xs text-brand-500 font-display font-semibold mb-2">{member.role}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

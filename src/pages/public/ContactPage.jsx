import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react'
import { useTranslation } from '../../i18n/useTranslation'

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }

export default function ContactPage() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1500)
  }

  const info = [
    { icon: Mail, title: t('contact.info1'), value: 'support@tradeforge.io', color: 'text-brand-500 bg-brand-500/10' },
    { icon: MessageCircle, title: t('contact.info2'), value: t('contact.info2Desc'), color: 'text-emerald-500 bg-emerald-500/10' },
    { icon: Clock, title: t('contact.info3'), value: t('contact.info3Desc'), color: 'text-gold-500 bg-gold-500/10' },
  ]

  return (
    <div className="pt-24 animated-bg">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h1 className="text-5xl font-display font-bold text-slate-900 dark:text-white mb-4">
              {t('contact.title')} <span className="gradient-text">{t('contact.titleAccent')}</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400">{t('contact.subtitle')}</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Info cards */}
            <motion.div {...fadeUp} className="space-y-4">
              {info.map((item, i) => (
                <div key={i} className="glass-card p-6 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-slate-900 dark:text-white text-sm">{item.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.value}</p>
                  </div>
                </div>
              ))}

              <div className="glass-card p-6">
                <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-3">Office Hours</h4>
                {['Mon–Fri: 9AM – 6PM EST', 'Sat: 10AM – 4PM EST', 'Sun: Closed (chat only)'].map((h, i) => (
                  <p key={i} className="text-sm text-slate-500 dark:text-slate-400 mb-1">{h}</p>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="lg:col-span-2 glass-card p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-64 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-500 dark:text-slate-400">{t('contact.successMsg')}</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }} className="mt-6 btn-ghost text-brand-500">
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.nameLabel')}</label>
                      <input className="input-field" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.emailLabel')}</label>
                      <input type="email" className="input-field" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.subjectLabel')}</label>
                    <input className="input-field" required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.messageLabel')}</label>
                    <textarea className="input-field resize-none" rows={6} required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><Send size={16} /> {t('contact.submitBtn')}</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

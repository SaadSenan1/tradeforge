import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, CheckCircle } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useTranslation } from '../../i18n/useTranslation'

export default function ProfilePage() {
  const { t } = useTranslation()
  const { user, updateProfile } = useAuthStore()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', country: user?.country || '' })
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{t('dashboard.profile')}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your personal information</p>
      </div>

      {/* Avatar */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-display font-bold text-3xl shadow-glow">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center text-white shadow-lg hover:bg-brand-600 transition-colors">
              <Camera size={13} />
            </button>
          </div>
          <div>
            <h3 className="font-display font-bold text-slate-900 dark:text-white">{user?.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            <p className="text-xs text-brand-500 font-display font-semibold mt-1">{user?.plan}</p>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-5">Personal Information</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
              <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
              <input type="email" className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
              <input className="input-field" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Country</label>
              <input className="input-field" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="btn-primary py-2.5">
              {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
            </button>
            {saved && <span className="text-sm text-emerald-500 font-display font-medium">Profile updated successfully</span>}
          </div>
        </form>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-6">
        <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-5">Security</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Current Password</label>
            <input type="password" className="input-field max-w-sm" placeholder="••••••••" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-sm">
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">New Password</label>
              <input type="password" className="input-field" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-display font-medium text-slate-700 dark:text-slate-300 mb-1.5">Confirm Password</label>
              <input type="password" className="input-field" placeholder="••••••••" />
            </div>
          </div>
          <button className="btn-secondary text-sm py-2.5">Update Password</button>
        </div>
      </motion.div>

      {/* Account info */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <h2 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Account Details</h2>
        <div className="space-y-3">
          {[
            { label: 'Member Since', value: user?.joinDate || 'January 2024' },
            { label: 'Account ID', value: user?.id || 'usr_001' },
            { label: 'Current Plan', value: user?.plan || 'Elite Trader' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/5 last:border-0">
              <span className="text-sm text-slate-500 dark:text-slate-400">{item.label}</span>
              <span className="text-sm font-display font-semibold text-slate-800 dark:text-slate-200">{item.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

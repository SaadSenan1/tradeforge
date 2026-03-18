import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Shield, Monitor, Save, CheckCircle } from 'lucide-react'
import ThemeToggle from '../../components/ui/ThemeToggle'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${
        on ? 'bg-brand-500' : 'bg-slate-200 dark:bg-surface-700'
      }`}
    >
      <div
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
          on ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    dailyReport: true,
    tradeAlerts: true,
    ddWarning: true,
    payouts: true,
  })
  const [security, setSecurity] = useState({
    twofa: false,
    loginAlerts: true,
    sessionTimeout: true,
  })
  const [saved, setSaved] = useState(false)

  const toggleNotif = (key) => setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  const toggleSec   = (key) => setSecurity((prev) => ({ ...prev, [key]: !prev[key] }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const notifItems = [
    { key: 'email',       label: 'Email notifications',  desc: 'Receive updates via email' },
    { key: 'sms',         label: 'SMS alerts',            desc: 'Get text messages for critical events' },
    { key: 'dailyReport', label: 'Daily report',          desc: 'Summary of your trading day' },
    { key: 'tradeAlerts', label: 'Trade confirmations',   desc: 'Alert when trades open / close' },
    { key: 'ddWarning',   label: 'Drawdown warnings',     desc: 'Alert at 80% of daily drawdown limit' },
    { key: 'payouts',     label: 'Payout updates',        desc: 'Confirm when payouts are processed' },
  ]

  const secItems = [
    { key: 'twofa',          label: 'Two-factor authentication', desc: 'Add an extra layer of security' },
    { key: 'loginAlerts',    label: 'Login notifications',       desc: 'Alert me when a new device logs in' },
    { key: 'sessionTimeout', label: 'Session timeout',           desc: 'Auto-logout after 30 min of inactivity' },
  ]

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Customize your TradeForge experience</p>
      </div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center">
            <Monitor size={18} className="text-brand-500" />
          </div>
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Appearance</h2>
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5">
            <div>
              <p className="text-sm font-display font-medium text-slate-800 dark:text-slate-200">Theme</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Switch between light and dark mode</p>
            </div>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-display font-medium text-slate-800 dark:text-slate-200">Language</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Choose your preferred language</p>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center">
            <Bell size={18} className="text-amber-500" />
          </div>
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Notifications</h2>
        </div>
        <div className="space-y-1">
          {notifItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5 last:border-0"
            >
              <div>
                <p className="text-sm font-display font-medium text-slate-800 dark:text-slate-200">{item.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
              </div>
              <Toggle on={notifications[item.key]} onToggle={() => toggleNotif(item.key)} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center">
            <Shield size={18} className="text-emerald-500" />
          </div>
          <h2 className="font-display font-semibold text-slate-900 dark:text-white">Security</h2>
        </div>
        <div className="space-y-1">
          {secItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5 last:border-0"
            >
              <div>
                <p className="text-sm font-display font-medium text-slate-800 dark:text-slate-200">{item.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
              </div>
              <Toggle on={security[item.key]} onToggle={() => toggleSec(item.key)} />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center gap-3">
        <button onClick={handleSave} className="btn-primary py-2.5">
          {saved ? (
            <><CheckCircle size={16} /> Saved!</>
          ) : (
            <><Save size={16} /> Save Settings</>
          )}
        </button>
        {saved && (
          <span className="text-sm text-emerald-500 font-display">Settings saved successfully</span>
        )}
      </div>
    </div>
  )
}

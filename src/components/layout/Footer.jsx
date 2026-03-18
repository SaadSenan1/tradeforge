import React from 'react'
import { Link } from 'react-router-dom'
import { Twitter, Linkedin, Youtube, Instagram } from 'lucide-react'
import Logo from '../ui/Logo'
import { useTranslation } from '../../i18n/useTranslation'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/5 bg-white dark:bg-surface-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo size="md" />
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3 mt-6">
              {[Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-surface-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-brand-500 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="font-display font-semibold text-slate-900 dark:text-white mb-4 text-sm">{t('footer.legal')}</p>
            <ul className="space-y-3">
              {[
                { label: t('footer.terms'), to: '#' },
                { label: t('footer.privacy'), to: '#' },
                { label: t('footer.risk'), to: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-display font-semibold text-slate-900 dark:text-white mb-4 text-sm">{t('footer.company')}</p>
            <ul className="space-y-3">
              {[
                { label: t('footer.careers'), to: '#' },
                { label: t('footer.blog'), to: '#' },
                { label: t('footer.press'), to: '#' },
                { label: t('nav.about'), to: '/about' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="font-display font-semibold text-slate-900 dark:text-white mb-4 text-sm">{t('footer.support')}</p>
            <ul className="space-y-3">
              {[
                { label: t('footer.helpCenter'), to: '#' },
                { label: t('footer.community'), to: '#' },
                { label: t('nav.contact'), to: '/contact' },
                { label: t('nav.faq'), to: '/faq' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-500">{t('footer.copyright')}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center max-w-md">{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  )
}
